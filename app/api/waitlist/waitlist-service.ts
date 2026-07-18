export const FIELD_STAGING_PROJECT_REF = "nfdkdhdevpstfspazbfn";
export const FIELD_PRODUCTION_PROJECT_REF = "zjsjuuhborxrlmdcpvlj";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[+()\d\s-]{7,30}$/;

export const WAITLIST_INTERESTS = [
  "SOLO_PLAYER",
  "CLAN_PLAYER",
  "CLAN_LEADER",
] as const;

export const WAITLIST_POSITIONS = [
  "GOALKEEPER",
  "DEFENDER",
  "MIDFIELDER",
  "ATTACKER",
] as const;

type FieldEnvironment = "staging" | "production";
type VercelEnvironment = "development" | "preview" | "production";
type WaitlistInterest = (typeof WAITLIST_INTERESTS)[number];
type WaitlistPosition = (typeof WAITLIST_POSITIONS)[number];
export type WaitlistLocale = "en" | "ar";

export const waitlistMessages = {
  en: {
    invalid: "Please check the form and try again.",
    name: "Enter your full name.",
    emailAndInterest: "Enter a valid email and choose how you want to join.",
    age: "Enter an age between 12 and 100.",
    phone: "Enter a valid phone number or leave it blank.",
    position: "Choose a valid position or leave it blank.",
    duplicate: "You’re already on the Season Zero waitlist.",
    failed: "We could not save your place. Please try again.",
    success: "You’re on the Season Zero waitlist.",
    rateLimited: "Too many attempts. Please try again in a few minutes.",
    unavailable: "The waitlist is temporarily unavailable. Please try again.",
  },
  ar: {
    invalid: "راجع البيانات وحاول مرة ثانية.",
    name: "اكتب اسمك الكامل.",
    emailAndInterest: "اكتب إيميل صحيح واختَر شلون تبي تدخل.",
    age: "اكتب عمر بين 12 و100.",
    phone: "اكتب رقم صحيح أو خل الخانة فاضية.",
    position: "اختَر مركز صحيح أو خل الخانة فاضية.",
    duplicate: "إنت مسجل من قبل في قائمة الموسم التأسيسي.",
    failed: "ما قدرنا نحفظ طلبك. حاول مرة ثانية.",
    success: "وصلنا طلبك.",
    rateLimited: "حاولت وايد. جرّب مرة ثانية بعد كم دقيقة.",
    unavailable: "قائمة الانتظار مب متاحة الحين. حاول مرة ثانية.",
  },
} as const;

export type WaitlistApplication = {
  full_name: string;
  email: string;
  age: number;
  phone: string | null;
  interest: WaitlistInterest;
  preferred_position: WaitlistPosition | null;
  source: "FIELD_BH";
};

export type WaitlistResponse = {
  status: number;
  body: {
    joined?: boolean;
    alreadyJoined?: boolean;
    message?: string;
  };
  databaseError?: {
    code: string | null;
    message: string;
  };
};

export type ParsedWaitlistApplication =
  | {
      ok: true;
      application: WaitlistApplication | null;
      response: WaitlistResponse | null;
    }
  | {
      ok: false;
      response: WaitlistResponse;
    };

export type WaitlistInsertResult = {
  error: {
    code?: string | null;
    message?: string | null;
  } | null;
};

export function assertWaitlistDatabaseTarget(
  rawEnvironment: string | undefined,
  rawSupabaseUrl: string | undefined,
) {
  const environment = rawEnvironment?.trim().toLowerCase();
  if (environment !== "staging" && environment !== "production") {
    throw new Error(
      "FIELD_ENVIRONMENT must be explicitly set to staging or production.",
    );
  }

  const expectedProjectRef =
    environment === "staging"
      ? FIELD_STAGING_PROJECT_REF
      : FIELD_PRODUCTION_PROJECT_REF;

  let url: URL;
  try {
    url = new URL(rawSupabaseUrl?.trim() ?? "");
  } catch {
    throw new Error("SUPABASE_URL must be a valid absolute URL.");
  }

  if (
    url.protocol !== "https:" ||
    url.hostname !== `${expectedProjectRef}.supabase.co` ||
    url.port !== "" ||
    url.username !== "" ||
    url.password !== "" ||
    url.pathname !== "/" ||
    url.search !== "" ||
    url.hash !== ""
  ) {
    throw new Error(
      `The ${environment} waitlist must use Field ${capitalize(environment)}.`,
    );
  }

  return {
    environment: environment as FieldEnvironment,
    projectRef: expectedProjectRef,
    supabaseUrl: url.origin,
  };
}

