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
import { localizedPath, type Locale } from "@/app/lib/i18n";

const homeCopy = {
  en: {
    hero: {
      eyebrow: "FIELD SEASON ZERO · BAHRAIN",
      heading: ["EVERY GAME", "COUNTS."],
      lead: "The football you play deserves more than a group chat and a final score.",
      support:
        "Field is building an open football ladder; organized matches, trusted rankings, recorded games, and a real reason to keep improving.",
      origin: "Starting in Bahrain.",
      apply: "Apply for Season Zero",
      partner: "Partner with Field",
    },
    ladderLabel: "The Field ladder",
    ladder: [
      "Join solo.",
      "Build a clan.",
      "Earn your rating.",
      "Climb the rankings.",
    ],
    how: {
      eyebrow: "HOW FIELD WORKS",
      heading: ["FROM “WHO'S PLAYING?”", "TO A GAME THAT COUNTS."],
      intro:
        "Field handles the structure around the football so players can focus on playing.",
      steps: [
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
      ],
    },
    mission: {
      eyebrow: "WHY FIELD EXISTS",
      heading: ["FOOTBALL IS", "ALREADY HERE."],
      location: "UNDER THE LIGHTS · BAHRAIN",
      lead: "Every week, players show up under the lights. They compete, argue over goals, build teams with their friends, and come back because they still want to improve.",
      disappear: "But too much of that football disappears at full-time.",
      list: "No history. No ranking. No ladder. No real place to belong.",
      pivot: "Field is here to change that.",
      body: "We are building a competitive football culture anyone can enter, where matches are organized, results are trusted, progress is visible, rivalries grow, and talent has a chance to be seen.",
      closing:
        "Starting in Bahrain. Then city by city. Built with the people who play.",
    },
    modes: {
      eyebrow: "TWO WAYS TO PLAY",
      heading: ["PLAY YOUR WAY.", "STILL MAKE IT COUNT."],
      solo: {
        number: "01 · SOLO",
        heading: ["NO TEAM", "NEEDED."],
        body: "Choose your position, reserve your place and join a balanced match with other players.",
        cta: "Join as a solo player",
      },
      clan: {
        number: "02 · CLAN",
        heading: ["BUILD YOUR", "SQUAD."],
        body: "Create a clan, challenge other teams and compete through ranked seasons.",
        cta: "Join with your clan",
        yourClan: "YOUR CLAN",
        nextFixture: "NEXT RANKED FIXTURE",
        fixtureTime: "Friday · 7:00 PM",
        bahrainRank: "1,506 SR · Bahrain #4",
      },
    },
    difference: {
      eyebrow: "WHY FIELD",
      heading: ["MORE THAN", "A BOOKING."],
      intro:
        "The result is verified. Your progress stays with you. The best moments do too.",
      items: [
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
      ],
    },
    product: {
      eyebrow: "FIELD PRODUCT PREVIEW",
      heading: ["YOUR FOOTBALL.", "ALL IN ONE PLACE."],
      developmentTitle: "PRIVATE DEVELOPMENT",
      developmentBody: "Screens may change before launch",
      captions: [
        "Know where you stand.",
        "Book your next match.",
        "Compete across Bahrain.",
        "Keep your best moments.",
      ],
    },
    season: {
      eyebrow: "CLOSED PILOT · SEPTEMBER 2026",
      heading: ["FIELD", "SEASON ZERO"],
      lead: "Help shape ranked football in Bahrain.",
      body: "Season Zero is a limited private pilot for founding players and clans. Participants will test the complete Field experience before the wider public rollout.",
      cta: "Apply for Season Zero",
      details: [
        ["SEP 2026", "Private pilot launch"],
        ["LIMITED", "Player and clan places"],
        ["6V6", "Organized small-sided matches"],
        ["PROVISIONAL", "Player rankings"],
        ["RECORDED", "Selected pilot games"],
        ["DIRECT", "Updates from the Field team"],
      ],
      note: "Final schedule, venue and pilot pricing will be shared with selected participants before they confirm.",
    },
    venue: {
      eyebrow: "FOR VENUE OPERATORS",
      heading: ["OWN OR OPERATE", "A FOOTBALL VENUE?"],
      body: "We are building the infrastructure that keeps cities playing, connecting players, venues, competition, and community through football.",
      cta: "Explore Venue Partnerships",
      stats: [
        ["RECURRING", "Weekly matchday demand"],
        ["MANAGED", "Players, hosts and results"],
        ["LOCAL", "Bahrain operations team"],
      ],
    },
    faq: {
      eyebrow: "BEFORE YOU JOIN",
      heading: ["THE IMPORTANT", "QUESTIONS."],
      contactPrefix: "Still unsure? Email",
      items: [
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
            "We are selecting a balanced founding group across positions, ages, availability and playing backgrounds,not only the highest-level players.",
        },
        {
          question: "Will participation be free?",
          answer:
            "Final schedule, venue and pilot pricing will be shared with selected participants before they confirm. Applying does not commit you to payment.",
        },
        {
          question: "What happens after I join the waitlist?",
          answer:
            "We will review the waitlist in batches. Selected players and clan leaders will receive onboarding details by email before Season Zero.",
        },
      ],
    },
    vision: {
      eyebrow: "THE LONG-TERM VISION",
      heading: ["THE OPEN", "FOOTBALL LADDER."],
      body: "An open football ladder in every city, where every player has a place to compete, a history of their journey, and a chance to be discovered.",
      support:
        "Field exists to make the football people play every week matter, by building an open competitive culture where anyone can enter, improve, belong, and be seen.",
      cta: "Apply for Season Zero",
    },
  },
  ar: {
    hero: {
      eyebrow: "الموسم التأسيسي · البحرين",
      heading: ["كل مباراة", "تحسب."],
      lead: "الكورة اللي تلعبها تستاهل أكثر من قروب واتساب ونتيجة تنتهي مع الصفارة.",
      support:
        "في فيلد، قاعدين نبني سلم كروي مفتوح — من أول مباراة لين أعلى ترتيب. مباريات منظمة، تصنيف تثق فيه، مباريات مسجلة، وسبب حقيقي يخليك ترجع كل أسبوع وتبي تتطور.",
      origin: "البداية من البحرين.",
      apply: "قدّم على الموسم التأسيسي",
      partner: "تعاون مع فيلد",
    },
    ladderLabel: "سلم فيلد الكروي",
    ladder: ["سجّل بروحك.", "كوّن فريقك.", "اكسب تصنيفك.", "اصعد في الترتيب."],
    how: {
      eyebrow: "شلون تشتغل فيلد",
      heading: ["من «منو بيلعب؟»", "إلى مباراة تحسب."],
      intro: "فيلد تمسك كل شي حول المباراة، وإنت عليك تنزل وتلعب.",
      steps: [
        {
          number: "01",
          title: "سجّل",
          text: "ادخل مباراة بروحك أو مع فريقك. لا تحتاج تجمع الكل في قروب وتلاحق الناس واحد واحد.",
        },
        {
          number: "02",
          title: "العب",
          text: "تعال في الوقت، وخل الباقي علينا. فيلد ترتب الحضور، الفرق، الحكم، والنتيجة.",
        },
        {
          number: "03",
          title: "اصعد",
          text: "كل نتيجة موثقة تنضاف إلى سجلك، وتصنيفك، ومكانك في ترتيب البحرين.",
        },
      ],
    },
    mission: {
      eyebrow: "ليش فيلد؟",
      heading: ["الكورة موجودة", "من زمان."],
      location: "تحت الكشافات · البحرين",
      lead: "كل أسبوع، ناس تخلص دوامها، تلبس البوت، وتنزل تحت الكشافات. يلعبون بجد، يتحمسون، يختلفون على قول، ويجمعون ربعهم لأنهم للحين يبون يتطورون.",
      disappear: "بس وايد من هالكورة يختفي مع صافرة النهاية.",
      list: "لا سجل. لا تصنيف. لا سلم. ولا مكان تحس إنك جزء منه.",
      pivot: "وهني يجي دور فيلد.",
      body: "قاعدين نبني ثقافة كروية تنافسية يقدر أي أحد يدخلها — مباريات منظمة، نتائج تثق فيها، تطور تشوفه، منافسات تكبر أسبوع ورا أسبوع، ومواهب تحصل فرصتها تنشاف.",
      closing:
        "البداية من البحرين. وبعدها مدينة ورا مدينة. نبنيها ويا الناس اللي تنزل الملعب.",
    },
    modes: {
      eyebrow: "طريقتين للعب",
      heading: ["ادخل بروحك.", "أو ابنِ فريقك."],
      solo: {
        number: "01 · لعب فردي",
        heading: ["ما عندك فريق؟", "عادي."],
        body: "اختَر مركزك، احجز مكانك، وادخل مباراة متوازنة مع لاعبين في مستواك.",
        cta: "سجّل كلاعب فردي",
      },
      clan: {
        number: "02 · فريق",
        heading: ["جمّع", "فريقك."],
        body: "كوّن فريق، واجه فرق ثانية، وابنِ اسمكم في مواسم مصنفة.",
        cta: "ادخل مع فريقك",
        yourClan: "فريقك",
        nextFixture: "المباراة المصنفة الياية",
        fixtureTime: "الجمعة · 7:00 PM",
        bahrainRank: "1,506 SR · رقم 4 في البحرين",
      },
    },
    difference: {
      eyebrow: "ليش فيلد؟",
      heading: ["مب مجرد", "حجز ملعب."],
      intro: "النتيجة تنحسب. تطورك يبقى. وأفضل لحظاتك ما تضيع.",
      items: [
        {
          label: "نتائج تثق فيها",
          icon: "✓",
          text: "مشرف فيلد يتأكد من الحضور، يدير المباراة، ويعتمد النتيجة.",
          className: "verified",
        },
        {
          label: "كل مباراة تغيّر شي",
          icon: "↗",
          text: "مبارياتك تبني تصنيفك، سجلك، ومكانك بين اللاعبين.",
          className: "ranked",
        },
        {
          label: "الكورة ما تختفي مع الصفارة",
          icon: "▶",
          text: "ارجع شوف المباراة، واحتفظ باللحظات اللي تستاهل تنعاد.",
          className: "recorded",
        },
      ],
    },
    product: {
      eyebrow: "نظرة أولى على فيلد",
      heading: ["كل كورتك.", "في مكان واحد."],
      developmentTitle: "تطوير خاص",
      developmentBody: "الشاشات ممكن تتغير قبل الإطلاق",
      captions: [
        "اعرف مكانك.",
        "احجز مباراتك الياية.",
        "نافس على مستوى البحرين.",
        "خل أفضل لحظاتك تعيش.",
      ],
    },
    season: {
      eyebrow: "تجربة خاصة · سبتمبر 2026",
      heading: ["الموسم التأسيسي", "لفيلد"],
      lead: "كن من أول لاعبين وفرق فيلد في البحرين.",
      body: "الموسم التأسيسي تجربة خاصة ومحدودة للاعبين والفرق اللي يبون يدخلون من البداية، يلعبون مباريات منظمة ومصنفة، ويساعدونا نبني فيلد صح قبل الإطلاق الأوسع.",
      cta: "قدّم على الموسم التأسيسي",
      details: [
        ["سبتمبر 2026", "بداية التجربة الخاصة"],
        ["أماكن محدودة", "للاعبين والفرق"],
        ["6 ضد 6", "مباريات صغيرة ومنظمة"],
        ["تصنيفات أولية", "نضبطها مع بيانات المباريات الحقيقية"],
        ["مباريات مسجلة", "مباريات مختارة من التجربة"],
        ["تواصل مباشر", "ويا فريق فيلد"],
      ],
      note: "بنرسل الجدول النهائي، الملعب، وسعر التجربة للمختارين قبل ما يأكدون مشاركتهم.",
    },
    venue: {
      eyebrow: "لأصحاب ومشغلي الملاعب",
      heading: ["عندك ملعب؟", "خل الساعات الهادية تصير مباريات ترجع كل أسبوع."],
      body: "فيلد تجيب اللاعبين، ترتب المباريات، وتدير الحجوزات ويوم المباراة. أنتم توفرون الملعب. نبني البنية التحتية اللي تخلي المدن تلعب — ونربط اللاعبين، الملاعب، المنافسة، والمجتمع من خلال الكورة.",
      cta: "تعاون مع فيلد",
      stats: [
        ["حجوزات ترجع", "في ساعات مختارة"],
        ["من فيلد", "اللاعبون، مشرفي المباريات، والنتائج"],
        ["البحرين", "فريق فيلد في البحرين"],
      ],
    },
    faq: {
      eyebrow: "قبل لا تدخل",
      heading: ["قبل لا", "تدخل."],
      contactPrefix: "",
      items: [
        {
          question: "متى يبدأ الموسم التأسيسي؟",
          answer:
            "مخططين نبدأ التجربة الخاصة في سبتمبر 2026. المختارين بيحصلون الجدول الكامل قبل ما يأكدون مشاركتهم.",
        },
        {
          question: "أقدر أدخل من غير فريق؟",
          answer:
            "إي، تقدر. اختَر مركزك واحجز مكانك، وفيلد ترتب المباراة والفرق لما تكتمل الأماكن.",
        },
        {
          question: "شنو يعني فريق في فيلد؟",
          answer:
            "فريقك هو المجموعة اللي تمثلها. الكابتن يدير القائمة، والفريق يدخل مباريات ومواسم مصنفة ضد فرق ثانية.",
        },
        {
          question: "شلون يشتغل تصنيف اللاعبين؟",
          answer:
            "نتائج المباريات الموثقة تبني تصنيف مستمر لكل لاعب. تصنيفات الموسم التأسيسي بتكون أولية لأننا بنضبط النظام من بيانات مباريات حقيقية.",
        },
        {
          question: "المباريات بتتصور؟",
          answer:
            "بعض مباريات الموسم التأسيسي بتكون مسجلة. قبل المشاركة، بنوضح لك شنو اللي بيتصور، منو يقدر يشوفه، وشلون ممكن تستخدم المقاطع.",
        },
        {
          question: "شلون تختارون اللاعبين؟",
          answer:
            "نختار مجموعة متوازنة حسب المراكز، الأعمار، الأوقات، المناطق، وخبرة اللعب — مب بس أعلى مستوى.",
        },
        {
          question: "المشاركة مجانية؟",
          answer:
            "بنرسل السعر النهائي، الجدول، والملعب للمختارين قبل تأكيد المشاركة. تقديم الطلب ما يلزمك بأي دفع.",
        },
        {
          question: "شنو يصير بعد ما أقدّم؟",
          answer:
            "نراجع الطلبات على دفعات. إذا اخترناك، بنتواصل وياك على واتساب أو الإيميل ونرسل لك الخطوات الياية.",
        },
      ],
    },
    vision: {
      eyebrow: "وين نبي نوصل",
      heading: ["سلم كروي مفتوح", "في كل مدينة."],
      body: "مكان كل لاعب يلقى فيه مستوى يناسبه، منافسة يقدر يدخلها، سجل يحكي رحلته، وفرصة حقيقية ينشاف.",
      support:
        "فيلد موجودة عشان تخلي الكورة اللي الناس تلعبها كل أسبوع تهم — بثقافة تنافسية مفتوحة يقدر أي أحد يدخلها، يتحسن فيها، ينتمي لها، وينشاف من خلالها.",
      cta: "قدّم على الموسم التأسيسي",
    },
  },
} as const;

