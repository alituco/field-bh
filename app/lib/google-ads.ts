export const GOOGLE_ADS_ID = "AW-18552482202";
export const WAITLIST_CONVERSION_DESTINATION = "AW-18552482202/Kit7COL577AdEJrTwY5F";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/** Only the database-confirmed response is eligible, never a click or page view. */
export function trackWaitlistSignup(result: unknown): boolean {
  if (
    typeof window === "undefined" || typeof window.gtag !== "function" ||
    !result || typeof result !== "object" ||
    !("joined" in result) || result.joined !== true ||
    !("saved" in result) || result.saved !== true
  ) return false;

  try {
    window.gtag("event", "conversion", {
      send_to: WAITLIST_CONVERSION_DESTINATION,
      value: 1.0,
      currency: "USD",
    });
    return true;
  } catch {
    // Analytics blockers must never turn a saved signup into a form error.
    return false;
  }
}
