import { useEffect, useRef, useState, type MouseEvent } from "react";
import { usePathname } from "next/navigation";
import type { PublicGame } from "../api/games/games-service";
import { type FieldrushCity, cityNames, cityTitles } from "../lib/fieldrush-city";

type Schedule = { city: FieldrushCity; games: PublicGame[] | null };

// Both responsive layouts share a single request and preference.
export function useCityGames(enabled: boolean) {
  const city: FieldrushCity = usePathname() === "/bahrain" ? "bahrain" : "phoenix";
  const [schedule, setSchedule] = useState<Schedule>();
  const [attempt, setAttempt] = useState(0);
  const preference = useRef<AbortController | null>(null);

  useEffect(() => {
    if (!enabled) return;
    document.title = cityTitles[city];
    const controller = new AbortController();
    let pending = false;

    async function refresh() {
      if (pending || document.hidden) return;
      pending = true;
      try {
        const response = await fetch(`/api/games?city=${city}`, { signal: controller.signal });
        if (!response.ok) throw new Error("Schedule unavailable");
        const { games } = await response.json() as { games: PublicGame[] };
        const upcoming = games.filter(game => Date.parse(game.startsAt) > Date.now());
        if (!controller.signal.aborted) setSchedule({ city, games: upcoming });
      } catch {
        if (!controller.signal.aborted) setSchedule({ city, games: null });
      } finally {
        pending = false;
      }
    }

    void refresh();
    const interval = window.setInterval(refresh, 60_000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      controller.abort();
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [enabled, city, attempt]);

  function select(event: MouseEvent<HTMLAnchorElement>, next: FieldrushCity) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (city !== next) setSchedule(undefined);

    // Keep campaign parameters, scroll position and the visitor's place on the page.
    const url = new URL(window.location.href);
    url.pathname = next === "bahrain" ? "/bahrain" : "/";
    if (next === "bahrain") url.searchParams.delete("city");
    else url.searchParams.set("city", next);
    url.hash = "cities";
    window.history.replaceState(null, "", url);

    preference.current?.abort();
    preference.current = new AbortController();
    void fetch(`/api/city?city=${next}`, {
      method: "POST", signal: preference.current.signal, keepalive: true,
    }).catch(() => { /* The URL still selects the city if preferences are unavailable. */ });
  }

  function retry() {
    setSchedule(undefined);
    setAttempt(attempt => attempt + 1);
  }
  return { city, select, retry, games: schedule?.city === city ? schedule.games : undefined };
}

function GameSkeletons() {
  return (
    <ul aria-hidden="true">
      {[0, 1].map(index => (
        <li key={index} className="fr-game fr-game-skeleton">
          <div className="fr-game-time"><span /><strong /></div>
          <div className="fr-game-venue"><strong /><span /></div>
          <span className="fr-game-availability" />
        </li>
      ))}
    </ul>
  );
}

function GameRow({ game }: { game: PublicGame }) {
  const { timeZone, venue, capacity, priceFils, currency } = game;
  const kickoff = new Date(game.startsAt);
  const date = kickoff.toLocaleDateString("en-US", { timeZone, weekday: "short", month: "short", day: "numeric" });
  const clock = kickoff.toLocaleTimeString("en-US", { timeZone, hour: "numeric", minute: "2-digit" });
  const price = priceFils === 0 ? "Free" : (priceFils / 1000).toLocaleString("en-US", {
    style: "currency", currency, currencyDisplay: currency === "USD" ? "symbol" : "code",
  });
  const full = game.status === "FULL";
  const side = capacity / 2;
  return (
    <li className="fr-game">
      <time className="fr-game-time" dateTime={game.startsAt}>
        <span>{date}</span>
        <strong>{clock}</strong>
      </time>
      <div className="fr-game-venue">
        <h3>{venue}</h3>
        <span>{side}v{side} <span aria-hidden="true">·</span> {price}{priceFils > 0 && " per player"}</span>
      </div>
      <span className="fr-game-availability" data-full={full}>{full ? "Full" : "Open"}</span>
    </li>
  );
}

export function CityGames({ city, games, select, retry }: ReturnType<typeof useCityGames>) {
  const name = cityNames[city];
  return (
    <section className="fr-city-section" data-sec="cities" aria-label="Fieldrush cities">
      <p className="fr-city-eyebrow">CITIES</p>
      <h2>Find games in <span>{name}</span></h2>
      <p className="fr-city-intro">All kickoff times are local to {name}.</p>
      <div className="fr-city-choices" role="group" aria-label="Choose a city">
        {(["phoenix", "bahrain"] as const).map(option => (
          <a key={option} className="fr-city-pill" aria-current={option === city ? "true" : undefined}
            href={option === "bahrain" ? "/bahrain?city=bahrain#cities" : "/?city=phoenix#cities"}
            onClick={event => select(event, option)}>{cityNames[option]}</a>
        ))}
      </div>
      <div className="fr-city-card">
        <span className="fr-games-announcement" role="status">
          {games === undefined ? `Loading games in ${name}…` : ""}
        </span>
        <div aria-live="polite" aria-atomic="true" aria-busy={games === undefined}>
          {games === undefined ? (
            <GameSkeletons />
          ) : games === null ? (
            <p className="fr-game-message">We couldn’t load the {name} schedule. <button onClick={retry}>Try again</button></p>
          ) : games.length === 0 ? (
            <p className="fr-game-message">No upcoming games in {name} right now.</p>
          ) : (
            <ul aria-label={`Upcoming games in ${name}`}>
              {games.map((game, index) => <GameRow key={`${game.startsAt}-${game.venue}-${index}`} game={game} />)}
            </ul>
          )}
        </div>
        <div className="fr-games-footer">
          <p>{games?.some(game => game.status === "OPEN")
            ? `Choose ${name} in the app and open Fixtures to book.`
            : "Check Fixtures in the app for the latest availability."}</p>
          <a href="#get" data-fieldrush-action="goLink" data-k="get">Get the app
            <svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M10 3v14M4 11l6 6 6-6"/>
            </svg>
          </a>
        </div>
      </div>
      <a className="fr-city-contact" href="mailto:hello@fieldrush.gg?subject=Fieldrush%20in%20my%20city">Don’t see your city? Tell us</a>
    </section>
  );
}
