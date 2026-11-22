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
    body: "Thanks for joining. You can now find games and book a spot in the Fieldrush app.",
  },
  invalid: {
    title: "Check your email address.",
    body: "Your email wasn’t saved. You can download Fieldrush to find a game.",
  },
  "rate-limited": {
    title: "Give it a few minutes.",
    body: "There have been too many signup attempts. You can download Fieldrush to find a game.",
  },
  unavailable: {
    title: "We couldn’t save your email.",
    body: "For help with your email, contact hello@fieldrush.gg.",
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
        <p className="fieldrush-privacy-lead"><Link href="/#get" style={{ textDecoration: "underline" }}>Download the app</Link></p>
      </div>
    </main>
  </div>;
}
