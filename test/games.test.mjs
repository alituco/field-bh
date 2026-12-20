import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import test from "node:test";
import { setTimeout as delay } from "node:timers/promises";

// Node's TypeScript runner needs a file extension for Next's relative imports.
const hooks = registerHooks({
  resolve(specifier, context, next) {
    return next(specifier.startsWith(".") && !specifier.endsWith(".ts") ? specifier + ".ts" : specifier, context);
  },
});
const { handleGames } = await import("../app/api/games/games-service.ts");
hooks.deregister();

const env = {
  VERCEL_ENV: "production",
  FIELD_ENVIRONMENT: "production",
  SUPABASE_URL: "https://zjsjuuhborxrlmdcpvlj.supabase.co",
  SUPABASE_SERVICE_ROLE_KEY: "test-only",
};
const game = {
  market_city_id: "bahrain", venue: "  Test Stadium  ",
  starts_at: "2099-03-15T20:30:00+03:00", timezone: "Asia/Bahrain",
  status: "OPEN", capacity: 12, price_fils: 7500, currency: "USD",
  solo_fixture_visibility: null,
};

function request(query = "city=bahrain") {
  return new Request("https://www.fieldrush.gg/api/games?" + query);
}

function mockDatabase(rows, configuration = env) {
  const calls = [];
  return {
    calls, env: configuration,
    fetch: async (url, init) => {
      calls.push({ url: new URL(url), ...init });
      return Response.json(rows);
    },
  };
}

test("Bahrain returns only public fixture details in kickoff order without user data", async () => {
  const db = mockDatabase([{ ...game, id: "internal", created_by: "private", unexpected: "private" }]);
  const before = Date.now();
  const response = await handleGames(request(), db);
  assert.equal(response.status, 200);
  assert.match(response.headers.get("cache-control"), /max-age=0, s-maxage=25/);
  assert.deepEqual(await response.json(), { games: [{
    venue: "Test Stadium", startsAt: "2099-03-15T17:30:00.000Z", timeZone: "Asia/Bahrain",
    capacity: 12, status: "OPEN", priceFils: 7500, currency: "USD",
  }] });

  assert.equal(db.calls.length, 1);
  const [call] = db.calls;
  assert.equal(call.method, "GET");
  assert.equal(call.url.origin, env.SUPABASE_URL);
  assert.equal(call.url.pathname, "/rest/v1/open_queue_games");
  assert.equal(call.cache, "no-store");
  assert.equal(call.redirect, "error");
  assert.ok(call.signal instanceof AbortSignal);
  assert.deepEqual(call.headers, { apikey: "test-only", Authorization: "Bearer test-only" });
  const query = call.url.searchParams;
  assert.equal(query.get("select"),
    "market_city_id,venue,starts_at,timezone,capacity,status,price_fils,currency,solo_fixture_visibility(hidden_at),fieldrush_cities!inner()");
  assert.equal(query.get("market_city_id"), "eq.bahrain");
  assert.equal(query.get("fieldrush_cities.active"), "eq.true");
  assert.equal(query.get("solo_fixture_visibility"), "is.null");
  assert.equal(query.get("status"), "in.(OPEN,FULL)");
  assert.equal(query.get("operational_state"), "eq.NORMAL");
  assert.equal(query.get("actual_started_at"), "is.null");
  assert.equal(query.get("white_score"), "is.null");
  assert.equal(query.get("black_score"), "is.null");
  assert.match(query.get("starts_at"), /^gt\./);
  const cutoff = Date.parse(query.get("starts_at").slice(3));
  assert.ok(cutoff >= before && cutoff <= Date.now());
  assert.equal(query.get("order"), "starts_at.asc,id.asc");
  assert.equal(query.get("limit"), "5");
});

