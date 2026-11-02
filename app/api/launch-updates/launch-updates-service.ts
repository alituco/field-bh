import { createHmac } from "node:crypto";

const PRODUCTION_ORIGIN = "https://zjsjuuhborxrlmdcpvlj.supabase.co";
const STAGING_ORIGIN = "https://nfdkdhdevpstfspazbfn.supabase.co";
const CONSENT_VERSION = "launch-updates-v1";
const MAX_BODY_BYTES = 4_096;
const MAX_DATABASE_BYTES = 32_768;
const REQUEST_TIMEOUT_MS = 8_000;
const EMAIL_PATTERN = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/i;

export const launchUpdateSources = [
  "desktop-hero",
  "desktop-footer",
  "mobile-hero",
  "mobile-footer",
] as const;

export const launchUpdateMessages = {
  success: "You’re on the Fieldrush waitlist.",
  invalid: "Please check the form and try again.",
  email: "Enter a valid email address.",
  unavailable: "Launch updates are temporarily unavailable. Please try again.",
  failed: "We couldn’t save your email. Please try again.",
  rateLimited: "Too many attempts. Please try again in a few minutes.",
} as const;

type Signup = { email: string; source: (typeof launchUpdateSources)[number] };
type Environment = Record<string, string | undefined>;
type HandlerOptions = {
  env?: Environment;
  fetch?: typeof fetch;
  timeoutMs?: number;
};

class RequestFailure extends Error {
  status: number;
  userMessage: string;

  constructor(status: number, userMessage: string) {
    super("Launch updates request failed.");
    this.status = status;
    this.userMessage = userMessage;
  }
}

export function launchUpdateConfiguration(env: Environment) {
  const deployment = env.VERCEL_ENV?.trim().toLowerCase();
  const environment = env.FIELD_ENVIRONMENT?.trim().toLowerCase();
  const supabaseUrl = env.SUPABASE_URL?.trim();
  const apiKey = env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  const production = deployment === "production";
  if (deployment && !["production", "preview", "development"].includes(deployment)) {
    throw new Error("Unrecognized launch updates deployment.");
  }
  // Real signups use one production database. Local/preview collection is off
  // unless explicitly enabled for isolated staging tests.
  const allowed = production
    ? environment === "production" && supabaseUrl === PRODUCTION_ORIGIN
    : env.ALLOW_TEST_LAUNCH_SIGNUPS === "true" &&
      environment === "staging" && supabaseUrl === STAGING_ORIGIN;
  if (!allowed || !apiKey || /[\r\n]/.test(apiKey)) {
    throw new Error("Launch updates database is not configured.");
  }
  return { apiKey, supabaseUrl: supabaseUrl as string };
}

export function parseLaunchUpdateSignup(payload: unknown): Signup | null {
  if (!isRecord(payload)) {
    throw new RequestFailure(400, launchUpdateMessages.invalid);
  }
  if (payload.website !== undefined && typeof payload.website !== "string") {
    throw new RequestFailure(400, launchUpdateMessages.invalid);
  }
  // A filled honeypot returns success without writing to the database.
  if (typeof payload.website === "string" && payload.website.trim()) return null;

  if (typeof payload.email !== "string") {
    throw new RequestFailure(400, launchUpdateMessages.email);
  }
  const email = payload.email.trim().toLowerCase();
  const [local, domain] = email.split("@");
  if (
    email.length > 254 || !EMAIL_PATTERN.test(email) || local.length > 64 ||
    local.startsWith(".") || local.endsWith(".") || local.includes("..") ||
    domain.split(".").some((label) => label.length > 63)
  ) {
    throw new RequestFailure(400, launchUpdateMessages.email);
  }
  if (
    typeof payload.source !== "string" ||
    !(launchUpdateSources as readonly string[]).includes(payload.source)
  ) {
    throw new RequestFailure(400, launchUpdateMessages.invalid);
  }
  return { email, source: payload.source as Signup["source"] };
}

