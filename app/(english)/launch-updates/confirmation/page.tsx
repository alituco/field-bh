import Link from "next/link";
import type { Metadata } from "next";
import "@/app/fieldrush-privacy.css";

export const metadata: Metadata = {
  title: "Email Waitlist | Fieldrush",
  robots: { index: false, follow: false },
};

const messages = {
  joined: {
    title: "You’re on the Fieldrush waitlist.",
    body: "Thanks for joining. Beta games kick off every Sunday at 4 PM. The app launches November 14; the first public game is November 22 at 4 PM.",
  },
  invalid: {
    title: "Check your email address.",
    body: "Your email wasn’t saved. Go back and enter a valid email address to try again.",
  },
  "rate-limited": {
    title: "Give it a few minutes.",
    body: "There have been too many signup attempts. Please wait a few minutes before trying again.",
  },
  unavailable: {
    title: "We couldn’t save your email.",
    body: "Please try again later. If you need help, contact hello@fieldrush.gg.",
  },
} as const;

export default async function LaunchUpdatesConfirmation({
  searchParams,
}: {
  searchParams: Promise<{ status?: string | string[] }>;
}) {
  const { status } = await searchParams;
  const message = typeof status === "string" && Object.hasOwn(messages, status)
    ? messages[status as keyof typeof messages]
    : messages.unavailable;

  return <div className="fieldrush-privacy-page">
    <header className="fieldrush-privacy-header">
      <div className="fieldrush-privacy-shell">
        <Link className="fieldrush-privacy-brand" href="/">Fieldrush</Link>
        <nav aria-label="Main navigation"><Link href="/launch-updates/privacy">Privacy</Link><a href="mailto:hello@fieldrush.gg">Contact</a></nav>
      </div>
    </header>
    <main className="fieldrush-privacy-shell">
      <div className="fieldrush-privacy-intro">
        <p className="fieldrush-privacy-eyebrow">EMAIL WAITLIST</p>
        <h1>{message.title}</h1>
        <p className="fieldrush-privacy-lead">{message.body}</p>
        <p className="fieldrush-privacy-lead"><Link href="/" style={{ textDecoration: "underline" }}>Back to Fieldrush</Link></p>
      </div>
    </main>
  </div>;
}
