import { NextResponse, type NextRequest } from "next/server";
import { marketCookie, marketCookieOptions, parseFieldrushCity, resolveFieldrushCity } from "./app/lib/fieldrush-city";

export function proxy(request: NextRequest) {
  const url = request.nextUrl;
  const explicit = parseFieldrushCity(url.searchParams.get("city"));

  // A shared Bahrain link always opens Bahrain unless the visitor explicitly switches.
  if (url.pathname === "/bahrain" && !explicit) return NextResponse.next();

  const selected = resolveFieldrushCity(
    explicit,
    request.cookies.get(marketCookie)?.value ?? null,
    request.headers.get("x-vercel-ip-country"),
    request.headers.get("x-vercel-ip-latitude"),
    request.headers.get("x-vercel-ip-longitude"),
  );

  const destination = url.clone();
  destination.pathname = selected === "bahrain" ? "/bahrain" : "/";
  // Keep ?city=phoenix on the home redirect so it also works when cookies are disabled.
  if (selected === "bahrain") destination.searchParams.delete("city");
  const response = destination.pathname === url.pathname
    ? NextResponse.next()
    : NextResponse.redirect(destination, 307);

  // Never share country- or preference-dependent redirects between visitors.
  response.headers.set("Cache-Control", "private, no-store");

  if (explicit) {
    response.cookies.set(marketCookie, explicit, marketCookieOptions(url.protocol === "https:"));
  }
  return response;
}

export const config = { matcher: ["/", "/bahrain"] };
