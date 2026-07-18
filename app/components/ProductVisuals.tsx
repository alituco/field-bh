import type { Locale } from "@/app/lib/i18n";

const productCopy = {
  en: {
    playerRating: "PLAYER RATING",
    bahrainRank: "#14 in Bahrain · Gold I",
    nextTier: "82 SR to next tier",
    matchOn: "MATCH IS ON",
    venue: "TFA, Saar · Pitch 2",
    defender: "DEFENDER",
    average: "Avg rating 1,204",
    yourKit: "YOUR KIT",
    wearBlack: "WEAR BLACK",
    bahrain: "BAHRAIN",
    playerRankings: "PLAYER RANKINGS",
    season: "SEASON 0",
    seasonGames: "3 season games",
    fullTime: "FULL TIME",
    white: "White",
    black: "Black",
    highlightsReady: "Highlights ready",
    highlightsDetail: "3 goals · 2 assists",
    watch: "WATCH",
    preview: "FIELD PRODUCT PREVIEW",
    privateDevelopment: "App currently in private development",
    greeting: "GOOD EVENING, ALI",
    nextGame: "Your next game is on.",
    ratingUpdate: "RATING UPDATE",
    bahrainShortRank: "#14 Bahrain",
    goal: "Goal 2 · 38'",
  },
  ar: {
    playerRating: "تصنيف اللاعب",
    bahrainRank: "رقم 14 في البحرين · Gold I",
    nextTier: "82 SR إلى التصنيف الياي",
    matchOn: "المباراة قائمة",
    venue: "TFA، سار · ملعب 2",
    defender: "مدافع",
    average: "متوسط التصنيف 1,204",
    yourKit: "لبسك للمباراة",
    wearBlack: "البس أسود",
    bahrain: "البحرين",
    playerRankings: "ترتيب لاعبين البحرين",
    season: "الموسم التأسيسي",
    seasonGames: "3 مباريات في الموسم",
    fullTime: "نهاية المباراة",
    white: "أبيض",
    black: "أسود",
    highlightsReady: "الملخصات جاهزة",
    highlightsDetail: "3 أهداف · 2 تمريرات حاسمة",
    watch: "شوف",
    preview: "نظرة أولى على فيلد",
    privateDevelopment: "التطبيق للحين قيد التطوير الخاص",
    greeting: "مساء الخير، علي",
    nextGame: "مباراتك الياية مؤكدة",
    ratingUpdate: "تحديث التصنيف",
    bahrainShortRank: "رقم 14 في البحرين",
    goal: "قول 2 · 38'",
  },
} as const;

export function RatingPreview({
  compact = false,
  locale = "en",
}: {
  compact?: boolean;
  locale?: Locale;
}) {
  const copy = productCopy[locale];
  return (
    <div
      className={`ui-card rating-preview ${compact ? "compact" : ""}`}
      dir={locale === "ar" ? "rtl" : "ltr"}
    >
      <div className="ui-kicker">{copy.playerRating}</div>
      <div className="rating-main">
        <div>
          <strong dir="ltr">1,218</strong>
          <span className="rating-gain" dir="ltr">
            ↗ +18
          </span>
        </div>
        <div className="tier-gem" dir="ltr">
          G1
        </div>
      </div>
      <p>{copy.bahrainRank}</p>
      <div className="rating-track">
        <i />
      </div>
      <small>{copy.nextTier}</small>
    </div>
  );
}

export function BookingPreview({
  compact = false,
  locale = "en",
}: {
  compact?: boolean;
  locale?: Locale;
}) {
  const copy = productCopy[locale];
  return (
    <div
      className={`ui-card booking-preview ${compact ? "compact" : ""}`}
      dir={locale === "ar" ? "rtl" : "ltr"}
    >
      <div className="booking-status">
        <span>
          <i /> {copy.matchOn}
        </span>
        <b dir="ltr">12/12</b>
      </div>
      <strong className="booking-time" dir="ltr">
        FRI, 18 SEP · 8:30 PM
      </strong>
      <p>{copy.venue}</p>
      <div className="booking-meta">
        <span>{copy.defender}</span>
        <small>{copy.average}</small>
      </div>
      <div className="kit-panel">
        <span className="shirt-icon" aria-hidden="true">
          <svg viewBox="0 0 32 32">
            <path d="M10.5 5.5 6 7.8 2.8 14l4.4 2.2 1.3-2.4V27h15V13.8l1.3 2.4 4.4-2.2L26 7.8l-4.5-2.3A7.1 7.1 0 0 1 16 8a7.1 7.1 0 0 1-5.5-2.5Z" />
          </svg>
        </span>
        <div>
          <small>{copy.yourKit}</small>
          <strong>{copy.wearBlack}</strong>
        </div>
      </div>
    </div>
  );
}

