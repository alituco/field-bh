"use client";

import { FormEvent, useState } from "react";

type LeadFormProps = {
  kind: "player" | "venue";
};

export function LeadForm({ kind }: LeadFormProps) {
  const [submitted, setSubmitted] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const contact = String(data.get("contact") ?? "").trim();
    const detail = String(data.get("detail") ?? "").trim();
    const role = String(data.get("role") ?? "").trim();
    const subject =
      kind === "player"
        ? `Season Zero application — ${name}`
        : `Venue partnership enquiry — ${name}`;
    const body = [
      `Name: ${name}`,
      `Email or phone: ${contact}`,
      role ? `Application type: ${role}` : "",
      "",
      detail,
    ]
      .filter(Boolean)
      .join("\n");

    setSubmitted(true);
    window.location.href = `mailto:${kind === "player" ? "seasonzero" : "venues"}@field.bh?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className="lead-form" onSubmit={onSubmit}>
      <div className="form-row">
        <label>
          <span>Your name</span>
          <input autoComplete="name" name="name" required />
        </label>
        <label>
          <span>Email or phone</span>
          <input autoComplete="email" name="contact" required />
        </label>
      </div>

      {kind === "player" ? (
        <label>
          <span>I want to join as</span>
          <select defaultValue="Solo player" name="role">
            <option>Solo player</option>
            <option>Clan player</option>
            <option>Clan leader</option>
          </select>
        </label>
      ) : (
        <label>
          <span>Venue name and area</span>
          <input
            name="role"
            placeholder="e.g. Saar, Riffa or Muharraq"
            required
          />
        </label>
      )}

      <label>
        <span>
          {kind === "player"
            ? "Tell us about how you play"
            : "Tell us about your pitches and available hours"}
        </span>
        <textarea
          name="detail"
          placeholder={
            kind === "player"
              ? "Your position, age, usual area and who you play with."
              : "Pitch sizes, surface, location and the hours you want to fill."
          }
          required
          rows={5}
        />
      </label>

      <button className="button button-green form-submit" type="submit">
        {kind === "player" ? "Send application" : "Start a venue conversation"}
        <span aria-hidden="true">↗</span>
      </button>
      <p className="form-note">
        {submitted
          ? "Your email app should now be open. Review the message and press send."
          : "Submitting opens your email app so you can review the message before sending."}
      </p>
    </form>
  );
}
