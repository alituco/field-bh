const RESEND_ORIGIN = "https://api.resend.com";
const MAX_BODY_BYTES = 4_096;
const MAX_PROVIDER_BYTES = 32_768;
const REQUEST_TIMEOUT_MS = 8_000;
const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const EMAIL_PATTERN = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/i;

export const launchUpdateSources = [
  "desktop-hero",
  "desktop-footer",
  "mobile-hero",
  "mobile-footer",
] as const;

export const launchUpdateMessages = {
  success: "You’re on the launch updates list.",
  invalid: "Please check the form and try again.",
  email: "Enter a valid email address.",
  unavailable: "Launch updates are temporarily unavailable. Please try again.",
  failed: "We couldn’t save your email. Please try again.",
  rateLimited: "Too many attempts. Please try again in a few minutes.",
} as const;

type Signup = { email: string; source: (typeof launchUpdateSources)[number] };
type Environment = Record<string, string | undefined>;
type Contact = {
  id: string;
  email: string;
  unsubscribed: boolean;
  properties: Record<string, unknown>;
};
type ProviderResult = { status: number; body: unknown };
type HandlerOptions = {
  env?: Environment;
  fetch?: typeof fetch;
  now?: () => number;
  rateLimiter?: ReturnType<typeof createLaunchUpdateRateLimiter>;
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
  if (deployment && !["production", "preview", "development"].includes(deployment)) {
    throw new Error("Unrecognized launch updates deployment.");
  }
  const production = deployment === "production";
  const apiKey = (production ? env.RESEND_API_KEY : env.RESEND_PREVIEW_API_KEY)?.trim();
  const segmentId = (production
    ? env.RESEND_FIELDRUSH_SEGMENT_ID
    : env.RESEND_PREVIEW_FIELDRUSH_SEGMENT_ID)?.trim();

  if (!apiKey || /[\r\n]/.test(apiKey) || !segmentId || !UUID_PATTERN.test(segmentId)) {
    throw new Error("Launch updates credentials are not configured.");
  }
  // Resend Contacts are global within an account. Preview must use its own
  // account/key and segment; it never falls back to production credentials.
  if (!production && (
    apiKey === env.RESEND_API_KEY?.trim() ||
    segmentId === env.RESEND_FIELDRUSH_SEGMENT_ID?.trim()
  )) {
    throw new Error("Preview launch updates must be isolated from production.");
  }
  return { apiKey, segmentId };
}

