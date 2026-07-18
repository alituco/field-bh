"use client";

import { FormEvent, useState } from "react";

import type { Locale } from "@/app/lib/i18n";

type LeadFormProps = {
  kind: "player" | "venue";
  locale?: Locale;
};

const formCopy = {
  en: {
    name: "Your name",
    contact: "Email or phone",
    joinAs: "I want to join as",
    solo: "Solo player",
    clanPlayer: "Clan player",
    clanLeader: "Clan leader",
    venue: "Venue name and area",
    venuePlaceholder: "e.g. Saar, Riffa or Muharraq",
    playerDetail: "Tell us about how you play",
    venueDetail: "Tell us about your pitches and available hours",
    playerPlaceholder: "Your position, age, usual area and who you play with.",
    venueDetailPlaceholder:
      "Pitch sizes, surface, location and the hours you want to fill.",
    playerSubmit: "Send application",
    venueSubmit: "Start a venue conversation",
    idleNote:
      "Submitting opens your email app so you can review the message before sending.",
    submittedNote:
      "Your email app should now be open. Review the message and press send.",
    validation: "Complete every field before continuing.",
    playerSubject: "Season Zero application",
    venueSubject: "Venue partnership enquiry",
    emailName: "Name",
    emailContact: "Email or phone",
    emailRole: "Application type",
  },
  ar: {
    name: "اسمك",
    contact: "الإيميل أو رقم الهاتف",
    joinAs: "أبي أدخل كـ",
    solo: "لاعب فردي",
    clanPlayer: "لاعب مع فريق",
    clanLeader: "كابتن فريق",
    venue: "اسم الملعب والمنطقة",
    venuePlaceholder: "مثال: سار، الرفاع، أو المحرق",
    playerDetail: "قول لنا شلون تلعب",
    venueDetail: "قول لنا عن ملاعبك والساعات المتاحة",
    playerPlaceholder: "مركزك، عمرك، منطقتك، ومنو تلعب وياه.",
    venueDetailPlaceholder:
      "حجم الملاعب، الأرضية، الموقع، والساعات اللي تبون تعبّونها.",
    playerSubmit: "قدّم طلبي",
    venueSubmit: "ابدأ محادثة",
    idleNote: "بنفتح تطبيق الإيميل عشان تراجع الرسالة وترسلها.",
    submittedNote: "فتحنا تطبيق الإيميل. راجع الرسالة واضغط إرسال.",
    validation: "كمّل كل البيانات قبل لا تواصل.",
    playerSubject: "طلب الموسم التأسيسي",
    venueSubject: "طلب شراكة ملعب",
    emailName: "الاسم",
    emailContact: "الإيميل أو رقم الهاتف",
    emailRole: "نوع الطلب",
  },
} as const;

export function LeadForm({ kind, locale = "en" }: LeadFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const copy = formCopy[locale];

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const contact = String(data.get("contact") ?? "").trim();
    const detail = String(data.get("detail") ?? "").trim();
    const role = String(data.get("role") ?? "").trim();
    if (!name || !contact || !detail || !role) {
      setError(copy.validation);
      return;
    }

    const subject =
      kind === "player"
        ? `${copy.playerSubject} — ${name}`
        : `${copy.venueSubject} — ${name}`;
    const body = [
      `${copy.emailName}: ${name}`,
      `${copy.emailContact}: ${contact}`,
      role ? `${copy.emailRole}: ${role}` : "",
      "",
      detail,
    ]
      .filter(Boolean)
      .join("\n");

    setError("");
    setSubmitted(true);
    window.location.href = `mailto:hello@field.bh?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className="lead-form" noValidate onSubmit={onSubmit}>
      <div className="form-row">
        <label>
          <span>{copy.name}</span>
          <input autoComplete="name" name="name" required />
        </label>
        <label>
          <span>{copy.contact}</span>
          <input autoComplete="email" name="contact" required />
        </label>
      </div>

      {kind === "player" ? (
        <label>
          <span>{copy.joinAs}</span>
          <select defaultValue={copy.solo} name="role">
            <option>{copy.solo}</option>
            <option>{copy.clanPlayer}</option>
            <option>{copy.clanLeader}</option>
          </select>
        </label>
      ) : (
        <label>
          <span>{copy.venue}</span>
          <input name="role" placeholder={copy.venuePlaceholder} required />
        </label>
      )}

      <label>
        <span>{kind === "player" ? copy.playerDetail : copy.venueDetail}</span>
        <textarea
          name="detail"
          placeholder={
            kind === "player"
              ? copy.playerPlaceholder
              : copy.venueDetailPlaceholder
          }
          required
          rows={5}
        />
      </label>

      <button className="button button-green form-submit" type="submit">
        {kind === "player" ? copy.playerSubmit : copy.venueSubmit}
        <span aria-hidden="true">{locale === "ar" ? "↖" : "↗"}</span>
      </button>
      {error ? (
        <p className="waitlist-error" role="alert">
          {error}
        </p>
      ) : (
        <p className="form-note">
          {submitted ? copy.submittedNote : copy.idleNote}
        </p>
      )}
    </form>
  );
}
