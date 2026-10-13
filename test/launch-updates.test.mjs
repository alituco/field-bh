import assert from "node:assert/strict";
import test from "node:test";

import {
  createLaunchUpdateRateLimiter,
  handleLaunchUpdateSubmission,
  handleLaunchUpdates,
  launchUpdateConfiguration,
  launchUpdateMessages,
} from "../app/api/launch-updates/launch-updates-service.ts";

const origin = "https://fieldrush.com";
const segmentId = "78261eea-8f8b-4381-83c6-79fa7120f1cf";
const contactId = "e169aa45-1ecf-4183-9955-b1499d5701d3";
const productionSegmentId = "ab9d5b1f-239a-42e0-9978-fdd662dbd183";
const timestamp = "2026-10-12T19:30:00.000Z";
const env = {
  VERCEL_ENV: "preview",
  RESEND_PREVIEW_API_KEY: "re_preview_test",
  RESEND_PREVIEW_FIELDRUSH_SEGMENT_ID: segmentId,
};
const signup = { email: "player@example.com", source: "desktop-hero", website: "" };
const consentProperties = {
  fieldrush_consented_at: { value: timestamp, type: "string" },
  fieldrush_signup_source: { value: "desktop-hero", type: "string" },
};

function request(payload = signup, headers = {}) {
  return new Request(`${origin}/api/launch-updates`, {
    method: "POST",
    headers: { origin, "content-type": "application/json", ...headers },
    body: JSON.stringify(payload),
  });
}

function formRequest(payload = signup, headers = {}) {
  return new Request(`${origin}/api/launch-updates`, {
    method: "POST",
    headers: { origin, "content-type": "application/x-www-form-urlencoded; charset=UTF-8", ...headers },
    body: new URLSearchParams(payload),
  });
}

function response(status, body, headers) {
  return Response.json(body, { status, headers });
}

function contact(overrides = {}) {
  return {
    object: "contact", id: contactId, email: signup.email, unsubscribed: false,
    properties: consentProperties, ...overrides,
  };
}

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
      assert.ok(next, `Unexpected provider request: ${options.method} ${url}`);
      return typeof next === "function" ? next(url, options) : next;
    },
  };
}

function options(mock, overrides = {}) {
  return {
    env, fetch: mock.fetch, now: () => Date.parse(timestamp),
    rateLimiter: createLaunchUpdateRateLimiter(), ...overrides,
  };
}

async function outcome(result) {
  return { status: result.status, body: await result.json() };
}

test("a new signup normalizes the address, records consent and saves segment membership without sending email", async () => {
  const mock = transport([
    response(404, {}),
    response(201, { object: "contact", id: contactId }),
    response(200, contact()),
    response(200, { id: segmentId }),
  ]);
  const result = await handleLaunchUpdates(request({ ...signup, email: " PLAYER@EXAMPLE.COM " }), options(mock));
  assert.deepEqual(await outcome(result), {
    status: 200, body: { joined: true, message: launchUpdateMessages.success },
  });
  assert.equal(result.headers.get("cache-control"), "no-store");
  assert.equal(mock.calls[0].url, "https://api.resend.com/contacts/player%40example.com");
  assert.deepEqual(mock.calls[1].parsedBody, {
    email: signup.email,
    properties: { fieldrush_consented_at: timestamp, fieldrush_signup_source: signup.source },
    segments: [{ id: segmentId }],
  });
  assert.ok(mock.calls.every((call) => !call.url.includes("/emails")));
  assert.ok(mock.calls.every((call) => !Object.hasOwn(call.parsedBody ?? {}, "unsubscribed")));
  assert.equal(mock.calls[3].url, `https://api.resend.com/contacts/${contactId}/segments/${segmentId}`);
});

test("active repeat signups preserve original consent and source, and still apply membership", async () => {
  const mock = transport([
    response(200, contact({ properties: {
      fieldrush_consented_at: { value: "2026-09-01T00:00:00.000Z", type: "string" },
      fieldrush_signup_source: { value: "mobile-footer", type: "string" },
    } })),
    response(200, { id: segmentId }),
  ]);
  assert.deepEqual(await outcome(await handleLaunchUpdates(request(), options(mock))), {
    status: 200, body: { joined: true, message: launchUpdateMessages.success },
  });
  assert.deepEqual(mock.calls.map((call) => call.method), ["GET", "POST"]);
});

