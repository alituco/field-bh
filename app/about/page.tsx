import Link from "next/link";
import { SiteFooter } from "@/app/components/SiteFooter";
import { SiteHeader } from "@/app/components/SiteHeader";

export const metadata = {
  title: "About Field",
  description:
    "Field is building an open competitive football culture, starting in Bahrain and growing city by city.",
};

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main className="subpage about-page">
        <section className="subpage-hero about-hero">
          <div className="shell about-hero-grid">
            <div>
              <div className="eyebrow light">
                <span />
                ABOUT FIELD
              </div>
              <h1>FOOTBALL BELONGS<br />TO THE PEOPLE<br />WHO PLAY.</h1>
            </div>
            <p>Football does not belong only to professionals.</p>
          </div>
        </section>

        <section className="section about-manifesto">
          <div className="shell about-manifesto-grid">
            <aside>
              <div className="about-photo" aria-hidden="true">
                <span>STARTING IN BAHRAIN</span>
              </div>
              <strong>EVERY GAME<br />COUNTS.</strong>
            </aside>
            <article>
              <p className="manifesto-lead">
                It belongs to the people who leave work, lace up under the
                floodlights, build teams with their friends, and keep coming
                back because they still want to get better.
              </p>
              <p>
                They compete. They care. They remember the wins and argue about
                the losses.
              </p>
              <p>
                But when the match ends, most of that football disappears.
              </p>
              <p className="manifesto-list">
                No record. No ranking. No league. No path forward.
              </p>
              <p className="manifesto-statement">
                We believe that football deserves more.
              </p>
              <p>
                Field is building an open competitive culture where anyone can
                find a game, find their level, build a history, represent
                something, and earn the chance to be seen.
              </p>
              <p>
                A place for solo players. A place for clans. A place for
                beginners finding their level and serious players trying to
                rise.
              </p>
              <p>
                Starting in Bahrain. Built city by city. Built with the players,
                captains, referees, and venues who make the game happen.
              </p>
              <p className="manifesto-closing">
                The football you play matters. Every game counts.
              </p>
              <Link className="button button-green" href="/waitlist">
                Apply for Season Zero <span>→</span>
              </Link>
            </article>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
