"use client";

import { FormEvent, useState } from "react";

import type { Locale } from "@/app/lib/i18n";

type FormState =
  | { kind: "idle"; message: "" }
  | { kind: "loading"; message: "" }
  | { kind: "success"; message: string }
  | { kind: "error"; message: string };

const copy = {
  en: {
    fullName: "Full name",
    email: "Email",
    age: "Age",
    phone: "Mobile number",
    optional: "Optional",
    joinAs: "I want to join as",
    solo: "Solo player",
    clanPlayer: "Clan player",
    clanLeader: "Clan leader",
    position: "Position",
    selectPosition: "Select a position",
    goalkeeper: "Goalkeeper",
    defender: "Defender",
    midfielder: "Midfielder",
    attacker: "Attacker",
    website: "Website",
    loading: "Joining…",
    submit: "Join the waitlist",
    note: "No spam. We’ll only contact you about Field and Season Zero.",
    fallbackError: "We could not save your place. Please try again.",
    success: "You’re on the Season Zero waitlist.",
    successDetail:
      "We’ll email you at the address you provided when Season Zero places open.",
    errors: {
      name: "Enter your full name.",
      email: "Enter a valid email.",
      age: "Enter an age between 12 and 100.",
      phone: "Enter a valid phone number or leave it blank.",
    },
  },
  ar: {
    fullName: "الاسم الكامل",
    email: "الإيميل",
    age: "الفئة العمرية",
    phone: "رقم واتساب",
    optional: "اختياري",
    joinAs: "أبي أدخل كـ",
    solo: "لاعب فردي",
    clanPlayer: "لاعب مع فريق",
    clanLeader: "كابتن فريق",
    position: "المركز المفضل",
    selectPosition: "اختَر مركزك",
    goalkeeper: "حارس",
    defender: "مدافع",
    midfielder: "وسط",
    attacker: "مهاجم",
    website: "الموقع الإلكتروني",
    loading: "جاري إرسال الطلب…",
    submit: "قدّم طلبي",
    note: "تقديم الطلب ما يلزمك بأي دفع.",
    fallbackError: "ما قدرنا نحفظ طلبك. حاول مرة ثانية.",
    success: "وصلنا طلبك.",
    successDetail:
      "يعطيك العافية على تقديمك للموسم التأسيسي لفيلد. إذا اخترناك، بتوصلك دعوة خاصة على واتساب أو الإيميل.",
    errors: {
      name: "اكتب اسمك الكامل.",
      email: "اكتب إيميل صحيح.",
      age: "اكتب عمر بين 12 و100.",
      phone: "اكتب رقم صحيح أو خل الخانة فاضية.",
    },
  },
} as const;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[+()\d\s-]{7,30}$/;

export function WaitlistForm({ locale = "en" }: { locale?: Locale }) {
  const [state, setState] = useState<FormState>({
    kind: "idle",
    message: "",
  });
  const text = copy[locale];

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const fullName = String(data.get("fullName") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const age = String(data.get("age") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();

    const validationError =
      fullName.length < 2 || fullName.length > 100
        ? text.errors.name
        : !emailPattern.test(email)
          ? text.errors.email
          : !/^\d{1,3}$/.test(age) || Number(age) < 12 || Number(age) > 100
            ? text.errors.age
            : phone && !phonePattern.test(phone)
              ? text.errors.phone
              : null;

    if (validationError) {
      setState({ kind: "error", message: validationError });
      return;
    }

    setState({ kind: "loading", message: "" });

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: {
          "Accept-Language": locale,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName,
          email,
          age,
          phone,
          interest: data.get("interest"),
          position: data.get("position"),
          website: data.get("website"),
          locale,
        }),
      });
      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(result.message || text.fallbackError);
      }

      form.reset();
      setState({
        kind: "success",
        message: result.message || text.success,
      });
    } catch (error) {
      setState({
        kind: "error",
        message: error instanceof Error ? error.message : text.fallbackError,
      });
    }
  }

  if (state.kind === "success") {
    return (
      <div className="waitlist-success" role="status">
        <span aria-hidden="true">✓</span>
        <strong>{state.message}</strong>
        <p>{text.successDetail}</p>
      </div>
    );
  }

  return (
    <form className="lead-form waitlist-form" noValidate onSubmit={onSubmit}>
      <div className="form-row">
        <label>
          <span>{text.fullName}</span>
          <input autoComplete="name" name="fullName" required />
        </label>
        <label>
          <span>{text.email}</span>
          <input autoComplete="email" name="email" required type="email" />
        </label>
      </div>

      <div className="form-row">
        <label>
          <span>{text.age}</span>
          <input
            inputMode="numeric"
            max="100"
            min="12"
            name="age"
            required
            type="number"
          />
        </label>
        <label>
          <span>
            {text.phone} <small>{text.optional}</small>
          </span>
          <input
            autoComplete="tel"
            inputMode="tel"
            name="phone"
            placeholder="+973"
          />
        </label>
      </div>

      <div className="form-row">
        <label>
          <span>{text.joinAs}</span>
          <select defaultValue="SOLO_PLAYER" name="interest">
            <option value="SOLO_PLAYER">{text.solo}</option>
            <option value="CLAN_PLAYER">{text.clanPlayer}</option>
            <option value="CLAN_LEADER">{text.clanLeader}</option>
          </select>
        </label>
        <label>
          <span>
            {text.position} <small>{text.optional}</small>
          </span>
          <select defaultValue="" name="position">
            <option value="">{text.selectPosition}</option>
            <option value="GOALKEEPER">{text.goalkeeper}</option>
            <option value="DEFENDER">{text.defender}</option>
            <option value="MIDFIELDER">{text.midfielder}</option>
            <option value="ATTACKER">{text.attacker}</option>
          </select>
        </label>
      </div>

      <label className="form-honeypot" aria-hidden="true">
        <span>{text.website}</span>
        <input autoComplete="off" name="website" tabIndex={-1} />
      </label>

      <button
        className="button button-green form-submit"
        disabled={state.kind === "loading"}
        type="submit"
      >
        {state.kind === "loading" ? text.loading : text.submit}
        <span aria-hidden="true">{locale === "ar" ? "←" : "→"}</span>
      </button>

      {state.kind === "error" ? (
        <p className="waitlist-error" role="alert">
          {state.message}
        </p>
      ) : (
        <p className="form-note">{text.note}</p>
      )}
    </form>
  );
}
