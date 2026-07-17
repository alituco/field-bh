import Link from "next/link";
import { LeadForm } from "@/app/components/LeadForm";
import { SiteFooter } from "@/app/components/SiteFooter";
import { SiteHeader } from "@/app/components/SiteHeader";

export const metadata = {
  title: "Apply for Season Zero",
  description:
    "Apply to join Field Season Zero, a limited private football pilot in Bahrain launching September 2026.",
};

export default function ApplyPage() {
  return (
    <>
      <SiteHeader />
      <main className="subpage">
        <section className="subpage-hero player-application-hero">
          <div className="shell subpage-hero-grid">
            <div>
              <div className="eyebrow light">
                <span />
                FOUNDING PLAYERS & CLANS
              </div>
              <h1>APPLY FOR<br />SEASON ZERO.</h1>
              <p>
                Join the first group testing organized, ranked and recorded
                football in Bahrain.
              </p>
            </div>
            <div className="application-facts">
              <span>SEP 2026</span>
              <span>LIMITED PLACES</span>
              <span>SOLO + CLANS</span>
              <span>6V6 MATCHES</span>
            </div>
          </div>
        </section>

        <section className="section application-section">
          <div className="shell application-grid">
            <div className="application-copy">
              <span className="subpage-step">01 · TELL US ABOUT YOU</span>
              <h2>YOU DO NOT NEED<br />A TEAM TO APPLY.</h2>
              <p>
                We are looking for a balanced founding group across positions,
                availability and playing backgrounds.
              </p>
              <ul>
                <li>Solo players aged 16+</li>
                <li>Existing clan members</li>
                <li>Clan leaders bringing a squad</li>
                <li>Players available in Bahrain during the pilot</li>
              </ul>
              <div className="application-notice">
                Applying does not guarantee selection or commit you to payment.
                Final schedule, venue and pilot pricing will be shared before
                you confirm.
              </div>
            </div>
            <div className="form-card">
              <div className="form-card-head">
                <span>SEASON ZERO APPLICATION</span>
                <strong>Start with the basics.</strong>
              </div>
              <LeadForm kind="player" />
            </div>
          </div>
        </section>

        <section className="subpage-bottom">
          <div className="shell">
            <span>Already selected?</span>
            <Link href="/invite">Enter your private invitation code →</Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
