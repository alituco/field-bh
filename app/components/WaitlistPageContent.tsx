import { SiteFooter } from "@/app/components/SiteFooter";
import { SiteHeader } from "@/app/components/SiteHeader";
import { WaitlistForm } from "@/app/components/WaitlistForm";

const content = {
  eyebrow: "FIELD SEASON ZERO",
  heading: ["BE FIRST", "ON THE PITCH."],
  hero: "Join the waitlist for organized, ranked and recorded football in Bahrain.",
  facts: ["SEP 2026", "LIMITED PLACES", "SOLO + CLANS", "6V6 MATCHES"],
  step: "SEASON ZERO WAITLIST",
  sectionHeading: ["NO TEAM", "REQUIRED."],
  intro:
    "Join solo, with your clan or as a clan leader. We’ll contact selected players with the schedule and next steps.",
  eligibility: [
    "Players aged 16+",
    "Solo and clan places",
    "Organized matches in Bahrain",
    "Provisional Season Zero rankings",
  ],
  notice:
    "Joining the waitlist does not commit you to payment. Final schedule, venue and pilot pricing will be shared before you confirm.",
  formEyebrow: "JOIN THE WAITLIST",
  formHeading: "Save your place in under a minute.",
} as const;

function Lines({ value }: { value: readonly string[] }) {
  return value.map((line, index) => (
    <span key={line}>
      {index > 0 ? <br /> : null}
      {line}
    </span>
  ));
}

export function WaitlistPageContent() {

  return (
    <>
      <SiteHeader />
      <main className="subpage">
        <section className="subpage-hero player-application-hero waitlist-hero">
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
            <div className="application-facts">
              {content.facts.map((fact) => (
                <span key={fact}>{fact}</span>
              ))}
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
              <p>{content.intro}</p>
              <ul>
                {content.eligibility.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="application-notice">{content.notice}</div>
            </div>
            <div className="form-card">
              <div className="form-card-head">
                <span>{content.formEyebrow}</span>
                <strong>{content.formHeading}</strong>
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
