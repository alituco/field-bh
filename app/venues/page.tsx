import { LeadForm } from "@/app/components/LeadForm";
import { SiteFooter } from "@/app/components/SiteFooter";
import { SiteHeader } from "@/app/components/SiteHeader";

export const metadata = {
  title: "Venue Partnerships",
  description:
    "Field connects players, venues, competition, and community through football.",
};

export default function VenuesPage() {
  return (
    <>
      <SiteHeader />
      <main className="subpage">
        <section className="subpage-hero venue-application-hero">
          <div className="venue-pitch-lines" aria-hidden="true" />
          <div className="shell subpage-hero-grid">
            <div>
              <div className="eyebrow light">
                <span />
                FIELD FOR VENUES
              </div>
              <h1>PUT SELECTED<br />PITCH HOURS<br />TO WORK.</h1>
              <p>
                We are building the infrastructure that keeps cities
                playing, connecting players, venues, competition, and community
                through football.
              </p>
            </div>
            <div className="venue-equation">
              <div>
                <strong>PLAYERS</strong>
                <span>Field</span>
              </div>
              <b>+</b>
              <div>
                <strong>MATCHDAY</strong>
                <span>Field</span>
              </div>
              <b>+</b>
              <div>
                <strong>PITCH</strong>
                <span>You</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section application-section">
          <div className="shell application-grid">
            <div className="application-copy">
              <span className="subpage-step">A SIMPLE PARTNERSHIP</span>
              <h2>RECURRING DEMAND.<br />PROPERLY MANAGED.</h2>
              <p>
                We are speaking with selected venue operators for the September
                2026 pilot.
              </p>
              <ul>
                <li>Recurring weekly pitch hours</li>
                <li>Managed player bookings and check-in</li>
                <li>Field Hosts running match operations</li>
                <li>Clear scheduling and local support</li>
              </ul>
              <div className="application-notice">
                Pilot scheduling and commercial terms are discussed privately
                with each venue.
              </div>
            </div>
            <div className="form-card">
              <div className="form-card-head">
                <span>VENUE PARTNERSHIP</span>
                <strong>Tell us about your pitches.</strong>
              </div>
              <LeadForm kind="venue" />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