export function assertWaitlistDeploymentTarget(
  rawVercelEnvironment: string | undefined,
  rawFieldEnvironment: string | undefined,
  rawSupabaseUrl: string | undefined,
) {
  const target = assertWaitlistDatabaseTarget(
    rawFieldEnvironment,
    rawSupabaseUrl,
  );
  const vercelEnvironment = rawVercelEnvironment?.trim().toLowerCase();

  if (vercelEnvironment && !isVercelEnvironment(vercelEnvironment)) {
    throw new Error("VERCEL_ENV is not a recognized deployment environment.");
  }

  if (
    vercelEnvironment === "production" &&
    target.environment !== "production"
  ) {
    throw new Error(
      "Vercel Production must use the Field Production waitlist.",
    );
  }

  if (
    vercelEnvironment !== "production" &&
    target.environment === "production"
  ) {
    throw new Error(
      "Field Production waitlist credentials are allowed only in Vercel Production.",
    );
  }

  return {
    ...target,
    vercelEnvironment:
      (vercelEnvironment as VercelEnvironment | undefined) ?? null,
  };
}

export function parseWaitlistApplication(
  payload: unknown,
  locale: WaitlistLocale = "en",
): ParsedWaitlistApplication {
  const messages = waitlistMessages[locale];
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return invalid(messages.invalid);
  }

  const body = payload as Record<string, unknown>;
  const fullName = String(body.fullName ?? "")
    .trim()
    .replace(/\s+/g, " ");
  const email = String(body.email ?? "")
    .trim()
    .toLowerCase();
  const ageInput = String(body.age ?? "").trim();
  const age = Number(ageInput);
  const phone = String(body.phone ?? "").trim();
  const interest = String(body.interest ?? "")
    .trim()
    .toUpperCase();
  const position = String(body.position ?? "")
    .trim()
    .toUpperCase();
  const website = String(body.website ?? "").trim();

  // Silent success for the honeypot keeps automated submissions inexpensive.
  if (website) {
    return {
      ok: true,
      application: null,
      response: {
        status: 200,
        body: { joined: true },
      },
    };
  }

  if (fullName.length < 2 || fullName.length > 100) {
    return invalid(messages.name);
  }

  if (
    email.length > 254 ||
    !EMAIL_PATTERN.test(email) ||
    !isWaitlistInterest(interest)
  ) {
    return invalid(messages.emailAndInterest);
  }

  if (
    !/^\d{1,3}$/.test(ageInput) ||
    !Number.isInteger(age) ||
    age < 12 ||
    age > 100
  ) {
    return invalid(messages.age);
  }

  if (phone && !PHONE_PATTERN.test(phone)) {
    return invalid(messages.phone);
  }

  let preferredPosition: WaitlistPosition | null = null;
  if (position) {
    if (!isWaitlistPosition(position)) {
      return invalid(messages.position);
    }
    preferredPosition = position;
  }

  return {
    ok: true,
    application: {
      full_name: fullName,
      email,
      age,
      phone: phone || null,
      interest,
      preferred_position: preferredPosition,
      source: "FIELD_BH",
    },
    response: null,
  };
}

export async function saveWaitlistApplication(
  application: WaitlistApplication,
  insert: (application: WaitlistApplication) => Promise<WaitlistInsertResult>,
  locale: WaitlistLocale = "en",
): Promise<WaitlistResponse> {
  const messages = waitlistMessages[locale];
  const { error } = await insert(application);

  if (error?.code === "23505") {
    return {
      status: 200,
      body: {
        joined: true,
        alreadyJoined: true,
        message: messages.duplicate,
      },
    };
  }

  if (error) {
    return {
      status: 500,
      body: {
        message: messages.failed,
      },
      databaseError: {
        code: error.code ?? null,
        message: error.message ?? "Unknown waitlist database error.",
      },
    };
  }

  return {
    status: 201,
    body: {
      joined: true,
      message: messages.success,
    },
  };
}

function invalid(message: string): ParsedWaitlistApplication {
  return {
    ok: false,
    response: {
      status: 400,
      body: { message },
    },
  };
}

function isWaitlistInterest(value: string): value is WaitlistInterest {
  return (WAITLIST_INTERESTS as readonly string[]).includes(value);
}

function isWaitlistPosition(value: string): value is WaitlistPosition {
  return (WAITLIST_POSITIONS as readonly string[]).includes(value);
}

function isVercelEnvironment(value: string): value is VercelEnvironment {
  return ["development", "preview", "production"].includes(value);
}

function capitalize(value: FieldEnvironment) {
  return value[0].toUpperCase() + value.slice(1);
}
