import Image from "next/image";
import Link from "next/link";
import {
  BookingPreview,
  HeroProductStage,
  MatchPreview,
  RankingPreview,
  RatingPreview,
} from "@/app/components/ProductVisuals";
import { SiteFooter } from "@/app/components/SiteFooter";
import { SiteHeader } from "@/app/components/SiteHeader";

const steps = [
  {
    number: "01",
    title: "JOIN",
    text: "Choose a solo match or enter with your clan. No group chat organization required.",
  },
  {
    number: "02",
    title: "PLAY",
    text: "Show up for an organized match run by a Field Host. Teams, check-in and results are properly managed.",
  },
  {
    number: "03",
    title: "CLIMB",
    text: "Every verified result builds your player history, rating and position in Bahrain’s rankings.",
  },
];

const differentiators = [
  {
    label: "VERIFIED",
    icon: "✓",
    text: "Field Hosts manage check-in, match operations and official results.",
    className: "verified",
  },
  {
    label: "RANKED",
    icon: "↗",
    text: "Your performances contribute to a persistent player rating and competitive history.",
    className: "ranked",
  },
  {
    label: "RECORDED",
    icon: "▶",
    text: "Watch your matches back and keep the moments that deserve to be remembered.",
    className: "recorded",
  },
];

const faqs = [
  {
    question: "When does Season Zero begin?",
    answer:
      "The closed pilot is planned for September 2026. Selected players will receive the exact match schedule before they confirm.",
  },
  {
    question: "Can I join without a team?",
    answer:
      "Yes. Solo is built for individual players. Choose your position, reserve a place and Field will balance the teams when the match fills.",
  },
  {
    question: "What is a clan?",
    answer:
      "A clan is your organized squad. Clan leaders manage their roster and enter ranked fixtures against other clans.",
  },
  {
    question: "How will player ratings work?",
    answer:
      "Verified solo and clan results contribute to a persistent player rating. Season Zero rankings are provisional while we calibrate the system with real match data.",
  },
  {
    question: "Will matches be recorded?",
    answer:
      "Selected Season Zero games will be recorded. Players can watch completed matches, jump to key moments and keep eligible clips.",
  },
  {
    question: "How are players selected?",
    answer:
      "We are selecting a balanced founding group across positions, ages, availability and playing backgrounds—not only the highest-level players.",
  },
  {
    question: "Will participation be free?",
    answer:
      "Final schedule, venue and pilot pricing will be shared with selected participants before they confirm. Applying does not commit you to payment.",
  },
  {
    question: "What happens after I apply?",
    answer:
      "The founding team will review applications in batches. Selected players and clan leaders will receive private onboarding instructions before Season Zero.",
  },
];

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero">
          <div className="hero-photo" aria-hidden="true">
            <Image
              alt=""
              fill
              priority
              sizes="100vw"
              src="/hero-match.webp"
            />
          </div>
          <div className="hero-overlay" />
          <div className="shell hero-grid">
            <div className="hero-copy">
              <div className="eyebrow light">
                <span />
                BAHRAIN · PRIVATE PILOT 2026
              </div>
              <h1>EVERY GAME<br />COUNTS.</h1>
              <p className="hero-lead">
                Organized, ranked and recorded football in Bahrain.
              </p>
              <p className="hero-support">
                Join a game solo or compete with your clan. Build your player
                rating. Climb the rankings. Relive every match.
              </p>
              <div className="hero-actions">
                <Link className="button button-green" href="/apply">
                  Apply for Season Zero <span>→</span>
                </Link>
                <Link className="button button-glass" href="/venues">
                  Partner with Field <span>↗</span>
                </Link>
              </div>
              <div className="pilot-note">
                <i aria-hidden="true" />
                <div>
                  <strong>Closed pilot launching September 2026</strong>
                  <span>Limited founding-player places</span>
                </div>
              </div>
            </div>
            <HeroProductStage />
          </div>
        </section>

        <section className="pathway-strip">
          <div className="shell pathway-grid">
            <div className="pathway-intro">
              <span>START HERE</span>
              <strong>What brings you to Field?</strong>
            </div>
            <Link className="pathway-card player-path" href="/apply">
              <span className="path-icon">01</span>
              <div>
                <small>FOR PLAYERS</small>
                <strong>I want to play</strong>
                <p>Join solo or bring your clan.</p>
              </div>
              <b>→</b>
            </Link>
            <Link className="pathway-card venue-path" href="/venues">
              <span className="path-icon">02</span>
              <div>
                <small>FOR PARTNERS</small>
                <strong>I operate a venue</strong>
                <p>Bring organized demand to your pitch.</p>
              </div>
              <b>→</b>
            </Link>
          </div>
        </section>

        <section className="section how-section" id="how-it-works">
          <div className="shell">
            <div className="section-heading split">
              <div>
                <div className="eyebrow">
                  <span />
                  HOW FIELD WORKS
                </div>
                <h2>FROM “WHO&apos;S PLAYING?”<br />TO A GAME THAT COUNTS.</h2>
              </div>
              <p>
                Field handles the structure around the football so players can
                focus on playing.
              </p>
            </div>
            <div className="steps-grid">
              {steps.map((step) => (
                <article className="step-card" key={step.number}>
                  <div className="step-top">
                    <span>{step.number}</span>
                    <i aria-hidden="true">↗</i>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section modes-section" id="solo-clans">
          <div className="shell">
            <div className="section-heading centered">
              <div className="eyebrow centered-eyebrow">
                <span />
                TWO WAYS TO PLAY
                <span />
              </div>
              <h2>PLAY YOUR WAY.<br />STILL MAKE IT COUNT.</h2>
            </div>
            <div className="modes-grid">
              <article className="mode-card solo-mode">
                <div className="mode-copy">
                  <span className="mode-number">01 · SOLO</span>
                  <h3>NO TEAM<br />NEEDED.</h3>
                  <p>
                    Choose your position, reserve your place and join a balanced
                    match with other players.
                  </p>
                  <Link href="/apply">Apply as a solo player →</Link>
                </div>
                <div className="mode-visual solo-visual">
                  <BookingPreview />
                </div>
              </article>
              <article className="mode-card clan-mode">
                <div className="mode-copy">
                  <span className="mode-number">02 · CLAN</span>
                  <h3>BUILD YOUR<br />SQUAD.</h3>
                  <p>
                    Create a clan, challenge other teams and compete through
                    ranked seasons.
                  </p>
                  <Link href="/apply">Apply with your clan →</Link>
                </div>
                <div className="mode-visual clan-visual">
                  <div className="clan-app-card">
                    <div className="clan-crest">⚡</div>
                    <small>YOUR CLAN</small>
                    <strong>MINT MAVERICKS</strong>
                    <span>1,506 SR · Bahrain #4</span>
                    <div className="clan-fixture">
                      <small>NEXT RANKED FIXTURE</small>
                      <b>MMAV <span>VS</span> RIFR</b>
                      <p>Friday · 7:00 PM</p>
                    </div>
                    <div className="clan-members">
                      <i>DA</i><i>FA</i><i>SA</i><i>+5</i>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="section difference-section">
          <div className="shell">
            <div className="section-heading split difference-heading">
              <div>
                <div className="eyebrow light">
                  <span />
                  WHY FIELD
                </div>
                <h2>MORE THAN<br />A BOOKING.</h2>
              </div>
              <p>
                The result is verified. Your progress stays with you. The best
                moments do too.
              </p>
            </div>
            <div className="difference-grid">
              {differentiators.map((item) => (
                <article
                  className={`difference-card ${item.className}`}
                  key={item.label}
                >
                  <span className="difference-icon">{item.icon}</span>
                  <div>
                    <h3>{item.label}</h3>
                    <p>{item.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section product-section">
          <div className="shell">
            <div className="product-heading">
              <div>
                <div className="eyebrow">
                  <span />
                  FIELD PRODUCT PREVIEW
                </div>
                <h2>YOUR FOOTBALL.<br />ALL IN ONE PLACE.</h2>
              </div>
              <div className="development-label">
                <i />
                <span>
                  <strong>PRIVATE DEVELOPMENT</strong>
                  Screens may change before launch
                </span>
              </div>
            </div>
            <div className="product-grid">
              <article className="product-item rating-item">
                <div className="product-visual">
                  <RatingPreview />
                </div>
                <span>01</span>
                <h3>Know where you stand.</h3>
              </article>
              <article className="product-item booking-item">
                <div className="product-visual">
                  <BookingPreview />
                </div>
                <span>02</span>
                <h3>Book your next match.</h3>
              </article>
              <article className="product-item ranking-item">
                <div className="product-visual">
                  <RankingPreview />
                </div>
                <span>03</span>
                <h3>Compete across Bahrain.</h3>
              </article>
              <article className="product-item match-item">
                <div className="product-visual">
                  <MatchPreview />
                </div>
                <span>04</span>
                <h3>Keep your best moments.</h3>
              </article>
            </div>
          </div>
        </section>

        <section className="season-section" id="season-zero">
          <div className="season-noise" />
          <div className="shell season-grid">
            <div className="season-copy">
              <div className="eyebrow acid">
                <span />
                CLOSED PILOT · SEPTEMBER 2026
              </div>
              <h2>FIELD<br />SEASON ZERO</h2>
              <p className="season-lead">
                Help shape ranked football in Bahrain.
              </p>
              <p>
                Season Zero is a limited private pilot for founding players and
                clans. Participants will test the complete Field experience
                before the wider public rollout.
              </p>
              <Link className="button button-acid" href="/apply">
                Apply for Season Zero <span>→</span>
              </Link>
            </div>
            <div className="season-details">
              <div className="season-year">S0</div>
              <ul>
                <li><span>SEP 2026</span>Private pilot launch</li>
                <li><span>LIMITED</span>Player and clan places</li>
                <li><span>6V6</span>Organized small-sided matches</li>
                <li><span>PROVISIONAL</span>Player rankings</li>
                <li><span>RECORDED</span>Selected pilot games</li>
                <li><span>DIRECT</span>Access to the founding team</li>
              </ul>
              <p>
                Final schedule, venue and pilot pricing will be shared with
                selected participants before they confirm.
              </p>
            </div>
          </div>
        </section>

        <section className="section venues-section" id="venues">
          <div className="shell venue-card">
            <div className="venue-lines" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
            <div className="venue-copy">
              <div className="eyebrow light">
                <span />
                FOR VENUE OPERATORS
              </div>
              <h2>OWN OR OPERATE<br />A FOOTBALL VENUE?</h2>
              <p>
                Turn selected pitch hours into organized, recurring football
                demand.
              </p>
              <p className="venue-split">
                <strong>Field brings the players and manages the matchday.</strong>
                <span>You provide the pitch.</span>
              </p>
              <Link className="button button-white" href="/venues">
                Explore Venue Partnerships <span>↗</span>
              </Link>
            </div>
            <div className="venue-stat-stack">
              <div>
                <strong>RECURRING</strong>
                <span>Weekly matchday demand</span>
              </div>
              <div>
                <strong>MANAGED</strong>
                <span>Players, hosts and results</span>
              </div>
              <div>
                <strong>LOCAL</strong>
                <span>Bahrain operations team</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section founder-section">
          <div className="shell founder-grid">
            <div className="founder-story">
              <div className="eyebrow">
                <span />
                THE FOUNDING TEAM
              </div>
              <h2>BUILT BETWEEN<br />BAHRAIN AND ARIZONA.</h2>
              <p>
                Field was founded by Bahraini football players who believe
                amateur matches deserve better organization, real competition
                and a history players can keep.
              </p>
              <div className="local-ops-note">
                <i>BH</i>
                <span>
                  <strong>Operated locally in Bahrain</strong>
                  Field Hosts and the Bahrain operations team will be physically
                  present throughout Season Zero.
                </span>
              </div>
            </div>
            <div className="founder-cards">
              <article>
                <div className="founder-portrait founder-ali">
                  <span>AA</span>
                  <small>ARIZONA ↔ BAHRAIN</small>
                </div>
                <div>
                  <strong>Ali Altaraif</strong>
                  <span>Co-founder · Product & player experience</span>
                </div>
              </article>
              <article>
                <div className="founder-portrait founder-bahrain">
                  <span>BH</span>
                  <small>BAHRAIN OPERATIONS</small>
                </div>
                <div>
                  <strong>Bahrain Operations Lead</strong>
                  <span>Co-founder · Local matchday operations</span>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="section faq-section">
          <div className="shell faq-grid">
            <div className="faq-heading">
              <div className="eyebrow">
                <span />
                BEFORE YOU APPLY
              </div>
              <h2>THE IMPORTANT<br />QUESTIONS.</h2>
              <p>
                Still unsure? Email{" "}
                <a href="mailto:hello@field.bh">hello@field.bh</a>.
              </p>
            </div>
            <div className="faq-list">
              {faqs.map((faq, index) => (
                <details key={faq.question}>
                  <summary>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <strong>{faq.question}</strong>
                    <i aria-hidden="true">+</i>
                  </summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="final-cta">
          <div className="shell final-cta-inner">
            <div>
              <span>SEASON ZERO · SEPTEMBER 2026</span>
              <h2>BE THERE FROM<br />THE FIRST WHISTLE.</h2>
            </div>
            <div>
              <p>
                Founding players will help define what organized, ranked
                football feels like in Bahrain.
              </p>
              <Link className="button button-acid" href="/apply">
                Apply for Season Zero <span>→</span>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
