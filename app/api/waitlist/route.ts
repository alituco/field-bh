import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";

import {
  assertWaitlistDeploymentTarget,
  parseWaitlistApplication,
  saveWaitlistApplication,
  waitlistMessages,
} from "./waitlist-service";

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
  const messages = waitlistMessages;
  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (contentLength > 16_384) {
    return NextResponse.json({ message: messages.invalid }, { status: 413 });
  }

  if (isRateLimited(clientAddress(request))) {
    return NextResponse.json(
      { message: messages.rateLimited },
      { status: 429 },
    );
  }

  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  let supabaseUrl: string;

  try {
    supabaseUrl = assertWaitlistDeploymentTarget(
      process.env.VERCEL_ENV,
      process.env.FIELD_ENVIRONMENT,
      process.env.SUPABASE_URL,
    ).supabaseUrl;
  } catch (error) {
    console.error(
      "Waitlist database environment is not configured safely.",
      error instanceof Error ? error.message : error,
    );
    return NextResponse.json(
      { message: messages.unavailable },
      { status: 503 },
    );
  }

  if (!serviceRoleKey) {
    console.error("Waitlist database service role is not configured.");
    return NextResponse.json(
      { message: messages.unavailable },
      { status: 503 },
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ message: messages.invalid }, { status: 400 });
  }

  const parsed = parseWaitlistApplication(payload);
  if (!parsed.ok) {
    return NextResponse.json(parsed.response.body, {
      status: parsed.response.status,
    });
  }
  if (!parsed.application) {
    return NextResponse.json(parsed.response?.body ?? { joined: true }, {
      status: parsed.response?.status ?? 200,
    });
  }

  const admin = createClient(supabaseUrl, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });

  const result = await saveWaitlistApplication(
    parsed.application,
    async (application) => {
      const { data, error } = await admin.rpc("save_waitlist_application", {
        p_full_name: application.full_name,
        p_email: application.email,
        p_phone: application.phone,
        p_age: application.age,
        p_preferred_position: application.preferred_position,
        p_interest: application.interest,
      });
      return { data, error };
    },
  );

  if (result.databaseError) {
    console.error("Waitlist save failed", { code: result.databaseError.code });
  }

  return NextResponse.json(result.body, { status: result.status });
}
