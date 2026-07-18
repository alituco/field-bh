import Link from "next/link";

import { SiteFooter } from "@/app/components/SiteFooter";
import { SiteHeader } from "@/app/components/SiteHeader";
import { localizedPath, type Locale } from "@/app/lib/i18n";

const copy = {
  en: {
    eyebrow: "ABOUT FIELD",
    heading: ["FOOTBALL BELONGS", "TO THE PEOPLE", "WHO PLAY."],
    intro: "Football does not belong only to professionals.",
    location: "STARTING IN BAHRAIN",
    mark: ["EVERY GAME", "COUNTS."],
    paragraphs: [
      "It belongs to the people who leave work, lace up under the floodlights, build teams with their friends, and keep coming back because they still want to get better.",
      "They compete. They care. They remember the wins and argue about the losses.",
      "But when the match ends, most of that football disappears.",
    ],
    list: "No record. No ranking. No league. No path forward.",
    statement: "We believe that football deserves more.",
    remainder: [
      "Field is building an open competitive culture where anyone can find a game, find their level, build a history, represent something, and earn the chance to be seen.",
      "A place for solo players. A place for clans. A place for beginners finding their level and serious players trying to rise.",
      "Starting in Bahrain. Built city by city. Built with the players, captains, referees, and venues who make the game happen.",
    ],
    closing: "The football you play matters. Every game counts.",
    cta: "Apply for Season Zero",
  },
  ar: {
    eyebrow: "عن فيلد",
    heading: ["الكورة للناس", "اللي تلعبها."],
    intro: "الكورة مب بس للمحترفين.",
    location: "البداية من البحرين",
    mark: ["كل مباراة", "تحسب."],
    paragraphs: [
      "هي للناس اللي تخلص دوامها، تلبس البوت، وتنزل تحت الكشافات. للناس اللي تجمع ربعها، تسوي فريق، وترجع أسبوع ورا أسبوع لأنها للحين تبي تتطور.",
      "يتنافسون. يهمهم الفوز. يتذكرون الانتصارات ويختلفون على الخسارات.",
      "بس يوم تخلص المباراة، أغلب هالكورة تختفي.",
    ],
    list: "لا سجل. لا تصنيف. لا دوري. ولا طريق واضح لقدام.",
    statement: "إحنا نؤمن إن هالكورة تستاهل أكثر.",
    remainder: [
      "فيلد قاعدة تبني ثقافة تنافسية مفتوحة تقدر تدخلها بروحك أو مع فريقك. تلقى مباراة، تعرف مستواك، تبني تاريخك، تمثل فريقك، تبني اسمك، وتحصل فرصتك تنشاف.",
      "مكان للاعب اللي يدخل بروحه. مكان للفرق. مكان للمبتدئ اللي يبي يعرف مستواه، وللاعب الجاد اللي يبي يصعد.",
      "البداية من البحرين. وبعدها مدينة ورا مدينة. نبنيها ويا اللاعبين، الكباتن، الحكام، والملاعب اللي يخلون اللعبة تستمر.",
    ],
    closing: "الكورة اللي تلعبها تهم. كل مباراة تحسب.",
    cta: "قدّم على الموسم التأسيسي",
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

export function AboutPageContent({ locale }: { locale: Locale }) {
  const content = copy[locale];
  const currentPath = localizedPath(locale, "/about");

  return (
    <>
      <SiteHeader currentPath={currentPath} locale={locale} />
      <main className="subpage about-page">
        <section className="subpage-hero about-hero">
          <div className="shell about-hero-grid">
            <div>
              <div className="eyebrow light">
                <span />
                {content.eyebrow}
              </div>
              <h1>
                <Lines value={content.heading} />
              </h1>
            </div>
            <p>{content.intro}</p>
          </div>
        </section>

        <section className="section about-manifesto">
          <div className="shell about-manifesto-grid">
            <aside>
              <div className="about-photo" aria-hidden="true">
                <span>{content.location}</span>
              </div>
              <strong>
                <Lines value={content.mark} />
              </strong>
            </aside>
            <article>
              {content.paragraphs.map((paragraph, index) => (
                <p
                  className={index === 0 ? "manifesto-lead" : undefined}
                  key={paragraph}
                >
                  {paragraph}
                </p>
              ))}
              <p className="manifesto-list">{content.list}</p>
              <p className="manifesto-statement">{content.statement}</p>
              {content.remainder.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p className="manifesto-closing">{content.closing}</p>
              <Link
                className="button button-green"
                href={localizedPath(locale, "/waitlist")}
              >
                {content.cta} <span>{locale === "ar" ? "←" : "→"}</span>
              </Link>
            </article>
          </div>
        </section>
      </main>
      <SiteFooter currentPath={currentPath} locale={locale} />
    </>
  );
}
