"use client";

import { FormEvent, useState } from "react";

type FormState =
  | { kind: "idle"; message: "" }
  | { kind: "loading"; message: "" }
  | { kind: "success"; message: string }
  | { kind: "error"; message: string };

export function WaitlistForm() {
  const [state, setState] = useState<FormState>({
    kind: "idle",
    message: "",
  });

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    setState({ kind: "loading", message: "" });

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: data.get("fullName"),
          email: data.get("email"),
          age: data.get("age"),
          phone: data.get("phone"),
          interest: data.get("interest"),
          position: data.get("position"),
          website: data.get("website"),
        }),
      });
      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(result.message || "We could not save your place.");
      }

      form.reset();
      setState({
        kind: "success",
        message: result.message || "You’re on the Season Zero waitlist.",
      });
    } catch (error) {
      setState({
        kind: "error",
        message:
          error instanceof Error
            ? error.message
            : "We could not save your place. Please try again.",
      });
    }
  }

  if (state.kind === "success") {
    return (
      <div className="waitlist-success" role="status">
        <span aria-hidden="true">✓</span>
        <strong>{state.message}</strong>
        <p>
          We’ll email you at the address you provided when Season Zero places
          open.
        </p>
      </div>
    );
  }

  return (
    <form className="lead-form waitlist-form" onSubmit={onSubmit}>
      <div className="form-row">
        <label>
          <span>Full name</span>
          <input autoComplete="name" name="fullName" required />
        </label>
        <label>
          <span>Email</span>
          <input autoComplete="email" name="email" required type="email" />
        </label>
      </div>

      <div className="form-row">
        <label>
          <span>Age</span>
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
          <span>Mobile number <small>Optional</small></span>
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
          <span>I want to join as</span>
          <select defaultValue="SOLO_PLAYER" name="interest">
            <option value="SOLO_PLAYER">Solo player</option>
            <option value="CLAN_PLAYER">Clan player</option>
            <option value="CLAN_LEADER">Clan leader</option>
          </select>
        </label>
        <label>
          <span>Position <small>Optional</small></span>
          <select defaultValue="" name="position">
            <option value="">Select a position</option>
            <option value="GOALKEEPER">Goalkeeper</option>
            <option value="DEFENDER">Defender</option>
            <option value="MIDFIELDER">Midfielder</option>
            <option value="ATTACKER">Attacker</option>
          </select>
        </label>
      </div>

      <label className="form-honeypot" aria-hidden="true">
        <span>Website</span>
        <input autoComplete="off" name="website" tabIndex={-1} />
      </label>

      <button
        className="button button-green form-submit"
        disabled={state.kind === "loading"}
        type="submit"
      >
        {state.kind === "loading" ? "Joining…" : "Join the waitlist"}
        <span aria-hidden="true">→</span>
      </button>

      {state.kind === "error" ? (
        <p className="waitlist-error" role="alert">
          {state.message}
        </p>
      ) : (
        <p className="form-note">
          No spam. We’ll only contact you about Field and Season Zero.
        </p>
      )}
    </form>
  );
}
