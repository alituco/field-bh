import assert from "node:assert/strict";
import test from "node:test";
import { trackWaitlistSignup, WAITLIST_CONVERSION_DESTINATION } from "../app/lib/google-ads.ts";

test("only a saved signup emits a conversion, with no email or other form data", () => {
  const calls = [];
  globalThis.window = { gtag: (...args) => calls.push(args) };
  try {
    for (const result of [undefined, null, {}, { joined: false }, { joined: true }, { saved: true }, { joined: true, saved: false }]) {
      assert.equal(trackWaitlistSignup(result), false);
    }
    assert.equal(calls.length, 0);
    assert.equal(trackWaitlistSignup({ joined: true, saved: true, email: "private@example.com" }), true);
    assert.deepEqual(calls, [["event", "conversion", {
      send_to: WAITLIST_CONVERSION_DESTINATION, value: 1.0, currency: "USD",
    }]]);
  } finally { delete globalThis.window; }
});

test("missing or blocked analytics cannot break signup success", () => {
  const result = { joined: true, saved: true };
  assert.equal(trackWaitlistSignup(result), false);
  try {
    globalThis.window = {};
    assert.equal(trackWaitlistSignup(result), false);
    globalThis.window.gtag = () => { throw new Error("Blocked"); };
    assert.equal(trackWaitlistSignup(result), false);
  } finally { delete globalThis.window; }
});
