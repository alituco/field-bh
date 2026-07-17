"use client";

import { FormEvent, useState } from "react";

type State =
  | { kind: "idle"; message: "" }
  | { kind: "loading"; message: string }
  | { kind: "error"; message: string }
  | { kind: "success"; message: string; redirectUrl: string };

export function InviteForm() {
  const [state, setState] = useState<State>({ kind: "idle", message: "" });

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const code = String(data.get("code") ?? "").trim().toUpperCase();

    if (code.length < 6) {
      setState({
        kind: "error",
        message: "Enter the complete invitation code.",
      });
      return;
    }

    setState({ kind: "loading", message: "Checking your invitation…" });
    try {
      const response = await fetch("/api/invite/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });
      const payload = (await response.json()) as {
        error?: string;
        redirectUrl?: string;
      };
      if (!response.ok || !payload.redirectUrl) {
        setState({
          kind: "error",
          message:
            payload.error ??
            "We could not verify that invitation. Check the code and try again.",
        });
        return;
      }
      setState({
        kind: "success",
        message: "Invitation verified.",
        redirectUrl: payload.redirectUrl,
      });
    } catch {
      setState({
        kind: "error",
        message: "We could not check invitations right now. Try again shortly.",
      });
    }
  }

  return (
    <form className="invite-form" onSubmit={onSubmit}>
      <label htmlFor="invite-code">Invitation code</label>
      <div className="invite-input-row">
        <input
          autoCapitalize="characters"
          autoComplete="one-time-code"
          id="invite-code"
          name="code"
          placeholder="FIELD-••••••"
          spellCheck={false}
        />
        <button
          className="button button-green"
          disabled={state.kind === "loading"}
          type="submit"
        >
          {state.kind === "loading" ? "Checking…" : "Continue"}
        </button>
      </div>
      {state.kind !== "idle" ? (
        <div className={`invite-message ${state.kind}`} role="status">
          <span>{state.message}</span>
          {state.kind === "success" ? (
            <a href={state.redirectUrl}>Open private access →</a>
          ) : null}
        </div>
      ) : null}
    </form>
  );
}
