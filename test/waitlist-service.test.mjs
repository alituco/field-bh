import assert from "node:assert/strict";
import test from "node:test";

import {
  assertWaitlistDatabaseTarget,
  assertWaitlistDeploymentTarget,
  FIELD_PRODUCTION_PROJECT_REF,
  FIELD_STAGING_PROJECT_REF,
  parseWaitlistApplication,
  saveWaitlistApplication,
} from "../app/api/waitlist/waitlist-service.ts";

const basePayload = {
  fullName: "Ali Altaraif",
  email: "ali@example.com",
  age: "22",
  phone: "+973 3900 0000",
  interest: "SOLO_PLAYER",
  position: "MIDFIELDER",
  website: "",
};

test("waitlist database targets require an explicit matching Field environment", () => {
  assert.deepEqual(
    assertWaitlistDatabaseTarget(
      "staging",
      `https://${FIELD_STAGING_PROJECT_REF}.supabase.co`,
    ),
    {
      environment: "staging",
      projectRef: FIELD_STAGING_PROJECT_REF,
      supabaseUrl: `https://${FIELD_STAGING_PROJECT_REF}.supabase.co`,
    },
  );
  assert.deepEqual(
    assertWaitlistDatabaseTarget(
      "production",
      `https://${FIELD_PRODUCTION_PROJECT_REF}.supabase.co`,
    ),
    {
      environment: "production",
      projectRef: FIELD_PRODUCTION_PROJECT_REF,
      supabaseUrl: `https://${FIELD_PRODUCTION_PROJECT_REF}.supabase.co`,
    },
  );

  assert.throws(
    () =>
      assertWaitlistDatabaseTarget(
        "production",
        `https://${FIELD_STAGING_PROJECT_REF}.supabase.co`,
      ),
    /Field Production/,
  );
  assert.throws(
    () =>
      assertWaitlistDatabaseTarget(
        undefined,
        `https://${FIELD_STAGING_PROJECT_REF}.supabase.co`,
      ),
    /FIELD_ENVIRONMENT/,
  );
  assert.throws(
    () =>
      assertWaitlistDatabaseTarget(
        "staging",
        `https://${FIELD_STAGING_PROJECT_REF}.supabase.co.example.com`,
      ),
    /Field Staging/,
  );
});

test("Vercel production and preview deployments cannot cross waitlist environments", () => {
  assert.deepEqual(
    assertWaitlistDeploymentTarget(
      "production",
      "production",
      `https://${FIELD_PRODUCTION_PROJECT_REF}.supabase.co`,
    ),
    {
      environment: "production",
      projectRef: FIELD_PRODUCTION_PROJECT_REF,
      supabaseUrl: `https://${FIELD_PRODUCTION_PROJECT_REF}.supabase.co`,
      vercelEnvironment: "production",
    },
  );
  assert.deepEqual(
    assertWaitlistDeploymentTarget(
      "preview",
      "staging",
      `https://${FIELD_STAGING_PROJECT_REF}.supabase.co`,
    ),
    {
      environment: "staging",
      projectRef: FIELD_STAGING_PROJECT_REF,
      supabaseUrl: `https://${FIELD_STAGING_PROJECT_REF}.supabase.co`,
      vercelEnvironment: "preview",
    },
  );

  assert.throws(
    () =>
      assertWaitlistDeploymentTarget(
        "production",
        "staging",
        `https://${FIELD_STAGING_PROJECT_REF}.supabase.co`,
      ),
    /Vercel Production/,
  );
  assert.throws(
    () =>
      assertWaitlistDeploymentTarget(
        "preview",
        "production",
        `https://${FIELD_PRODUCTION_PROJECT_REF}.supabase.co`,
      ),
    /only in Vercel Production/,
  );
  assert.throws(
    () =>
      assertWaitlistDeploymentTarget(
        undefined,
        "production",
        `https://${FIELD_PRODUCTION_PROJECT_REF}.supabase.co`,
      ),
    /only in Vercel Production/,
  );
});