export async function handleLaunchUpdates(request: Request, options: HandlerOptions = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), options.timeoutMs ?? REQUEST_TIMEOUT_MS);
  const signal = controller.signal;

  try {
    const origin = request.headers.get("origin");
    const fetchSite = request.headers.get("sec-fetch-site");
    if (origin !== publicRequestOrigin(request) || (fetchSite && fetchSite !== "same-origin")) {
      throw new RequestFailure(403, launchUpdateMessages.invalid);
    }
    const contentType = requestContentType(request);
    if (!["application/json", "application/x-www-form-urlencoded"].includes(contentType)) {
      throw new RequestFailure(415, launchUpdateMessages.invalid);
    }
    let payload: unknown;
    if (contentType === "application/x-www-form-urlencoded") {
      const fields = new URLSearchParams(await readBody(request, MAX_BODY_BYTES, signal, true));
      for (const name of ["email", "source", "website"]) {
        if (fields.getAll(name).length > 1) throw new RequestFailure(400, launchUpdateMessages.invalid);
      }
      payload = Object.fromEntries(fields);
    } else {
      payload = await readJson(request, MAX_BODY_BYTES, signal, true);
    }
    const signup = parseLaunchUpdateSignup(payload);
    if (!signup) return success(200);

    let configuration: ReturnType<typeof launchUpdateConfiguration>;
    try {
      configuration = launchUpdateConfiguration(options.env ?? process.env);
    } catch {
      throw new RequestFailure(503, launchUpdateMessages.unavailable);
    }
    const address = (
      // Vercel overwrites these headers; caller Cloudflare headers are ignored.
      request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() ??
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown"
    ).slice(0, 256);
    // Store a keyed hash in temporary rate-limit buckets, never the raw IP.
    const rateIdentity = createHmac("sha256", configuration.apiKey)
      .update(`${configuration.supabaseUrl}:${address}`).digest("hex");
    const response = await abortable((options.fetch ?? fetch)(
      `${configuration.supabaseUrl}/rest/v1/rpc/save_launch_update`, {
        method: "POST",
        headers: {
          apikey: configuration.apiKey,
          ...(configuration.apiKey.startsWith("sb_secret_") ? {} : {
            Authorization: `Bearer ${configuration.apiKey}`,
          }),
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          p_email: signup.email,
          p_placement: signup.source,
          p_consent_version: CONSENT_VERSION,
          p_rate_identity: rateIdentity,
        }),
        cache: "no-store", redirect: "error", signal,
      },
    ), signal);
    if (!response.ok) {
      void response.body?.cancel().catch(() => {});
      throw new RequestFailure(503, launchUpdateMessages.unavailable);
    }
    const result = await readJson(response, MAX_DATABASE_BYTES, signal, false);
    if (!isRecord(result)) throw new RequestFailure(502, launchUpdateMessages.failed);
    if (result.status === "rate_limited") {
      const retryAfter = result.retry_after_seconds;
      if (!Number.isInteger(retryAfter) || (retryAfter as number) < 1 || (retryAfter as number) > 900) {
        throw new RequestFailure(502, launchUpdateMessages.failed);
      }
      return json(429, { message: launchUpdateMessages.rateLimited }, { "Retry-After": String(retryAfter) });
    }
    // The RPC returns saved only after its single-list transaction succeeds.
    if (result.status !== "saved") throw new RequestFailure(502, launchUpdateMessages.failed);
    return json(200, { joined: true, saved: true, message: launchUpdateMessages.success });
  } catch (error) {
    if (error instanceof RequestFailure) return json(error.status, { message: error.userMessage });
    // Database errors, request bodies, email addresses and keys never enter logs
    // or public responses.
    return json(503, { message: launchUpdateMessages.unavailable });
  } finally {
    clearTimeout(timer);
  }
}

export async function handleLaunchUpdateSubmission(request: Request, options: HandlerOptions = {}) {
  const result = await handleLaunchUpdates(request, options);
  if (requestContentType(request) !== "application/x-www-form-urlencoded") return result;

  const status = result.ok ? "joined"
    : [400, 403, 413, 415].includes(result.status) ? "invalid"
    : result.status === 429 ? "rate-limited" : "unavailable";
  // Native form submissions disclose no contact data in browser history.
  let requestOrigin: string;
  try { requestOrigin = publicRequestOrigin(request); }
  catch { return result; }
  const destination = new URL(`/launch-updates/confirmation?status=${status}`, requestOrigin);
  return new Response(null, {
    status: 303,
    headers: { Location: destination.href, "Cache-Control": "no-store" },
  });
}

