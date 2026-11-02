import assert from "node:assert/strict";
import test from "node:test";
import { createHmac } from "node:crypto";

import {
  handleLaunchUpdateSubmission,
  handleLaunchUpdates,
  launchUpdateConfiguration,
  launchUpdateMessages,
} from "../app/api/launch-updates/launch-updates-service.ts";

const origin = "https://www.fieldrush.gg";
const productionUrl = "https://zjsjuuhborxrlmdcpvlj.supabase.co";
const stagingUrl = "https://nfdkdhdevpstfspazbfn.supabase.co";
const env = {
  VERCEL_ENV: "production", FIELD_ENVIRONMENT: "production",
  SUPABASE_URL: productionUrl, SUPABASE_SERVICE_ROLE_KEY: "service_test_key",
};
const signup = { email: "player@example.com", source: "desktop-hero", website: "" };

function request(payload = signup, headers = {}) {
  return new Request(`${origin}/api/launch-updates`, {
    method: "POST", headers: { origin, "content-type": "application/json", ...headers },
    body: JSON.stringify(payload),
  });
}
function formRequest(payload = signup, headers = {}) {
  return new Request(`${origin}/api/launch-updates`, {
    method: "POST", headers: { origin, "content-type": "application/x-www-form-urlencoded; charset=UTF-8", ...headers },
    body: new URLSearchParams(payload),
  });
}
function response(status, body, headers) { return Response.json(body, { status, headers }); }
function transport(responses) {
  const calls = [];
  return {
    calls,
    fetch: async (url, options) => {
      calls.push({ url, ...options, parsedBody: options.body && JSON.parse(options.body) });
      assert.ok(options.signal instanceof AbortSignal);
      assert.equal(options.cache, "no-store");
      assert.equal(options.redirect, "error");
      const next = responses.shift();
      assert.ok(next, `Unexpected database request: ${options.method} ${url}`);
      return typeof next === "function" ? next(url, options) : next;
    },
  };
}
function options(mock, overrides = {}) { return { env, fetch: mock.fetch, ...overrides }; }
async function outcome(result) { return { status: result.status, body: await result.json() }; }

test("signup normalizes email and saves consent into the single production list without sending email", async () => {
  for (const source of ["desktop-hero", "desktop-footer", "mobile-hero", "mobile-footer"]) {
    const mock = transport([response(200, { status: "saved" })]);
    const result = await handleLaunchUpdates(request({ ...signup, source, email: " PLAYER@EXAMPLE.COM " }, {
      "x-vercel-forwarded-for": "203.0.113.1", "x-forwarded-for": "198.51.100.1", "cf-connecting-ip": "192.0.2.1",
    }), options(mock));
    assert.deepEqual(await outcome(result), { status: 200, body: { joined: true, saved: true, message: launchUpdateMessages.success } });
    assert.equal(mock.calls.length, 1);
    assert.equal(mock.calls[0].url, `${productionUrl}/rest/v1/rpc/save_launch_update`);
    assert.equal(mock.calls[0].method, "POST");
    assert.deepEqual(mock.calls[0].parsedBody, {
      p_email: signup.email, p_placement: source, p_consent_version: "launch-updates-v1",
      p_rate_identity: createHmac("sha256", env.SUPABASE_SERVICE_ROLE_KEY).update(`${productionUrl}:203.0.113.1`).digest("hex"),
    });
    assert.equal(mock.calls[0].headers.apikey, env.SUPABASE_SERVICE_ROLE_KEY);
    assert.equal(mock.calls[0].headers.Authorization, `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`);
    assert.doesNotMatch(JSON.stringify(mock.calls[0].parsedBody), /203\.0\.113|198\.51\.100|192\.0\.2/);
    assert.equal(result.headers.get("cache-control"), "no-store");
  }
});

test("new Supabase secret keys are sent only as apikey, not a JWT bearer", async () => {
  const mock = transport([response(200, { status: "saved" })]);
  assert.equal((await handleLaunchUpdates(request(), options(mock, { env: {
    ...env, SUPABASE_SERVICE_ROLE_KEY: "sb_secret_test",
  } }))).status, 200);
  assert.equal(mock.calls[0].headers.apikey, "sb_secret_test");
  assert.equal(mock.calls[0].headers.Authorization, undefined);
});

test("durable database rate limit returns Retry-After and never reports signup success", async () => {
  const mock = transport([response(200, { status: "rate_limited", retry_after_seconds: 321 })]);
  const result = await handleLaunchUpdates(request(), options(mock));
  assert.deepEqual(await outcome(result), { status: 429, body: { message: launchUpdateMessages.rateLimited } });
  assert.equal(result.headers.get("retry-after"), "321");
});