test("Phoenix accepts FULL games, limits results to five, and supports staging secret keys", async () => {
  const db = mockDatabase(Array.from({ length: 6 }, (_, i) => ({
    ...game, market_city_id: "phoenix", timezone: "America/Phoenix", status: "FULL",
    starts_at: `2099-03-${15 + i}T19:00:00-07:00`,
  })), {
    VERCEL_ENV: "preview", FIELD_ENVIRONMENT: "staging",
    SUPABASE_URL: "https://nfdkdhdevpstfspazbfn.supabase.co",
    SUPABASE_SERVICE_ROLE_KEY: "sb_secret_test",
  });
  const response = await handleGames(request("city=phoenix"), db);
  assert.equal(response.status, 200);
  const { games } = await response.json();
  assert.equal(games.length, 5);
  assert.equal(games[0].status, "FULL");
  assert.equal(games[4].startsAt, "2099-03-20T02:00:00.000Z");
  assert.equal(db.calls[0].url.searchParams.get("market_city_id"), "eq.phoenix");
  assert.equal(db.calls[0].url.origin, db.env.SUPABASE_URL);
  assert.deepEqual(db.calls[0].headers, { apikey: "sb_secret_test" });
});

test("omits past, hidden, other-city and ineligible matches even if returned by the database", async () => {
  const rows = [
    { ...game, starts_at: "2020-01-01T00:00:00Z" },
    { ...game, market_city_id: "phoenix" },
    { ...game, solo_fixture_visibility: { hidden_at: "2025-01-01T00:00:00Z" } },
    ...["LIVE", "FINAL", "CANCELLED", "UNKNOWN"].map(status => ({ ...game, status })),
    { ...game, currency: "BHD", price_fils: 2750 },
  ];
  const { games } = await (await handleGames(request(), mockDatabase(rows))).json();
  assert.equal(games.length, 1);
  assert.equal(games[0].currency, "BHD");
  assert.equal(games[0].priceFils, 2750);
});

test("a valid empty schedule returns 200 with an empty list", async () => {
  const response = await handleGames(request(), mockDatabase([]));
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { games: [] });
});

test("only a single explicit allowlisted city may start a database read", async () => {
  for (const query of [
    "", "city=", "city=Bahrain", "city=unknown", "city=phoenix&city=bahrain",
    "city=bahrain&select=*", "city=bahrain%26status%3Deq.CANCELLED",
  ]) {
    const db = mockDatabase([]);
    const response = await handleGames(request(query), db);
    assert.equal(response.status, 400, query);
    assert.equal(response.headers.get("cache-control"), "no-store");
    assert.equal(db.calls.length, 0);
  }
});

test("missing or cross-environment database settings fail before any request", async () => {
  for (const overrides of [
    { VERCEL_ENV: "preview" }, { VERCEL_ENV: undefined }, { FIELD_ENVIRONMENT: "staging" },
    { SUPABASE_URL: "https://example.com" }, { SUPABASE_SERVICE_ROLE_KEY: " " },
    { SUPABASE_SERVICE_ROLE_KEY: "invalid\nkey" },
  ]) {
    const db = mockDatabase([], { ...env, ...overrides });
    const response = await handleGames(request(), db);
    assert.equal(response.status, 503);
    assert.equal(db.calls.length, 0);
  }
});

test("upstream and data errors return an uncached 503 without exposing details", async () => {
  for (const fetch of [
    async () => { throw new Error("private connection details"); },
    async () => new Response("private database error", { status: 403 }),
    async () => new Response("invalid JSON"),
    async () => Response.json({ message: "private" }),
    ...[{ starts_at: "bad" }, { price_fils: -1 }, { capacity: 13 }, { timezone: "bad" },
      { venue: " " }, { currency: "unknown" }].map(fields => mockDatabase([{ ...game, ...fields }]).fetch),
  ]) {
    const response = await handleGames(request(), { env, fetch });
    assert.equal(response.status, 503);
    assert.equal(response.headers.get("cache-control"), "no-store");
    assert.deepEqual(await response.json(), { message: "Games are temporarily unavailable." });
  }
});

test("a slow upstream is aborted and returns 503", async () => {
  let observedSignal;
  const response = await handleGames(request(), {
    env, timeoutMs: 10,
    fetch: async (_, { signal }) => {
      observedSignal = signal;
      await delay(1000, null, { signal });
      return Response.json([]);
    },
  });
  assert.equal(observedSignal.aborted, true);
  assert.equal(response.status, 503);
});