test("ages 12 and 100 are accepted while ages outside the bounds are rejected", () => {
  for (const age of ["12", "100"]) {
    const parsed = parseWaitlistApplication({ ...basePayload, age });
    assert.equal(parsed.ok, true);
    assert.equal(parsed.ok ? parsed.application?.age : null, Number(age));
  }

  for (const age of ["11", "101"]) {
    const parsed = parseWaitlistApplication({ ...basePayload, age });
    assert.equal(parsed.ok, false);
    assert.deepEqual(parsed.response, {
      status: 400,
      body: { message: "Enter an age between 12 and 100." },
    });
  }
});

test("preferred position stays optional and normalized applications keep the DB shape", () => {
  const parsed = parseWaitlistApplication({
    ...basePayload,
    fullName: "  Ali   Altaraif  ",
    email: " ALI@EXAMPLE.COM ",
    phone: "",
    position: "",
  });

  assert.equal(parsed.ok, true);
  assert.deepEqual(parsed.ok ? parsed.application : null, {
    full_name: "Ali Altaraif",
    email: "ali@example.com",
    age: 22,
    phone: null,
    interest: "SOLO_PLAYER",
    preferred_position: null,
    source: "FIELD_BH",
  });
});

test("confirmed existing applications preserve the friendly idempotent response", async () => {
  const parsed = parseWaitlistApplication(basePayload);
  assert.equal(parsed.ok, true);
  assert.ok(parsed.ok && parsed.application);

  const result = await saveWaitlistApplication(
    parsed.application,
    async () => ({
      data: { status: "already_joined" },
      error: null,
    }),
  );

  assert.deepEqual(result, {
    status: 200,
    body: {
      joined: true,
      alreadyJoined: true,
      message: "You’re already on the Season Zero waitlist.",
    },
  });
});

test("generic database failures keep details server-side and return a safe response", async () => {
  const parsed = parseWaitlistApplication(basePayload);
  assert.equal(parsed.ok, true);
  assert.ok(parsed.ok && parsed.application);

  const result = await saveWaitlistApplication(
    parsed.application,
    async () => ({
      error: {
        code: "XX000",
        message: "internal database detail",
      },
    }),
  );

  assert.deepEqual(result, {
    status: 500,
    body: {
      message: "We could not save your place. Please try again.",
    },
    databaseError: {
      code: "XX000",
      message: "internal database detail",
    },
  });
  assert.doesNotMatch(JSON.stringify(result.body), /internal database detail/);
});

test("legacy language input cannot change messages or persisted waitlist fields", async () => {
  const invalidAge = parseWaitlistApplication({
    ...basePayload,
    age: "11",
    locale: "ar",
  });
  assert.equal(invalidAge.ok, false);
  assert.deepEqual(invalidAge.response, {
    status: 400,
    body: { message: "Enter an age between 12 and 100." },
  });

  const parsed = parseWaitlistApplication({ ...basePayload, locale: "ar" });
  assert.equal(parsed.ok, true);
  assert.ok(parsed.ok && parsed.application);
  assert.equal(Object.hasOwn(parsed.application, "locale"), false);
  assert.equal(Object.hasOwn(parsed.application, "language"), false);

  const saved = await saveWaitlistApplication(
    parsed.application,
    async () => ({ data: { status: "saved" }, error: null }),
  );
  assert.deepEqual(saved, {
    status: 201,
    body: {
      joined: true,
      message: "You’re on the Season Zero waitlist.",
    },
  });
});


test("a launch-first promotion confirmed by the RPC counts as a saved player application", async () => {
  const parsed = parseWaitlistApplication(basePayload);
  assert.ok(parsed.ok && parsed.application);
  const saved = await saveWaitlistApplication(parsed.application, async () => ({
    data: { status: "saved" }, error: null,
  }));
  assert.equal(saved.status, 201);
  assert.equal(saved.body.joined, true);
  assert.equal(saved.body.alreadyJoined, undefined);
});

test("unexpected RPC payloads and unhandled unique errors never claim application success", async () => {
  const parsed = parseWaitlistApplication(basePayload);
  assert.ok(parsed.ok && parsed.application);
  for (const result of [
    { data: null, error: null }, { data: {}, error: null },
    { data: { status: "unknown" }, error: null },
    { data: { status: "saved" }, error: { code: "23505", message: "private detail" } },
  ]) {
    const saved = await saveWaitlistApplication(parsed.application, async () => result);
    assert.equal(saved.status, 500);
    assert.equal(saved.body.joined, undefined);
    assert.doesNotMatch(JSON.stringify(saved.body), /private detail/);
  }
});
