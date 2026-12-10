import { NextResponse, type NextRequest } from "next/server";
import { marketCookie, parseFieldrushCity, resolveFieldrushCity } from "./app/lib/fieldrush-city";

export function proxy(request: NextRequest) {
  const url = request.nextUrl;
  const explicit = parseFieldrushCity(url.searchParams.get("city"));
  const selected = resolveFieldrushCity(
    explicit,
    request.cookies.get(marketCookie)?.value ?? null,
    request.headers.get("x-vercel-ip-country"),
  );

  // The shareable Bahrain URL is stable, including for US visitors and crawlers.
  const isHome = url.pathname === "/";
  const shouldRedirect = isHome && selected === "bahrain";
  const destination = url.clone();
  destination.pathname = "/bahrain";
  destination.searchParams.delete("city");

  const response = shouldRedirect ? NextResponse.redirect(destination, 307) : NextResponse.next();

  // Never share country- or preference-dependent redirects between visitors.
  if (isHome || explicit) {
    response.headers.set("Cache-Control", "private, no-store");
  }

  if (explicit && (isHome || explicit === "bahrain")) {
    response.cookies.set(marketCookie, explicit, {
      path: "/",
      maxAge: 60 * 60 * 24 * 180,
      sameSite: "lax",
      httpOnly: true,
      secure: url.protocol === "https:",
    });
  }
  return response;
}

export const config = { matcher: ["/", "/bahrain"] };
