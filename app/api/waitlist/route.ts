import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[+()\d\s-]{7,30}$/;
const ALLOWED_INTERESTS = new Set([
  "SOLO_PLAYER",
  "CLAN_PLAYER",
  "CLAN_LEADER",
]);
const ALLOWED_POSITIONS = new Set([
  "GOALKEEPER",
  "DEFENDER",
  "MIDFIELDER",
  "ATTACKER",
]);
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;

type RateLimitEntry = {
  count: number;
  resetsAt: number;
};

const rateLimits = new Map<string, RateLimitEntry>();

function clientAddress(request: NextRequest) {
  return (
    request.headers.get("cf-connecting-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown"
  );
}

function isRateLimited(key: string) {
  const now = Date.now();

  if (rateLimits.size > 500) {
    for (const [address, entry] of rateLimits) {
      if (entry.resetsAt <= now) {
        rateLimits.delete(address);
      }
    }
  }

  const current = rateLimits.get(key);

  if (!current || current.resetsAt <= now) {
    rateLimits.set(key, {
      count: 1,
      resetsAt: now + RATE_LIMIT_WINDOW_MS,
    });
    return false;
  }

  current.count += 1;
  return current.count > RATE_LIMIT_MAX_REQUESTS;
}

export async function POST(request: NextRequest) {
  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (contentLength > 16_384) {
    return NextResponse.json(
      { message: "Please check the form and try again." },
      { status: 413 },
    );
  }

  if (isRateLimited(clientAddress(request))) {
    return NextResponse.json(
      { message: "Too many attempts. Please try again in a few minutes." },
      { status: 429 },
    );
  }

  const supabaseUrl = process.env.SUPABASE_URL?.trim();
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (!supabaseUrl || !serviceRoleKey) {
    console.error("Waitlist database environment is not configured.");
    return NextResponse.json(
      { message: "The waitlist is temporarily unavailable. Please try again." },
      { status: 503 },
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { message: "Please check the form and try again." },
      { status: 400 },
    );
  }

  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return NextResponse.json(
      { message: "Please check the form and try again." },
      { status: 400 },
    );
  }

  const body = payload as Record<string, unknown>;
  const fullName = String(body.fullName ?? "").trim().replace(/\s+/g, " ");
  const email = String(body.email ?? "").trim().toLowerCase();
  const ageInput = String(body.age ?? "").trim();
  const age = Number(ageInput);
  const phone = String(body.phone ?? "").trim();
  const interest = String(body.interest ?? "").trim().toUpperCase();
  const position = String(body.position ?? "").trim().toUpperCase();
  const website = String(body.website ?? "").trim();

  // Silent success for the honeypot keeps automated submissions inexpensive.
  if (website) {
    return NextResponse.json({ joined: true }, { status: 200 });
  }

  if (fullName.length < 2 || fullName.length > 100) {
    return NextResponse.json(
      { message: "Enter your full name." },
      { status: 400 },
    );
  }

  if (
    email.length > 254 ||
    !EMAIL_PATTERN.test(email) ||
    !ALLOWED_INTERESTS.has(interest)
  ) {
    return NextResponse.json(
      { message: "Enter a valid email and choose how you want to join." },
      { status: 400 },
    );
  }

  if (
    !/^\d{1,3}$/.test(ageInput) ||
    !Number.isInteger(age) ||
    age < 12 ||
    age > 100
  ) {
    return NextResponse.json(
      { message: "Enter an age between 12 and 100." },
      { status: 400 },
    );
  }

  if (phone && !PHONE_PATTERN.test(phone)) {
    return NextResponse.json(
      { message: "Enter a valid phone number or leave it blank." },
      { status: 400 },
    );
  }

  if (position && !ALLOWED_POSITIONS.has(position)) {
    return NextResponse.json(
      { message: "Choose a valid position or leave it blank." },
      { status: 400 },
    );
  }

  const admin = createClient(supabaseUrl, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });

  const { error } = await admin.from("season_zero_waitlist").insert({
    full_name: fullName,
    email,
    age,
    phone: phone || null,
    interest,
    preferred_position: position || null,
    source: "FIELD_BH",
  });

  if (error?.code === "23505") {
    return NextResponse.json(
      {
        joined: true,
        alreadyJoined: true,
        message: "You’re already on the Season Zero waitlist.",
      },
      { status: 200 },
    );
  }

  if (error) {
    console.error("Waitlist insert failed", {
      code: error.code,
      message: error.message,
    });
    return NextResponse.json(
      { message: "We could not save your place. Please try again." },
      { status: 500 },
    );
  }

  return NextResponse.json(
    {
      joined: true,
      message: "You’re on the Season Zero waitlist.",
    },
    { status: 201 },
  );
}
