export function RatingPreview({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`ui-card rating-preview ${compact ? "compact" : ""}`}>
      <div className="ui-kicker">PLAYER RATING</div>
      <div className="rating-main">
        <div>
          <strong>1,218</strong>
          <span className="rating-gain">↗ +18</span>
        </div>
        <div className="tier-gem">G1</div>
      </div>
      <p>#14 in Bahrain · Gold I</p>
      <div className="rating-track">
        <i />
      </div>
      <small>82 SR to next tier</small>
    </div>
  );
}

export function BookingPreview({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`ui-card booking-preview ${compact ? "compact" : ""}`}>
      <div className="booking-status">
        <span>
          <i /> MATCH IS ON
        </span>
        <b>12/12</b>
      </div>
      <strong className="booking-time">FRI, 18 SEP · 8:30 PM</strong>
      <p>TFA, Saar · Pitch 2</p>
      <div className="booking-meta">
        <span>DEFENDER</span>
        <small>Avg rating 1,204</small>
      </div>
      <div className="kit-panel">
        <span className="shirt-icon" aria-hidden="true">
          <svg viewBox="0 0 32 32">
            <path d="M10.5 5.5 6 7.8 2.8 14l4.4 2.2 1.3-2.4V27h15V13.8l1.3 2.4 4.4-2.2L26 7.8l-4.5-2.3A7.1 7.1 0 0 1 16 8a7.1 7.1 0 0 1-5.5-2.5Z" />
          </svg>
        </span>
        <div>
          <small>YOUR KIT</small>
          <strong>WEAR BLACK</strong>
        </div>
      </div>
    </div>
  );
}

export function RankingPreview() {
  const players = [
    ["01", "DA", "Dana Alawi", "1,284", "+16"],
    ["02", "KA", "Khalid Adel", "1,263", "+10"],
    ["03", "YA", "Yousef Ali", "1,241", "+22"],
  ];

  return (
    <div className="ui-card ranking-preview">
      <div className="ranking-head">
        <div>
          <small>BAHRAIN</small>
          <strong>PLAYER RANKINGS</strong>
        </div>
        <span>SEASON 0</span>
      </div>
      <div className="ranking-list">
        {players.map(([rank, initials, name, sr, gain]) => (
          <div className="ranking-row" key={rank}>
            <b>#{rank}</b>
            <i>{initials}</i>
            <span>
              <strong>{name}</strong>
              <small>3 season games</small>
            </span>
            <span className="ranking-score">
              <strong>{sr}</strong>
              <small>{gain}</small>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function MatchPreview() {
  return (
    <div className="ui-card match-preview">
      <div className="match-image">
        <div className="match-play">▶</div>
        <span>FULL TIME</span>
      </div>
      <div className="match-score">
        <div>
          <i className="white-team" />
          <span>White</span>
        </div>
        <strong>5 — 3</strong>
        <div>
          <i className="black-team" />
          <span>Black</span>
        </div>
      </div>
      <div className="highlight-ready">
        <span>✦</span>
        <div>
          <strong>Highlights ready</strong>
          <small>3 goals · 2 assists</small>
        </div>
        <b>WATCH</b>
      </div>
    </div>
  );
}

export function HeroProductStage() {
  return (
    <div className="hero-product-stage" aria-label="Field product preview">
      <div className="preview-trust-label">
        <span>FIELD PRODUCT PREVIEW</span>
        <small>App currently in private development</small>
      </div>
      <div className="phone-shell">
        <div className="phone-speaker" />
        <div className="phone-screen">
          <div className="phone-top">
            <span>FIELD</span>
            <i>DA</i>
          </div>
          <p className="phone-greeting">GOOD EVENING, DANA</p>
          <div className="phone-title">Your next game is on.</div>
          <RatingPreview compact />
          <BookingPreview compact />
          <div className="phone-tabs">
            <i />
            <i />
            <i />
            <i />
          </div>
        </div>
      </div>
      <div className="floating-sr">
        <small>RATING UPDATE</small>
        <strong>+10 SR</strong>
        <span>↗ #14 Bahrain</span>
      </div>
      <div className="floating-highlight">
        <div className="highlight-thumb">▶</div>
        <div>
          <strong>Highlights ready</strong>
          <span>Goal 2 · 38&apos;</span>
        </div>
      </div>
    </div>
  );
}
