import Link from "next/link";
import { InviteForm } from "@/app/components/InviteForm";
import { SiteFooter } from "@/app/components/SiteFooter";
import { SiteHeader } from "@/app/components/SiteHeader";

export const metadata = {
  title: "Private Invitation",
  description: "Enter a private Field Season Zero invitation code.",
};

export default function InvitePage() {
  return (
    <>
      <SiteHeader tone="ink" />
      <main className="invite-page">
        <section className="invite-panel">
          <div className="invite-emblem">F</div>
          <div className="eyebrow centered-eyebrow">
            <span />
            PRIVATE ACCESS
            <span />
          </div>
          <h1>HAVE AN<br />INVITATION?</h1>
          <p>
            Enter the code exactly as it appears. Private access is available
            only for active Season Zero invitations.
          </p>
          <InviteForm />
          <div className="invite-help">
            <span>No code yet?</span>
            <Link href="/apply">Apply for Season Zero →</Link>
          </div>
        </section>
        <aside className="invite-aside">
          <div className="invite-aside-copy">
            <span>FIELD SEASON ZERO</span>
            <strong>FOUNDING<br />PLAYER ACCESS</strong>
            <p>
              Private onboarding for the players and clans shaping Field before
              public launch.
            </p>
          </div>
          <div className="invite-aside-meta">
            <span>BAHRAIN</span>
            <span>SEP 2026</span>
          </div>
        </aside>
      </main>
      <SiteFooter />
    </>
  );
}
