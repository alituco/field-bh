import { LeadForm } from "@/app/components/LeadForm";
import { SiteFooter } from "@/app/components/SiteFooter";
import { SiteHeader } from "@/app/components/SiteHeader";

const content = {
  eyebrow: "FIELD FOR VENUES",
  heading: ["PUT SELECTED", "PITCH HOURS", "TO WORK."],
  hero: "We are building the infrastructure that keeps cities playing, connecting players, venues, competition, and community through football.",
  equation: [
    ["PLAYERS", "Field"],
    ["MATCHDAY", "Field"],
    ["PITCH", "You"],
  ],
  step: "A SIMPLE PARTNERSHIP",
  sectionHeading: ["RECURRING DEMAND.", "PROPERLY MANAGED."],
  sectionIntro:
    "We are speaking with selected venue operators for the September 2026 pilot.",
  benefits: [
    "Recurring weekly pitch hours",
    "Managed player bookings and check-in",
    "Field Hosts running match operations",
    "Clear scheduling and local support",
  ],
  notice:
    "Pilot scheduling and commercial terms are discussed privately with each venue.",
  formEyebrow: "VENUE PARTNERSHIP",
  formHeading: "Tell us about your pitches.",
} as const;

function Lines({ value }: { value: readonly string[] }) {
  return value.map((line, index) => (
    <span key={line}>
      {index > 0 ? <br /> : null}
      {line}
    </span>
  ));
}

export function VenuesPageContent() {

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
                {content.eyebrow}
              </div>
              <h1>
                <Lines value={content.heading} />
              </h1>
              <p>{content.hero}</p>
            </div>
            <div className="venue-equation">
              <div>
                <strong>{content.equation[0][0]}</strong>
                <span>{content.equation[0][1]}</span>
              </div>
              <b aria-hidden="true">+</b>
              <div>
                <strong>{content.equation[1][0]}</strong>
                <span>{content.equation[1][1]}</span>
              </div>
              <b aria-hidden="true">+</b>
              <div>
                <strong>{content.equation[2][0]}</strong>
                <span>{content.equation[2][1]}</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section application-section">
          <div className="shell application-grid">
            <div className="application-copy">
              <span className="subpage-step">{content.step}</span>
              <h2>
                <Lines value={content.sectionHeading} />
              </h2>
              <p>{content.sectionIntro}</p>
              <ul>
                {content.benefits.map((benefit) => (
                  <li key={benefit}>{benefit}</li>
                ))}
              </ul>
              <div className="application-notice">{content.notice}</div>
            </div>
            <div className="form-card">
              <div className="form-card-head">
                <span>{content.formEyebrow}</span>
                <strong>{content.formHeading}</strong>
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