test("an existing contact receives only missing Fieldrush consent fields", async () => {
  const mock = transport([
    response(200, contact({ properties: {
      fieldrush_consented_at: { value: "2026-09-01T00:00:00.000Z", type: "string" },
      company_name: { value: "Example", type: "string" },
    } })),
    response(200, { object: "contact", id: contactId }),
    response(200, { id: segmentId }),
  ]);
  assert.equal((await handleLaunchUpdates(request(), options(mock))).status, 200);
  assert.deepEqual(mock.calls[1].parsedBody, { properties: { fieldrush_signup_source: signup.source } });
});

test("unsubscribed contacts get a safe error and are never modified", async () => {
  const mock = transport([response(200, contact({ unsubscribed: true, properties: {} }))]);
  assert.deepEqual(await outcome(await handleLaunchUpdates(request(), options(mock))), {
    status: 502, body: { message: launchUpdateMessages.failed },
  });
  assert.deepEqual(mock.calls.map((call) => call.method), ["GET"]);
});

test("a contact creation conflict succeeds only after re-reading contact and applying membership", async () => {
  const mock = transport([
    response(404, {}), response(409, { message: "sensitive provider detail" }),
    response(200, contact()), response(200, { id: segmentId }),
  ]);
  assert.equal((await handleLaunchUpdates(request(), options(mock))).status, 200);
  assert.deepEqual(mock.calls.map((call) => call.method), ["GET", "POST", "GET", "POST"]);
});

test("a racing unsubscribed contact is not resubscribed after creation conflict", async () => {
  const mock = transport([
    response(404, {}), response(409, {}), response(200, contact({ unsubscribed: true })),
  ]);
  assert.equal((await handleLaunchUpdates(request(), options(mock))).status, 502);
  assert.equal(mock.calls.length, 3);
  assert.ok(mock.calls.every((call) => !Object.hasOwn(call.parsedBody ?? {}, "unsubscribed")));
});

test("an already-present segment conflict is accepted only with verified membership", async () => {
  for (const hasMembership of [true, false]) {
    const mock = transport([
      response(200, contact()), response(409, {}),
      response(200, { object: "list", data: hasMembership ? [{ id: segmentId }] : [], has_more: false }),
    ]);
    const result = await handleLaunchUpdates(request(), options(mock));
    assert.equal(result.status, hasMembership ? 200 : 502);
    assert.equal(mock.calls[2].method, "GET");
    assert.equal(mock.calls[2].url, `https://api.resend.com/contacts/${contactId}/segments`);
  }
});