function HeadingLines({ lines }: { lines: readonly string[] }) {
  return (
    <>
      {lines.map((line, index) => (
        <span key={line}>
          {index > 0 ? <br /> : null}
          {line}
        </span>
      ))}
    </>
  );
}

export function MarketingHome({ locale }: { locale: Locale }) {
  const copy = homeCopy[locale];
  const isArabic = locale === "ar";
  const waitlistPath = localizedPath(locale, "/waitlist");
  const venuesPath = localizedPath(locale, "/venues");

  return (
    <>
      <SiteHeader currentPath={localizedPath(locale, "/")} locale={locale} />
      <main>
        <section className="hero">
          <div className="hero-photo" aria-hidden="true">
            <Image
              alt=""
              fill
              priority
              sizes="100vw"
              src="/hero-match.webp"
              unoptimized
            />
          </div>
          <div className="hero-overlay" />
          <div className="shell hero-grid">
            <div className="hero-copy">
              <div className="eyebrow light">
                <span />
                {copy.hero.eyebrow}
              </div>
              <h1>
                <HeadingLines lines={copy.hero.heading} />
              </h1>
              <p className="hero-lead">{copy.hero.lead}</p>
              <p className="hero-support">{copy.hero.support}</p>
              <p className="hero-origin">{copy.hero.origin}</p>
              <div className="hero-actions">
                <Link className="button button-green" href={waitlistPath}>
                  {copy.hero.apply} <span>{isArabic ? "←" : "→"}</span>
                </Link>
                <Link className="button button-glass" href={venuesPath}>
                  {copy.hero.partner} <span>{isArabic ? "↖" : "↗"}</span>
                </Link>
              </div>
            </div>
            <HeroProductStage locale={locale} />
          </div>
        </section>

        <section
          className="pathway-strip ladder-strip"
          aria-label={copy.ladderLabel}
        >
          <div className="shell ladder-sequence">
            {copy.ladder.map((step, index) => (
              <div className="ladder-beat" key={step}>
                <bdi>{String(index + 1).padStart(2, "0")}</bdi>
                <strong>{step}</strong>
              </div>
            ))}
          </div>
        </section>

        <section className="section how-section" id="how-it-works">
          <div className="shell">
            <div className="section-heading split">
              <div>
                <div className="eyebrow">
                  <span />
                  {copy.how.eyebrow}
                </div>
                <h2>
                  <HeadingLines lines={copy.how.heading} />
                </h2>
              </div>
              <p>{copy.how.intro}</p>
            </div>
            <div className="steps-grid">
              {copy.how.steps.map((step) => (
                <article className="step-card" key={step.number}>
                  <div className="step-top">
                    <bdi>{step.number}</bdi>
                    <i aria-hidden="true">{isArabic ? "↖" : "↗"}</i>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section mission-section" id="mission">
          <div className="shell mission-grid">
            <div className="mission-heading">
              <div className="eyebrow light">
                <span />
                {copy.mission.eyebrow}
              </div>
              <h2>
                <HeadingLines lines={copy.mission.heading} />
              </h2>
              <div className="mission-photo" aria-hidden="true">
                <span>{copy.mission.location}</span>
              </div>
            </div>
            <div className="mission-copy">
              <p className="mission-lead">{copy.mission.lead}</p>
              <p>{copy.mission.disappear}</p>
              <p className="mission-list">{copy.mission.list}</p>
              <p className="mission-pivot">{copy.mission.pivot}</p>
              <p>{copy.mission.body}</p>
              <p className="mission-closing">{copy.mission.closing}</p>
            </div>
          </div>
        </section>

        <section className="section modes-section" id="solo-clans">
          <div className="shell">
            <div className="section-heading centered">
              <div className="eyebrow centered-eyebrow">
                <span />
                {copy.modes.eyebrow}
                <span />
              </div>
              <h2>
                <HeadingLines lines={copy.modes.heading} />
              </h2>
            </div>
            <div className="modes-grid">
              <article className="mode-card solo-mode">
                <div className="mode-copy">
                  <span className="mode-number">{copy.modes.solo.number}</span>
                  <h3>
                    <HeadingLines lines={copy.modes.solo.heading} />
                  </h3>
                  <p>{copy.modes.solo.body}</p>
                  <Link href={waitlistPath}>
                    {copy.modes.solo.cta} {isArabic ? "←" : "→"}
                  </Link>
                </div>
                <div className="mode-visual solo-visual" dir="ltr">
                  <BookingPreview locale={locale} />
                </div>
              </article>
              <article className="mode-card clan-mode">
                <div className="mode-copy">
                  <span className="mode-number">{copy.modes.clan.number}</span>
                  <h3>
                    <HeadingLines lines={copy.modes.clan.heading} />
                  </h3>
                  <p>{copy.modes.clan.body}</p>
                  <Link href={waitlistPath}>
                    {copy.modes.clan.cta} {isArabic ? "←" : "→"}
                  </Link>
                </div>
                <div className="mode-visual clan-visual">
                  <div className="clan-app-card">
                    <div className="clan-crest">⚡</div>
                    <small>{copy.modes.clan.yourClan}</small>
                    <strong dir="ltr">MINT MAVERICKS</strong>
                    <span>
                      <bdi>{copy.modes.clan.bahrainRank}</bdi>
                    </span>
                    <div className="clan-fixture">
                      <small>{copy.modes.clan.nextFixture}</small>
                      <b dir="ltr">
                        MMAV <span>VS</span> RIFR
                      </b>
                      <p>
                        <bdi>{copy.modes.clan.fixtureTime}</bdi>
                      </p>
                    </div>
                    <div className="clan-members" dir="ltr">
                      <i>AA</i>
                      <i>FA</i>
                      <i>SA</i>
                      <i>+5</i>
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
                  {copy.difference.eyebrow}
                </div>
                <h2>
                  <HeadingLines lines={copy.difference.heading} />
                </h2>
              </div>
              <p>{copy.difference.intro}</p>
            </div>
            <div className="difference-grid">
              {copy.difference.items.map((item) => (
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
                  {copy.product.eyebrow}
                </div>
                <h2>
                  <HeadingLines lines={copy.product.heading} />
                </h2>
              </div>
              <div className="development-label">
                <i />
                <span>
                  <strong>{copy.product.developmentTitle}</strong>
                  {copy.product.developmentBody}
                </span>
              </div>
            </div>
            <div className="product-grid">
              <article className="product-item rating-item">
                <div className="product-visual" dir="ltr">
                  <RatingPreview locale={locale} />
                </div>
                <bdi>01</bdi>
                <h3>{copy.product.captions[0]}</h3>
              </article>
              <article className="product-item booking-item">
                <div className="product-visual" dir="ltr">
                  <BookingPreview locale={locale} />
                </div>
                <bdi>02</bdi>
                <h3>{copy.product.captions[1]}</h3>
              </article>
              <article className="product-item ranking-item">
                <div className="product-visual" dir="ltr">
                  <RankingPreview locale={locale} />
                </div>
                <bdi>03</bdi>
                <h3>{copy.product.captions[2]}</h3>
              </article>
              <article className="product-item match-item">
                <div className="product-visual" dir="ltr">
                  <MatchPreview locale={locale} />
                </div>
                <bdi>04</bdi>
                <h3>{copy.product.captions[3]}</h3>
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
                {copy.season.eyebrow}
              </div>
              <h2>
                <HeadingLines lines={copy.season.heading} />
              </h2>
              <p className="season-lead">{copy.season.lead}</p>
              <p>{copy.season.body}</p>
              <Link className="button button-acid" href={waitlistPath}>
                {copy.season.cta} <span>{isArabic ? "←" : "→"}</span>
              </Link>
            </div>
            <div className="season-details">
              <div className="season-year" dir="ltr">
                S0
              </div>
              <ul>
                {copy.season.details.map(([label, detail]) => (
                  <li key={label}>
                    <span>{label}</span>
                    {detail}
                  </li>
                ))}
              </ul>
              <p>{copy.season.note}</p>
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
                {copy.venue.eyebrow}
              </div>
              <h2>
                <HeadingLines lines={copy.venue.heading} />
              </h2>
              <p>{copy.venue.body}</p>
              <Link className="button button-white" href={venuesPath}>
                {copy.venue.cta} <span>{isArabic ? "↖" : "↗"}</span>
              </Link>
            </div>
            <div className="venue-stat-stack">
              {copy.venue.stats.map(([label, detail]) => (
                <div key={label}>
                  <strong>{label}</strong>
                  <span>{detail}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section faq-section">
          <div className="shell faq-grid">
            <div className="faq-heading">
              <div className="eyebrow">
                <span />
                {copy.faq.eyebrow}
              </div>
              <h2>
                <HeadingLines lines={copy.faq.heading} />
              </h2>
              <p>
                {copy.faq.contactPrefix ? `${copy.faq.contactPrefix} ` : null}
                <a href="mailto:hello@field.bh" dir="ltr">
                  hello@field.bh
                </a>
              </p>
            </div>
            <div className="faq-list">
              {copy.faq.items.map((faq, index) => (
                <details key={faq.question}>
                  <summary>
                    <bdi>{String(index + 1).padStart(2, "0")}</bdi>
                    <strong>{faq.question}</strong>
                    <i aria-hidden="true">+</i>
                  </summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="final-cta" id="vision">
          <div className="shell final-cta-inner">
            <div>
              <span>{copy.vision.eyebrow}</span>
              <h2>
                <HeadingLines lines={copy.vision.heading} />
              </h2>
            </div>
            <div>
              <p>{copy.vision.body}</p>
              <p className="vision-support">{copy.vision.support}</p>
              <Link className="button button-acid" href={waitlistPath}>
                {copy.vision.cta} <span>{isArabic ? "←" : "→"}</span>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter currentPath={localizedPath(locale, "/")} locale={locale} />
    </>
  );
}
