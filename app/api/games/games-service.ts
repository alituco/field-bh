import { parseFieldrushCity, type FieldrushCity } from "../../lib/fieldrush-city";
import { assertWaitlistDeploymentTarget } from "../waitlist/waitlist-service";

export type PublicGame = {
  venue: string;
  startsAt: string;
  timeZone: string;
  capacity: number;
  status: "OPEN" | "FULL";
  priceFils: number;
  currency: "USD" | "BHD";
};

type HandlerOptions = {
  env?: Record<string, string | undefined>;
  fetch?: typeof fetch;
  timeoutMs?: number;
};

const GAME_LIMIT = 5;

function publicGame(value: unknown, city: FieldrushCity, now: number): PublicGame | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new Error("Invalid game record");
  }
  const row = value as Record<string, unknown>;
  const { venue, starts_at, timezone, capacity, status, price_fils, currency } = row;
  if (
    row.market_city_id !== city || row.solo_fixture_visibility != null ||
    (status !== "OPEN" && status !== "FULL")
  ) return null;

  const start = typeof starts_at === "string" ? Date.parse(starts_at) : NaN;
  if (start <= now) return null;
  if (
    !Number.isFinite(start) || typeof venue !== "string" || !venue.trim() ||
    typeof timezone !== "string" || !timezone ||
    typeof capacity !== "number" || capacity < 10 || capacity > 22 || capacity % 2 !== 0 ||
    typeof price_fils !== "number" || !Number.isSafeInteger(price_fils) || price_fils < 0 ||
    (currency !== "USD" && currency !== "BHD")
  ) throw new Error("Invalid game details");

  // Validate the saved venue time zone before it reaches browser date formatting.
  new Intl.DateTimeFormat("en", { timeZone: timezone });
  return {
    venue: venue.trim(), startsAt: new Date(start).toISOString(), timeZone: timezone,
    capacity, status, priceFils: price_fils, currency,
  };
}

function failure(status: 400 | 503) {
  const message = status === 400 ? "Choose Phoenix or Bahrain." : "Games are temporarily unavailable.";
  return Response.json({ message }, { status, headers: { "Cache-Control": "no-store" } });
}

export async function handleGames(request: Request, options: HandlerOptions = {}) {
  const { searchParams } = new URL(request.url);
  const city = searchParams.size === 1 ? parseFieldrushCity(searchParams.get("city")) : null;
  if (!city) return failure(400);

  try {
    const env = options.env ?? process.env;
    const { supabaseUrl } = assertWaitlistDeploymentTarget(
      env.VERCEL_ENV, env.FIELD_ENVIRONMENT, env.SUPABASE_URL,
    );
    const key = env.SUPABASE_SERVICE_ROLE_KEY?.trim();
    if (!key || /[\r\n]/.test(key)) return failure(503);

    // The mobile fixture RPC is scoped to the signed-in player's region.
    // Only select public schedule details for the explicitly selected market.
    const url = new URL("/rest/v1/open_queue_games", supabaseUrl);
    url.search = new URLSearchParams({
      select: "market_city_id,venue,starts_at,timezone,capacity,status,price_fils,currency,solo_fixture_visibility(hidden_at),fieldrush_cities!inner()",
      market_city_id: `eq.${city}`,
      "fieldrush_cities.active": "eq.true",
      solo_fixture_visibility: "is.null",
      starts_at: `gt.${new Date().toISOString()}`,
      status: "in.(OPEN,FULL)",
      operational_state: "eq.NORMAL",
      actual_started_at: "is.null",
      white_score: "is.null",
      black_score: "is.null",
      order: "starts_at.asc,id.asc",
      limit: String(GAME_LIMIT),
    }).toString();

    const response = await (options.fetch ?? fetch)(url, {
      method: "GET", cache: "no-store", redirect: "error",
      signal: AbortSignal.timeout(options.timeoutMs ?? 4_000),
      headers: {
        apikey: key,
        ...(key.startsWith("sb_secret_") ? {} : { Authorization: `Bearer ${key}` }),
      },
    });
    if (!response.ok) {
      void response.body?.cancel().catch(() => {});
      return failure(503);
    }

    const rows: unknown = await response.json();
    if (!Array.isArray(rows)) return failure(503);
    const now = Date.now();
    const games = rows.map(row => publicGame(row, city, now))
      .filter(game => game !== null).slice(0, GAME_LIMIT);
    return Response.json({ games }, {
      headers: { "Cache-Control": "public, max-age=0, s-maxage=25, must-revalidate" },
    });
  } catch {
    return failure(503);
  }
}