test("invalid payloads fail before any provider operation", async () => {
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

test("honeypot submissions report success without credentials or provider requests", async () => {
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
  const normalizedEmail = "player+launch@example.com";
  const mock = transport([
    response(404, {}), response(201, { object: "contact", id: contactId }),
    response(200, contact({ email: normalizedEmail })), response(200, { id: segmentId }),
  ]);
  const result = await handleLaunchUpdateSubmission(formRequest({
    email: " PLAYER+LAUNCH@EXAMPLE.COM ", source: "mobile-footer", website: "",
    redirect: "https://other.example/steal",
  }), options(mock));
  assert.equal(result.status, 303);
  assert.equal(result.headers.get("location"), `${origin}/launch-updates/confirmation?status=joined`);
  assert.equal(result.headers.get("cache-control"), "no-store");
  assert.equal(await result.text(), "");
  assert.equal(mock.calls[0].url, "https://api.resend.com/contacts/player%2Blaunch%40example.com");
  assert.deepEqual(mock.calls[1].parsedBody.properties, {
    fieldrush_consented_at: timestamp, fieldrush_signup_source: "mobile-footer",
  });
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
    { payload: { website: "filled" }, expected: "joined", env: {} },
    { payload: { ...signup, email: "invalid" }, expected: "invalid" },
    { payload: signup, headers: { origin: "https://other.example" }, expected: "invalid" },
    { payload: { ...signup, extra: "x".repeat(5_000) }, expected: "invalid" },
    { payload: signup, options: { rateLimiter: () => true }, expected: "rate-limited" },
    { payload: signup, options: { env: {} }, expected: "unavailable" },
    { payload: signup, responses: [response(200, contact({ unsubscribed: true }))], expected: "unavailable" },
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
  const mock = transport([response(200, contact()), response(200, { id: segmentId })]);
  const result = await handleLaunchUpdateSubmission(request(), options(mock));
  assert.equal(result.headers.get("location"), null);
  assert.deepEqual(await outcome(result), {
    status: 200, body: { joined: true, message: launchUpdateMessages.success },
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
    const mock = transport([response(200, contact()), response(200, { id: segmentId })]);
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

test("only explicit Vercel production uses production credentials; preview and local fail closed", () => {
  const both = {
    ...env, RESEND_API_KEY: "re_production_test", RESEND_FIELDRUSH_SEGMENT_ID: productionSegmentId,
  };
  assert.deepEqual(launchUpdateConfiguration({ ...both, VERCEL_ENV: "production" }), {
    apiKey: "re_production_test", segmentId: productionSegmentId,
  });
  for (const deployment of ["preview", "development", undefined]) {
    assert.deepEqual(launchUpdateConfiguration({ ...both, VERCEL_ENV: deployment }), {
      apiKey: "re_preview_test", segmentId,
    });
    assert.throws(() => launchUpdateConfiguration({
      VERCEL_ENV: deployment, RESEND_API_KEY: "re_production_test", RESEND_FIELDRUSH_SEGMENT_ID: productionSegmentId,
    }));
  }
  assert.throws(() => launchUpdateConfiguration({ ...both, VERCEL_ENV: "unknown" }));
  assert.throws(() => launchUpdateConfiguration({ ...both, RESEND_PREVIEW_API_KEY: both.RESEND_API_KEY }));
  assert.throws(() => launchUpdateConfiguration({ ...both, RESEND_PREVIEW_FIELDRUSH_SEGMENT_ID: productionSegmentId }));
  assert.throws(() => launchUpdateConfiguration({ ...env, RESEND_PREVIEW_FIELDRUSH_SEGMENT_ID: "not-a-segment-id" }));
});

test("missing credentials return safe temporary unavailability and never fall back", async () => {
  const mock = transport([]);
  const result = await handleLaunchUpdates(request(), options(mock, { env: {
    VERCEL_ENV: "preview", RESEND_API_KEY: "re_production_secret", RESEND_FIELDRUSH_SEGMENT_ID: productionSegmentId,
  } }));
  assert.deepEqual(await outcome(result), { status: 503, body: { message: launchUpdateMessages.unavailable } });
  assert.equal(mock.calls.length, 0);
});

test("provider authentication, validation and server failures return no upstream details", async () => {
  for (const status of [400, 401, 403, 500, 503]) {
    const mock = transport([response(status, { message: "player@example.com re_secret provider detail" })]);
    const result = await outcome(await handleLaunchUpdates(request(), options(mock)));
    assert.equal(result.status, status >= 500 ? 503 : 502);
    assert.doesNotMatch(JSON.stringify(result.body), /player@example|re_secret|provider detail/);
  }
});

test("malformed successful provider payloads never produce signup success", async () => {
  const cases = [
    [response(200, {})],
    [response(200, contact({ unsubscribed: undefined }))],
    [response(200, contact({ email: "other@example.com" }))],
    [response(200, contact({ properties: null }))],
    [response(404, {}), response(201, {})],
    [response(404, {}), response(201, { object: "contact", id: contactId }), response(404, {})],
    [response(200, contact()), response(200, { id: productionSegmentId })],
    [response(200, contact()), new Response("invalid JSON", { status: 200 })],
    [response(200, contact({ properties: {} })), response(200, { object: "contact", id: productionSegmentId })],
  ];
  for (const responses of cases) {
    const mock = transport(responses);
    assert.equal((await handleLaunchUpdates(request(), options(mock))).status, 502);
  }
});

test("provider failure while recording consent or adding/verifying membership prevents success", async () => {
  for (const responses of [
    [response(200, contact({ properties: {} })), response(500, {})],
    [response(200, contact()), response(500, {})],
    [response(200, contact()), response(409, {}), response(500, {})],
    [response(404, {}), response(409, {}), response(404, {})],
  ]) {
    assert.ok((await handleLaunchUpdates(request(), options(transport(responses)))).status >= 500);
  }
});

test("429 is retried once with Retry-After, but excessive delays fail safely", async () => {
  const mock = transport([
    response(429, {}, { "Retry-After": "0" }), response(200, contact()), response(200, { id: segmentId }),
  ]);
  assert.equal((await handleLaunchUpdates(request(), options(mock))).status, 200);
  assert.equal(mock.calls[0].url, mock.calls[1].url);
  const longWait = transport([response(429, {}, { "Retry-After": "120" })]);
  assert.equal((await handleLaunchUpdates(request(), options(longWait))).status, 503);
  assert.equal(longWait.calls.length, 1);
  const exhausted = transport([
    response(429, {}, { "Retry-After": "0" }), response(429, {}, { "Retry-After": "0" }),
  ]);
  assert.equal((await handleLaunchUpdates(request(), options(exhausted))).status, 503);
  assert.equal(exhausted.calls.length, 2);
});

test("the overall deadline aborts a hanging transport even if it ignores the AbortSignal", async () => {
  let passedSignal;
  const mock = transport([(_url, options) => {
    passedSignal = options.signal;
    return new Promise(() => {});
  }]);
  const started = Date.now();
  assert.equal((await handleLaunchUpdates(request(), options(mock, { timeoutMs: 20 }))).status, 503);
  assert.equal(passedSignal.aborted, true);
  assert.ok(Date.now() - started < 1_000);
});

test("the overall deadline also covers a hanging request body and Retry-After wait", async () => {
  const hangingBody = new Request(`${origin}/api/launch-updates`, {
    method: "POST", headers: { origin, "content-type": "application/json" },
    body: new ReadableStream({ start() {} }), duplex: "half",
  });
  assert.equal((await handleLaunchUpdates(hangingBody, options(transport([]), { timeoutMs: 20 }))).status, 503);
  const retryWait = transport([response(429, {}, { "Retry-After": "2" })]);
  assert.equal((await handleLaunchUpdates(request(), options(retryWait, { timeoutMs: 20 }))).status, 503);
  assert.equal(retryWait.calls.length, 1);
});

test("rate limiting caps attempts per address and bounds overflow without evicting existing limits", async () => {
  const limiter = createLaunchUpdateRateLimiter();
  for (let attempt = 0; attempt < 5; attempt += 1) assert.equal(limiter("address", 0), false);
  assert.equal(limiter("address", 0), true);
  assert.equal(limiter("address", 15 * 60 * 1_000), false);
  for (let index = 0; index < 1_000; index += 1) limiter(`address-${index}`, 15 * 60 * 1_000);
  assert.equal(limiter("address", 15 * 60 * 1_000), false);
  for (let index = 0; index < 4; index += 1) limiter(`overflow-${index}`, 15 * 60 * 1_000);
  assert.equal(limiter("overflow-last", 15 * 60 * 1_000), true);

  const blocking = () => true;
  const result = await handleLaunchUpdates(request(), options(transport([]), { rateLimiter: blocking }));
  assert.equal(result.status, 429);
  assert.equal(result.headers.get("retry-after"), "900");
});

test("rotating caller Cloudflare headers cannot bypass the Vercel forwarded-IP rate limit", async () => {
  for (const trustedHeader of ["x-vercel-forwarded-for", "x-forwarded-for"]) {
    const mock = transport([]);
    const sharedOptions = options(mock);
    for (let index = 0; index < 6; index += 1) {
      const headers = {
        [trustedHeader]: "203.0.113.1",
        "cf-connecting-ip": `198.51.100.${index}`,
        ...(trustedHeader === "x-vercel-forwarded-for"
          ? { "x-forwarded-for": `198.51.100.${index}` } : {}),
      };
      const result = await handleLaunchUpdates(request({ website: "filled" }, headers), sharedOptions);
      assert.equal(result.status, index < 5 ? 200 : 429);
    }
    assert.equal(mock.calls.length, 0);
  }
});