export function RankingPreview({ locale = "en" }: { locale?: Locale }) {
  const copy = productCopy[locale];
  const players = [
    ["01", "AA", "Ali Alawi", "1,284", "+16"],
    ["02", "KA", "Khalid Adel", "1,263", "+10"],
    ["03", "YA", "Yousef Ali", "1,241", "+22"],
  ];

  return (
    <div
      className="ui-card ranking-preview"
      dir={locale === "ar" ? "rtl" : "ltr"}
    >
      <div className="ranking-head">
        <div>
          <small>{copy.bahrain}</small>
          <strong>{copy.playerRankings}</strong>
        </div>
        <span>{copy.season}</span>
      </div>
      <div className="ranking-list">
        {players.map(([rank, initials, name, sr, gain]) => (
          <div className="ranking-row" key={rank}>
            <b dir="ltr">#{rank}</b>
            <i dir="ltr">{initials}</i>
            <span>
              <strong dir="ltr">{name}</strong>
              <small>{copy.seasonGames}</small>
            </span>
            <span className="ranking-score" dir="ltr">
              <strong>{sr}</strong>
              <small>{gain}</small>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function MatchPreview({ locale = "en" }: { locale?: Locale }) {
  const copy = productCopy[locale];
  return (
    <div
      className="ui-card match-preview"
      dir={locale === "ar" ? "rtl" : "ltr"}
    >
      <div className="match-image">
        <div className="match-play">▶</div>
        <span>{copy.fullTime}</span>
      </div>
      <div className="match-score">
        <div>
          <i className="white-team" />
          <span>{copy.white}</span>
        </div>
        <strong dir="ltr">5 — 3</strong>
        <div>
          <i className="black-team" />
          <span>{copy.black}</span>
        </div>
      </div>
      <div className="highlight-ready">
        <span>✦</span>
        <div>
          <strong>{copy.highlightsReady}</strong>
          <small>{copy.highlightsDetail}</small>
        </div>
        <b>{copy.watch}</b>
      </div>
    </div>
  );
}

export function HeroProductStage({ locale = "en" }: { locale?: Locale }) {
  const copy = productCopy[locale];
  return (
    <div
      className="hero-product-stage"
      aria-label={copy.preview}
      dir={locale === "ar" ? "rtl" : "ltr"}
    >
      <div className="preview-trust-label">
        <span>{copy.preview}</span>
        <small>{copy.privateDevelopment}</small>
      </div>
      <div className="phone-shell">
        <div className="phone-speaker" />
        <div className="phone-screen">
          <div className="phone-top">
            <span>FIELD</span>
            <i>AA</i>
          </div>
          <p className="phone-greeting">{copy.greeting}</p>
          <div className="phone-title">{copy.nextGame}</div>
          <RatingPreview compact locale={locale} />
          <BookingPreview compact locale={locale} />
          <div className="phone-tabs">
            <i />
            <i />
            <i />
            <i />
          </div>
        </div>
      </div>
      <div className="floating-sr">
        <small>{copy.ratingUpdate}</small>
        <strong dir="ltr">+10 SR</strong>
        <span>{copy.bahrainShortRank}</span>
      </div>
      <div className="floating-highlight">
        <div className="highlight-thumb">▶</div>
        <div>
          <strong>{copy.highlightsReady}</strong>
          <span>
            <bdi>{copy.goal}</bdi>
          </span>
        </div>
      </div>
    </div>
  );
}
