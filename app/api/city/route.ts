import { NextResponse, type NextRequest } from "next/server";
import { marketCookie, marketCookieOptions, parseFieldrushCity } from "@/app/lib/fieldrush-city";

// A switch inside the schedule should persist without navigating away from it.
export function POST(request: NextRequest) {
  const { searchParams, protocol } = request.nextUrl;
  const city = parseFieldrushCity(searchParams.get("city"));
  if (!city || searchParams.getAll("city").length !== 1) {
    return new NextResponse(null, { status: 400 });
  }
  const response = new NextResponse(null, { status: 204 });
  response.cookies.set(marketCookie, city, marketCookieOptions(protocol === "https:"));
  return response;
}
