import { timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";

const attempts = new Map<string, { count: number; resetAt: number }>();

function sameCode(first: string, second: string) {
  const left = Buffer.from(first);
  const right = Buffer.from(second);
  return left.length === right.length && timingSafeEqual(left, right);
}

export async function POST(request: NextRequest) {
  const forwarded = request.headers.get("x-forwarded-for");
  const clientId = forwarded?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const current = attempts.get(clientId);
  if (current && current.resetAt > now && current.count >= 10) {
    return NextResponse.json(
      { error: "Too many attempts. Wait a few minutes and try again." },
      { status: 429 },
    );
  }
  attempts.set(clientId, {
    count: current && current.resetAt > now ? current.count + 1 : 1,
    resetAt: current && current.resetAt > now ? current.resetAt : now + 600_000,
  });

  const body = (await request.json().catch(() => null)) as {
    code?: unknown;
  } | null;
  const code =
    typeof body?.code === "string" ? body.code.trim().toUpperCase() : "";
  if (code.length < 6 || code.length > 64) {
    return NextResponse.json(
      { error: "Enter a valid invitation code." },
      { status: 400 },
    );
  }

  const availableCodes = (process.env.INVITE_CODES ?? "")
    .split(",")
    .map((value) => value.trim().toUpperCase())
    .filter(Boolean);

  if (availableCodes.length === 0) {
    return NextResponse.json(
      {
        error:
          "Private invitation access has not opened yet. Keep your code safe.",
      },
      { status: 503 },
    );
  }

  if (!availableCodes.some((candidate) => sameCode(candidate, code))) {
    return NextResponse.json(
      { error: "That invitation is not active. Check the code and try again." },
      { status: 401 },
    );
  }

  return NextResponse.json({
    redirectUrl:
      process.env.INVITE_REDIRECT_URL?.trim() || "/apply?invited=true",
  });
}
