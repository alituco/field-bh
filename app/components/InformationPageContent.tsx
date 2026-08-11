import { SiteFooter } from "@/app/components/SiteFooter";
import { SiteHeader } from "@/app/components/SiteHeader";
import { informationPageCopy } from "@/app/lib/information-content";
import type { InformationPageKey } from "@/app/lib/information-types";
import { localizedPath, type Locale } from "@/app/lib/i18n";

const labels = {
  en: {
    contents: "On this page",
    contact: "Email Field",
  },
  ar: {
    contents: "في هالصفحة",
    contact: "راسل فيلد",
  },
} as const;

export function InformationPageContent({
  locale,
  page,
}: {
  locale: Locale;
  page: InformationPageKey;
}) {
  const content = informationPageCopy[locale][page];
  const ui = labels[locale];
  const currentPath = localizedPath(locale, `/${page}`);

  return (
    <>
      <SiteHeader currentPath={currentPath} locale={locale} />
      <main className="information-page">
        <section className="information-hero">
          <div className="shell information-hero-inner">
            <div className="eyebrow light">
              <span />
              {content.eyebrow}
            </div>
            <h1>{content.title}</h1>
            <p>{content.description}</p>
            <span className="information-updated">
              {content.updatedLabel} · {content.updatedValue}
            </span>
          </div>
        </section>

        <section className="information-body-section">
          <div className="shell information-layout">
            <aside className="information-index">
              <strong>{ui.contents}</strong>
              <nav aria-label={ui.contents}>
                {content.sections.map((section) => (
                  <a href={`#${section.id}`} key={section.id}>
                    {section.title}
                  </a>
                ))}
              </nav>
            </aside>

            <article className="information-document">
              {content.notice ? (
                <p className="information-notice">{content.notice}</p>
              ) : null}

              {content.summary ? (
                <div className="information-summary">
                  {content.summary.map((item) => (
                    <div key={item.label}>
                      <span>{item.label}</span>
                      <strong>{item.value}</strong>
                      <p>{item.detail}</p>
                    </div>
                  ))}
                </div>
              ) : null}

              {content.sections.map((section) => (
                <section className="information-section" id={section.id} key={section.id}>
                  <h2>{section.title}</h2>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {section.bullets ? (
                    <ul>
                      {section.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  ) : null}
                </section>
              ))}

              <aside className="information-contact">
                <div>
                  <span>FIELD SUPPORT</span>
                  <h2>{content.contactHeading}</h2>
                  <p>{content.contactBody}</p>
                </div>
                <a className="button button-green" href="mailto:hello@field.bh">
                  {ui.contact} <span>{locale === "ar" ? "←" : "→"}</span>
                </a>
              </aside>
            </article>
          </div>
        </section>
      </main>
      <SiteFooter currentPath={currentPath} locale={locale} />
    </>
  );
}