function requestContentType(request: Request) {
  return request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() ?? "";
}

function publicRequestOrigin(request: Request) {
  const requestUrl = new URL(request.url);
  if (!["http:", "https:"].includes(requestUrl.protocol)) {
    throw new RequestFailure(403, launchUpdateMessages.invalid);
  }
  const host = request.headers.get("host");
  if (host === null) return requestUrl.origin;

  // Next can construct request.url with an internal hostname behind its proxy.
  // Host identifies the actual browser target. Do not use x-forwarded-host,
  // which can be supplied independently by a caller.
  const authority = /^(?:\[[0-9a-f:.]+\]|[a-z0-9.-]+)(?::([0-9]{1,5}))?$/i.exec(host);
  const port = authority?.[1];
  if (!authority || (port && (Number(port) < 1 || Number(port) > 65_535))) {
    throw new RequestFailure(403, launchUpdateMessages.invalid);
  }
  const forwardedProtocol = request.headers.get("x-forwarded-proto");
  if (forwardedProtocol !== null && !["http", "https"].includes(forwardedProtocol)) {
    throw new RequestFailure(403, launchUpdateMessages.invalid);
  }
  let publicUrl: URL;
  try { publicUrl = new URL(`${forwardedProtocol ?? requestUrl.protocol.slice(0, -1)}://${host}`); }
  catch { throw new RequestFailure(403, launchUpdateMessages.invalid); }

  const hostname = publicUrl.hostname;
  if (!hostname.startsWith("[")) {
    const labels = hostname.replace(/\.$/, "").split(".");
    if (hostname.length > 254 || labels.some((label) =>
      label.length > 63 || !/^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/i.test(label)
    )) {
      throw new RequestFailure(403, launchUpdateMessages.invalid);
    }
  }
  return publicUrl.origin;
}

async function readJson(
  message: Request | Response, limit: number, signal: AbortSignal, clientBody: boolean,
): Promise<unknown> {
  const body = await readBody(message, limit, signal, clientBody);
  try { return JSON.parse(body); }
  catch {
    throw new RequestFailure(clientBody ? 400 : 502,
      clientBody ? launchUpdateMessages.invalid : launchUpdateMessages.failed);
  }
}

async function readBody(
  message: Request | Response, limit: number, signal: AbortSignal, clientBody: boolean,
): Promise<string> {
  const failure = () => new RequestFailure(clientBody ? 400 : 502,
    clientBody ? launchUpdateMessages.invalid : launchUpdateMessages.failed);
  const length = message.headers.get("content-length");
  if (length && (!/^\d+$/.test(length) || Number(length) > limit)) {
    void message.body?.cancel().catch(() => {});
    if (clientBody && /^\d+$/.test(length)) throw new RequestFailure(413, launchUpdateMessages.invalid);
    throw failure();
  }
  if (!message.body) throw failure();
  const reader = message.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    for (;;) {
      const { done, value } = await abortable(reader.read(), signal);
      if (done) break;
      size += value.byteLength;
      if (size > limit) {
        void reader.cancel().catch(() => {});
        throw new RequestFailure(clientBody ? 413 : 502,
          clientBody ? launchUpdateMessages.invalid : launchUpdateMessages.failed);
      }
      chunks.push(value);
    }
    const bytes = new Uint8Array(size);
    let offset = 0;
    for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
    try { return new TextDecoder("utf-8", { fatal: true }).decode(bytes); }
    catch { throw failure(); }
  } finally {
    if (signal.aborted) void reader.cancel().catch(() => {});
    reader.releaseLock();
  }
}

function abortable<T>(promise: Promise<T>, signal: AbortSignal): Promise<T> {
  return new Promise((resolve, reject) => {
    const aborted = () => reject(new RequestFailure(503, launchUpdateMessages.unavailable));
    promise.then(resolve, reject).finally(() => signal.removeEventListener("abort", aborted));
    if (signal.aborted) { aborted(); return; }
    signal.addEventListener("abort", aborted, { once: true });
  });
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function success(status: number) { return json(status, { joined: true, message: launchUpdateMessages.success }); }
function json(status: number, body: object, headers: Record<string, string> = {}) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });
}