export function parseLaunchUpdateSignup(payload: unknown): Signup | null {
  if (!isRecord(payload)) {
    throw new RequestFailure(400, launchUpdateMessages.invalid);
  }
  if (payload.website !== undefined && typeof payload.website !== "string") {
    throw new RequestFailure(400, launchUpdateMessages.invalid);
  }
  // A filled honeypot returns success without contacting the provider.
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

export function createLaunchUpdateRateLimiter() {
  const entries = new Map<string, { count: number; resetsAt: number }>();
  let overflow = { count: 0, resetsAt: 0 };
  const windowMs = 15 * 60 * 1_000;
  const maxRequests = 5;
  const maxEntries = 1_000;
  return (address: string, now: number) => {
    for (const [key, value] of entries) {
      if (value.resetsAt <= now) entries.delete(key);
    }
    let entry = entries.get(address);
    if (!entry) {
      if (entries.size >= maxEntries) {
        if (overflow.resetsAt <= now) overflow = { count: 0, resetsAt: now + windowMs };
        entry = overflow;
      } else {
        entry = { count: 0, resetsAt: now + windowMs };
        entries.set(address, entry);
      }
    }
    entry.count += 1;
    return entry.count > maxRequests;
  };
}

const instanceRateLimiter = createLaunchUpdateRateLimiter();

export async function handleLaunchUpdates(request: Request, options: HandlerOptions = {}) {
  const now = options.now ?? Date.now;
  const rateLimiter = options.rateLimiter ?? instanceRateLimiter;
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
    const address = (
      // Vercel supplies these headers and overwrites spoofed forwarded IPs.
      // A caller-provided Cloudflare header must not choose the rate-limit key.
      request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() ??
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown"
    ).slice(0, 256);
    if (rateLimiter(address, now())) {
      return json(429, { message: launchUpdateMessages.rateLimited }, { "Retry-After": "900" });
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
    const provider = createProvider(configuration.apiKey, options.fetch ?? fetch, signal);
    const emailPath = `/contacts/${encodeURIComponent(signup.email)}`;
    let contact = await getContact(provider, emailPath, signup.email);
    const properties = {
      fieldrush_consented_at: new Date(now()).toISOString(),
      fieldrush_signup_source: signup.source,
    };

    if (!contact) {
      const result = await provider("/contacts", "POST", {
        email: signup.email,
        properties,
        segments: [{ id: configuration.segmentId }],
        // Never send `unsubscribed: false`: a concurrent or existing contact
        // must retain its global unsubscribe preference.
      });
      if (isSuccessful(result.status)) {
        if (!isRecord(result.body) || result.body.object !== "contact" || !validId(result.body.id)) {
          throw new RequestFailure(502, launchUpdateMessages.failed);
        }
        contact = await getContact(provider, `/contacts/${result.body.id}`, signup.email);
      } else if ([400, 409, 422].includes(result.status)) {
        // A racing signup may have created this contact. A conflict by itself
        // never counts as success; verify subscription and segment membership.
        contact = await getContact(provider, emailPath, signup.email);
      } else {
        throw providerFailure(result.status);
      }
      if (!contact) throw new RequestFailure(502, launchUpdateMessages.failed);
    }

    if (contact.unsubscribed) {
      throw new RequestFailure(502, launchUpdateMessages.failed);
    }
    const missingProperties: Record<string, string> = {};
    for (const [key, value] of Object.entries(properties)) {
      const existing = contact.properties[key];
      if (!isRecord(existing) || typeof existing.value !== "string" || !existing.value.trim()) {
        missingProperties[key] = value;
      }
    }
    if (Object.keys(missingProperties).length) {
      const result = await provider(`/contacts/${contact.id}`, "PATCH", { properties: missingProperties });
      if (!isSuccessful(result.status)) throw providerFailure(result.status);
      if (!isRecord(result.body) || result.body.object !== "contact" || result.body.id !== contact.id) {
        throw new RequestFailure(502, launchUpdateMessages.failed);
      }
    }

    const segmentPath = `/contacts/${contact.id}/segments`;
    const membership = await provider(`${segmentPath}/${configuration.segmentId}`, "POST");
    if (isSuccessful(membership.status)) {
      if (!isRecord(membership.body) || membership.body.id !== configuration.segmentId) {
        throw new RequestFailure(502, launchUpdateMessages.failed);
      }
    } else if ([400, 409, 422].includes(membership.status)) {
      const listed = await provider(segmentPath, "GET");
      if (!isSuccessful(listed.status)) throw providerFailure(listed.status);
      if (
        !isRecord(listed.body) || listed.body.object !== "list" || !Array.isArray(listed.body.data) ||
        !listed.body.data.some((segment) => isRecord(segment) && segment.id === configuration.segmentId)
      ) {
        throw new RequestFailure(502, launchUpdateMessages.failed);
      }
    } else {
      throw providerFailure(membership.status);
    }
    return success(200);
  } catch (error) {
    if (error instanceof RequestFailure) return json(error.status, { message: error.userMessage });
    // Provider errors, request bodies, email addresses and keys never enter logs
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

function createProvider(apiKey: string, transport: typeof fetch, signal: AbortSignal) {
  return async (path: string, method: string, body?: unknown): Promise<ProviderResult> => {
    for (let attempt = 0; attempt < 2; attempt += 1) {
      const response = await abortable(transport(`${RESEND_ORIGIN}${path}`, {
        method,
        headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
        ...(body === undefined ? {} : { body: JSON.stringify(body) }),
        cache: "no-store",
        redirect: "error",
        signal,
      }), signal);
      if (response.status === 429 && attempt === 0) {
        // The account's API rate limit also applies to contact operations.
        // Retry once within the overall deadline; never wait an unbounded time.
        const retryAfter = Number(response.headers.get("retry-after") ?? "1");
        void response.body?.cancel().catch(() => {});
        if (!Number.isFinite(retryAfter) || retryAfter < 0 || retryAfter > 2) {
          return { status: 429, body: null };
        }
        await delay(Math.max(retryAfter, 0.1) * 1_000, signal);
        continue;
      }
      // Upstream error bodies may contain sensitive information. Only parse
      // successful JSON responses, and bound even those response bodies.
      if (!response.ok) {
        void response.body?.cancel().catch(() => {});
        return { status: response.status, body: null };
      }
      return { status: response.status, body: await readJson(response, MAX_PROVIDER_BYTES, signal, false) };
    }
    throw new RequestFailure(503, launchUpdateMessages.unavailable);
  };
}

async function getContact(
  provider: ReturnType<typeof createProvider>, path: string, email: string,
): Promise<Contact | null> {
  const result = await provider(path, "GET");
  if (result.status === 404) return null;
  if (!isSuccessful(result.status)) throw providerFailure(result.status);
  const body = result.body;
  if (
    !isRecord(body) || body.object !== "contact" || !validId(body.id) ||
    typeof body.email !== "string" || body.email.trim().toLowerCase() !== email ||
    typeof body.unsubscribed !== "boolean" ||
    (body.properties !== undefined && !isRecord(body.properties))
  ) {
    throw new RequestFailure(502, launchUpdateMessages.failed);
  }
  return {
    id: body.id as string, email, unsubscribed: body.unsubscribed,
    properties: (body.properties ?? {}) as Record<string, unknown>,
  };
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

function delay(milliseconds: number, signal: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    const aborted = () => {
      clearTimeout(timer);
      reject(new RequestFailure(503, launchUpdateMessages.unavailable));
    };
    const timer = setTimeout(() => {
      signal.removeEventListener("abort", aborted);
      resolve();
    }, milliseconds);
    if (signal.aborted) { aborted(); return; }
    signal.addEventListener("abort", aborted, { once: true });
  });
}

function providerFailure(status: number) {
  return new RequestFailure(status === 429 || status >= 500 ? 503 : 502,
    status === 429 || status >= 500 ? launchUpdateMessages.unavailable : launchUpdateMessages.failed);
}
function isSuccessful(status: number) { return status >= 200 && status < 300; }
function validId(value: unknown): value is string { return typeof value === "string" && UUID_PATTERN.test(value); }
function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function success(status: number) { return json(status, { joined: true, message: launchUpdateMessages.success }); }
function json(status: number, body: object, headers: Record<string, string> = {}) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });
}
