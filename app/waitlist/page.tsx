import { WaitlistForm } from "@/app/components/WaitlistForm";
import { SiteFooter } from "@/app/components/SiteFooter";
import { SiteHeader } from "@/app/components/SiteHeader";

export const metadata = {
  title: "Join the Season Zero Waitlist",
  description:
    "Join the waitlist for Field Season Zero, organized, ranked and recorded football in Bahrain.",
};

export default function WaitlistPage() {
  return (
    <>
      <SiteHeader />
      <main className="subpage">
        <section className="subpage-hero player-application-hero waitlist-hero">
          <div className="shell subpage-hero-grid">
            <div>
              <div className="eyebrow light">
                <span />
                FIELD SEASON ZERO
              </div>
              <h1>BE FIRST<br />ON THE PITCH.</h1>
              <p>
                Join the waitlist for organized, ranked and recorded football
                in Bahrain.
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
              <span className="subpage-step">SEASON ZERO WAITLIST</span>
              <h2>NO TEAM<br />REQUIRED.</h2>
              <p>
                Join solo, with your clan or as a clan leader. We’ll contact
                selected players with the schedule and next steps.
              </p>
              <ul>
                <li>Players aged 16+</li>
                <li>Solo and clan places</li>
                <li>Organized matches in Bahrain</li>
                <li>Provisional Season Zero rankings</li>
              </ul>
              <div className="application-notice">
                Joining the waitlist does not commit you to payment. Final
                schedule, venue and pilot pricing will be shared before you
                confirm.
              </div>
            </div>
            <div className="form-card">
              <div className="form-card-head">
                <span>JOIN THE WAITLIST</span>
                <strong>Save your place in under a minute.</strong>
              </div>
              <WaitlistForm />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
