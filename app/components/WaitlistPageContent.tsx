import { SiteFooter } from "@/app/components/SiteFooter";
import { SiteHeader } from "@/app/components/SiteHeader";
import { WaitlistForm } from "@/app/components/WaitlistForm";
import { localizedPath, type Locale } from "@/app/lib/i18n";

const copy = {
  en: {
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
  },
  ar: {
    eyebrow: "الموسم التأسيسي لفيلد",
    heading: ["كن من أول", "لاعبين فيلد."],
    hero: "ادخل تجربة خاصة لكرة قدم منظمة، مصنفة، ومسجلة في البحرين — وساعدنا نبنيها من البداية.",
    facts: ["سبتمبر 2026", "أماكن محدودة", "لعب فردي + فرق", "6 ضد 6"],
    step: "الموسم التأسيسي لفيلد",
    sectionHeading: ["قول لنا", "شلون تلعب."],
    intro:
      "الطلب ياخذ أقل من دقيقتين. قول لنا مركزك، منطقتك، والأوقات اللي تناسبك. بنتواصل مع المختارين على واتساب أو الإيميل.",
    eligibility: [
      "الموسم التأسيسي للاعبين من عمر 18 سنة وفوق",
      "أماكن للاعبين الفرديين والفرق",
      "مباريات منظمة في البحرين",
      "تصنيفات أولية للموسم التأسيسي",
    ],
    notice:
      "تقديم الطلب ما يلزمك بأي دفع. بنرسل الجدول، الملعب، والسعر قبل ما تأكد مشاركتك.",
    formEyebrow: "قدّم على الموسم التأسيسي",
    formHeading: "قول لنا شلون تلعب.",
  },
} as const;

function Lines({ value }: { value: readonly string[] }) {
  return value.map((line, index) => (
    <span key={line}>
      {index > 0 ? <br /> : null}
      {line}
    </span>
  ));
}

export function WaitlistPageContent({ locale }: { locale: Locale }) {
  const content = copy[locale];
  const currentPath = localizedPath(locale, "/waitlist");

  return (
    <>
      <SiteHeader currentPath={currentPath} locale={locale} />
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
              <WaitlistForm locale={locale} />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter currentPath={currentPath} locale={locale} />
    </>
  );
}