test("invalid payloads fail before any database operation", async () => {
  const invalid = [
    null, [], "player@example.com", {}, { ...signup, email: 42 },
    { ...signup, email: "a@b" }, { ...signup, email: "a..b@example.com" },
    { ...signup, email: `${"x".repeat(65)}@example.com` },
    { ...signup, email: `a@${"x".repeat(64)}.com` },
    { ...signup, email: `${"x".repeat(64)}@${"d".repeat(63)}.${"e".repeat(63)}.${"f".repeat(63)}.com` },
    { ...signup, source: "untrusted" }, { ...signup, source: 42 },
    { ...signup, website: {} },
  ];
  for (const payload of invalid) {
    const mock = transport([]);
    const result = await handleLaunchUpdates(request(payload), options(mock));
    assert.equal(result.status, 400, JSON.stringify(payload));
    assert.equal(mock.calls.length, 0);
  }
});

test("honeypot submissions report success without credentials or database requests", async () => {
  const mock = transport([]);
  assert.deepEqual(await outcome(await handleLaunchUpdates(request({ website: "https://spam.example" }), options(mock, { env: {} }))), {
    status: 200, body: { joined: true, message: launchUpdateMessages.success },
  });
  assert.equal(mock.calls.length, 0);
});

test("the handler rejects cross-origin browser requests, missing origin and unsupported content types", async () => {
  for (const [headers, expected] of [
    [{ origin: "https://other.example" }, 403],
    [{ origin: "null" }, 403],
    [{ "sec-fetch-site": "cross-site" }, 403],
    [{ "sec-fetch-site": "same-site" }, 403],
    [{ "content-type": "text/plain" }, 415],
  ]) {
    const mock = transport([]);
    assert.equal((await handleLaunchUpdates(request(signup, headers), options(mock))).status, expected);
    assert.equal(mock.calls.length, 0);
  }
  const missingOrigin = request();
  missingOrigin.headers.delete("origin");
  assert.equal((await handleLaunchUpdates(missingOrigin, options(transport([])))).status, 403);
});

test("native form signups normalize encoded addresses and redirect to a fixed confirmation URL", async () => {
  const mock = transport([
    response(200, { status: "saved" }),
  ]);
  const result = await handleLaunchUpdateSubmission(formRequest({
    email: " PLAYER+LAUNCH@EXAMPLE.COM ", source: "mobile-footer", website: "",
    redirect: "https://other.example/steal",
  }), options(mock));
  assert.equal(result.status, 303);
  assert.equal(result.headers.get("location"), `${origin}/launch-updates/confirmation?status=joined`);
  assert.equal(result.headers.get("cache-control"), "no-store");
  assert.equal(await result.text(), "");
  assert.equal(mock.calls[0].parsedBody.p_email, "player+launch@example.com");
  assert.equal(mock.calls[0].parsedBody.p_placement, "mobile-footer");
  assert.doesNotMatch(result.headers.get("location"), /player|email|other\.example/);
});

test("native form parsing rejects repeated fields and bounds actual encoded body bytes", async () => {
  for (const body of [
    "email=player%40example.com&email=other%40example.com&source=desktop-hero",
    "email=player%40example.com&source=desktop-hero&source=mobile-footer",
    "email=player%40example.com&source=desktop-hero&website=&website=filled",
  ]) {
    const native = new Request(`${origin}/api/launch-updates`, {
      method: "POST", headers: { origin, "content-type": "application/x-www-form-urlencoded" }, body,
    });
    const mock = transport([]);
    assert.equal((await handleLaunchUpdates(native, options(mock))).status, 400);
    assert.equal(mock.calls.length, 0);
  }
  const mock = transport([]);
  assert.equal((await handleLaunchUpdates(formRequest({ ...signup, extra: "x".repeat(5_000) }), options(mock))).status, 413);
  assert.equal(mock.calls.length, 0);
});

test("native form redirects reveal only joined, invalid, rate-limited or unavailable status", async () => {
  const cases = [
    { payload: { website: "filled" }, expected: "joined", options: { env: {} } },
    { payload: { ...signup, email: "invalid" }, expected: "invalid" },
    { payload: signup, headers: { origin: "https://other.example" }, expected: "invalid" },
    { payload: { ...signup, extra: "x".repeat(5_000) }, expected: "invalid" },
    { payload: signup, responses: [response(200, { status: "rate_limited", retry_after_seconds: 900 })], expected: "rate-limited" },
    { payload: signup, options: { options: { env: {} } }, expected: "unavailable" },
    { payload: signup, responses: [response(500, {})], expected: "unavailable" },
  ];
  for (const example of cases) {
    const mock = transport(example.responses ?? []);
    const result = await handleLaunchUpdateSubmission(
      formRequest(example.payload, example.headers), options(mock, example.options),
    );
    assert.equal(result.status, 303);
    assert.equal(result.headers.get("location"), `${origin}/launch-updates/confirmation?status=${example.expected}`);
    assert.doesNotMatch(result.headers.get("location"), /player|%40|unsubscribed/);
  }
});

test("JSON submission responses remain JSON without a browser redirect", async () => {
  const mock = transport([response(200, { status: "saved" })]);
  const result = await handleLaunchUpdateSubmission(request(), options(mock));
  assert.equal(result.headers.get("location"), null);
  assert.deepEqual(await outcome(result), {
    status: 200, body: { joined: true, saved: true, message: launchUpdateMessages.success },
  });
});

test("Next proxy requests use the public Host and protocol for origin checks and native redirects", async () => {
  for (const [host, protocol, publicOrigin] of [
    ["127.0.0.1:3007", "http", "http://127.0.0.1:3007"],
    ["www.fieldrush.gg", "https", "https://www.fieldrush.gg"],
    ["www.fieldrush.gg:443", "https", "https://www.fieldrush.gg"],
    ["[::1]:3007", "http", "http://[::1]:3007"],
  ]) {
    const headers = {
      host, origin: publicOrigin, "x-forwarded-proto": protocol,
      "x-forwarded-host": "other.example", "sec-fetch-site": "same-origin",
    };
    const jsonRequest = new Request("http://localhost:3007/api/launch-updates", {
      method: "POST", headers: { ...headers, "content-type": "application/json" },
      body: JSON.stringify(signup),
    });
    const mock = transport([response(200, { status: "saved" })]);
    assert.equal((await handleLaunchUpdateSubmission(jsonRequest, options(mock))).status, 200);

    const nativeRequest = new Request("http://localhost:3007/api/launch-updates", {
      method: "POST", headers: { ...headers, "content-type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ website: "filled" }),
    });
    const result = await handleLaunchUpdateSubmission(nativeRequest, options(transport([])));
    assert.equal(result.status, 303);
    assert.equal(result.headers.get("location"), `${publicOrigin}/launch-updates/confirmation?status=joined`);
  }
});

test("public Host resolution still rejects other origins and ignores caller forwarded-host", async () => {
  for (const claimedOrigin of ["https://other.example", "http://localhost:3007", "https://spoofed.example"]) {
    const req = new Request("http://localhost:3007/api/launch-updates", {
      method: "POST", headers: {
        host: "www.fieldrush.gg", "x-forwarded-proto": "https", "x-forwarded-host": "spoofed.example",
        origin: claimedOrigin, "sec-fetch-site": "same-origin", "content-type": "application/json",
      }, body: JSON.stringify(signup),
    });
    const mock = transport([]);
    assert.equal((await handleLaunchUpdates(req, options(mock))).status, 403);
    assert.equal(mock.calls.length, 0);
  }
});

test("invalid public Host and forwarded protocol fail closed without an unsafe native redirect", async () => {
  for (const [host, protocol] of [
    ["user@www.fieldrush.gg", "https"], ["www.fieldrush.gg/path", "https"],
    ["www.fieldrush.gg?query=1", "https"], ["www.fieldrush.gg#fragment", "https"],
    ["www.fieldrush.gg\\other.example", "https"], ["www.fieldrush.gg,other.example", "https"],
    ["-invalid.fieldrush.gg", "https"], ["www..fieldrush.gg", "https"],
    ["www.fieldrush.gg:70000", "https"], ["www.fieldrush.gg:0", "https"],
    ["www.fieldrush.gg", "https,http"], ["www.fieldrush.gg", "ftp"], ["", "https"],
  ]) {
    const req = new Request("http://localhost:3007/api/launch-updates", {
      method: "POST", headers: {
        host, "x-forwarded-proto": protocol, origin: "https://www.fieldrush.gg",
        "content-type": "application/x-www-form-urlencoded",
      }, body: new URLSearchParams(signup),
    });
    const mock = transport([]);
    const result = await handleLaunchUpdateSubmission(req, options(mock));
    assert.equal(result.status, 403, `${host} ${protocol}`);
    assert.equal(result.headers.get("location"), null);
    assert.equal(mock.calls.length, 0);
  }
});

test("the handler bounds actual body bytes even without a Content-Length header", async () => {
  for (const headers of [{}, { "content-length": "5000" }, { "content-length": "0" }]) {
    const oversized = request({ ...signup, extra: "x".repeat(5_000) }, headers);
    const mock = transport([]);
    assert.equal((await handleLaunchUpdates(oversized, options(mock))).status, 413);
    assert.equal(mock.calls.length, 0);
  }
  const malformed = new Request(`${origin}/api/launch-updates`, {
    method: "POST", headers: { origin, "content-type": "application/json" }, body: "{",
  });
  assert.equal((await handleLaunchUpdates(malformed, options(transport([])))).status, 400);
});

test("production requires its exact database; previews are disabled unless explicitly testing staging", () => {
  assert.deepEqual(launchUpdateConfiguration(env), { apiKey: env.SUPABASE_SERVICE_ROLE_KEY, supabaseUrl: productionUrl });
  for (const deployment of ["preview", "development", undefined]) {
    assert.throws(() => launchUpdateConfiguration({ ...env, VERCEL_ENV: deployment }));
    assert.throws(() => launchUpdateConfiguration({ ...env, VERCEL_ENV: deployment, ALLOW_TEST_LAUNCH_SIGNUPS: "true" }));
    const staging = { ...env, VERCEL_ENV: deployment, FIELD_ENVIRONMENT: "staging", SUPABASE_URL: stagingUrl };
    assert.throws(() => launchUpdateConfiguration(staging));
    assert.deepEqual(launchUpdateConfiguration({ ...staging, ALLOW_TEST_LAUNCH_SIGNUPS: "true" }), {
      apiKey: env.SUPABASE_SERVICE_ROLE_KEY, supabaseUrl: stagingUrl,
    });
  }
  for (const override of [
    { VERCEL_ENV: "unknown" }, { FIELD_ENVIRONMENT: "staging" }, { SUPABASE_URL: stagingUrl },
    { SUPABASE_SERVICE_ROLE_KEY: "" }, { SUPABASE_URL: `${productionUrl}/` },
    { SUPABASE_URL: `http://zjsjuuhborxrlmdcpvlj.supabase.co` },
    { SUPABASE_URL: `${productionUrl}.evil.example` }, { SUPABASE_URL: `${productionUrl}/rest/v1` },
  ]) assert.throws(() => launchUpdateConfiguration({ ...env, ...override }));
});

test("missing database configuration returns unavailable without any write", async () => {
  const mock = transport([]);
  assert.deepEqual(await outcome(await handleLaunchUpdates(request(), options(mock, { env: {} }))), {
    status: 503, body: { message: launchUpdateMessages.unavailable },
  });
  assert.equal(mock.calls.length, 0);
});

test("database authentication, missing migration, validation and server failures disclose no private details", async () => {
  for (const status of [400, 401, 403, 404, 409, 429, 500, 503]) {
    const mock = transport([response(status, { message: "player@example.com service_secret database detail" })]);
    const result = await outcome(await handleLaunchUpdates(request(), options(mock)));
    assert.equal(result.status, 503);
    assert.doesNotMatch(JSON.stringify(result.body), /player@example|service_secret|database detail/);
  }
});

test("only a verified saved RPC result can produce success", async () => {
  for (const body of [null, [], {}, { status: "unknown" }, { joined: true },
    { status: "rate_limited" }, { status: "rate_limited", retry_after_seconds: "900" },
    { status: "rate_limited", retry_after_seconds: 0 }, { status: "rate_limited", retry_after_seconds: 901 },
  ]) {
    assert.equal((await handleLaunchUpdates(request(), options(transport([response(200, body)])))).status, 502);
  }
  assert.equal((await handleLaunchUpdates(request(), options(transport([
    new Response("invalid JSON", { status: 200 }),
  ])))).status, 502);
  assert.equal((await handleLaunchUpdates(request(), options(transport([
    response(200, { status: "saved", padding: "x".repeat(40_000) }),
  ])))).status, 502);
});

test("deadline aborts a hanging database transport and a hanging request body", async () => {
  let passedSignal;
  const mock = transport([(_url, options) => { passedSignal = options.signal; return new Promise(() => {}); }]);
  const started = Date.now();
  assert.equal((await handleLaunchUpdates(request(), options(mock, { timeoutMs: 20 }))).status, 503);
  assert.equal(passedSignal.aborted, true);
  assert.ok(Date.now() - started < 1_000);
  const hanging = new Request(`${origin}/api/launch-updates`, {
    method: "POST", headers: { origin, "content-type": "application/json" },
    body: new ReadableStream({ start() {} }), duplex: "half",
  });
  assert.equal((await handleLaunchUpdates(hanging, options(transport([]), { timeoutMs: 20 }))).status, 503);
});

test("caller Cloudflare headers cannot rotate the production rate-limit identity", async () => {
  for (const trustedHeader of ["x-vercel-forwarded-for", "x-forwarded-for"]) {
    const mock = transport(Array.from({ length: 2 }, () => response(200, { status: "saved" })));
    for (let index = 0; index < 2; index++) {
      await handleLaunchUpdates(request(signup, {
        [trustedHeader]: "203.0.113.1", "cf-connecting-ip": `198.51.100.${index}`,
        ...(trustedHeader === "x-vercel-forwarded-for" ? { "x-forwarded-for": `192.0.2.${index}` } : {}),
      }), options(mock));
    }
    assert.equal(mock.calls[0].parsedBody.p_rate_identity, mock.calls[1].parsedBody.p_rate_identity);
  }
});
