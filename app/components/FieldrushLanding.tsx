"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useRouter } from "next/navigation";
import { desktopHomeMarkup, mobileHomeMarkup, desktopAboutMarkup, mobileAboutMarkup } from "./fieldrushMarkup";
import { initialFieldrushCity, parseFieldrushCity, type FieldrushCity } from "../lib/fieldrush-city";
import { withFieldrushLinks } from "../lib/fieldrush-links";

const homeDesktop = { __html: withFieldrushLinks(desktopHomeMarkup) };
const homeMobile = { __html: withFieldrushLinks(mobileHomeMarkup) };
const aboutDesktop = { __html: withFieldrushLinks(desktopAboutMarkup) };
const aboutMobile = { __html: withFieldrushLinks(mobileAboutMarkup) };

function chooseCity(root: HTMLElement, city: FieldrushCity) {
  root.dataset.city = city;
  root.querySelectorAll<HTMLButtonElement>("[data-pick]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.pick === city));
  });
}

type Page = "home" | "about";
const desktopLinks = [["cities", "Cities"], ["how", "How it works"], ["divisions", "Divisions"], ["rewards", "Rewards"], ["prizes", "Prizes"], ["faq", "FAQ"], ["about", "About us"]] as const;
const mobileLinks = [["when", "Game details"], ["cities", "Cities"], ["how", "How it works"], ["divisions", "Divisions"], ["rewards", "Rewards"], ["prizes", "Season 0 prizes"], ["faq", "FAQ"], ["about", "About us"], ["get", "Download the app"]] as const;

export function FieldrushLanding({ page }: { page: Page }) {
  const router = useRouter();
  const root = useRef<HTMLDivElement>(null);
  const menuToggle = useRef<HTMLButtonElement>(null);
  const menuClose = useRef<HTMLButtonElement>(null);
  const [width, setWidth] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const update = () => { setWidth(document.documentElement.clientWidth); setScrolled(window.scrollY > 24); };
    update();
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, { passive: true });
    return () => { window.removeEventListener("resize", update); window.removeEventListener("scroll", update); };
  }, []);

  useEffect(() => {
    if (page !== "home" || width === null) return;
    const followHash = () => {
      const section = window.location.hash.slice(1);
      if (!/^[a-z]+$/.test(section)) return;
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        const shell = document.querySelector(width < 768 ? ".fieldrush-mobile-shell" : ".fieldrush-desktop-shell");
        shell?.querySelector(`[data-sec="${section}"]`)?.scrollIntoView({ block: "start" });
      });
    };
    let frame = 0;
    followHash();
    window.addEventListener("popstate", followHash);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("popstate", followHash);
    };
  }, [page, width]);

  useEffect(() => {
    const node = root.current;
    if (page !== "home" || !node) return;
    const sync = () => {
      let saved = null;
      try { saved = window.localStorage.getItem("fieldrush-city"); } catch { /* optional preference */ }
      const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      chooseCity(node, initialFieldrushCity(window.location.search, saved, timezone));
    };
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, [page]);

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    menuClose.current?.focus();
    const onEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuToggle.current?.focus();
    };
    document.addEventListener("keydown", onEscape);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onEscape);
    };
  }, [menuOpen]);

  const isMobile = width !== null && width < 768;
  const desktopWidth = width ?? 1200;
  const desktopZoom = Math.min(desktopWidth / 1200, 1.5);
  const desktopGutter = Math.max(0, (desktopWidth / desktopZoom - 1200) / 2);
  function navigate(section: string) {
    setMenuOpen(false);
    if (section === "about") {
      if (page !== "about") router.push("/about");
      else window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (page !== "home") { router.push(section === "top" ? "/" : `/#${section}`); return; }
    const url = new URL(window.location.href);
    url.hash = section === "top" ? "" : section;
    if (url.href !== window.location.href) window.history.pushState(null, "", url);
    const scrollBehavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
    if (section === "top") { window.scrollTo({ top: 0, behavior: scrollBehavior }); return; }
    const shell = document.querySelector(isMobile ? ".fieldrush-mobile-shell" : ".fieldrush-desktop-shell");
    shell?.querySelector(`[data-sec="${section}"]`)?.scrollIntoView({ behavior: scrollBehavior, block: "start" });
  }

  function handleContentClick(event: React.MouseEvent<HTMLDivElement>) {
    const target = event.target as HTMLElement;
    const city = parseFieldrushCity(target.closest<HTMLButtonElement>("button[data-pick]")?.dataset.pick ?? null);
    if (city && root.current) {
      chooseCity(root.current, city);
      try { window.localStorage.setItem("fieldrush-city", city); } catch { /* optional preference */ }
      const url = new URL(window.location.href);
      url.searchParams.set("city", city);
      window.history.replaceState(null, "", url);
      return;
    }
    const actionNode = target.closest<HTMLElement>("[data-fieldrush-action]");
    const action = actionNode?.dataset.fieldrushAction;
    if (action === "goAbout") { navigate("about"); return; }
    if (action === "goLink" && actionNode?.dataset.k) {
      event.preventDefault();
      navigate(actionNode.dataset.k);
    }
  }

  function handleContentScroll(event: React.UIEvent<HTMLDivElement>) {
    const target = event.target as HTMLElement;
    if (target.dataset.fieldrushAction !== "onFlowScroll") return;
    const index = Math.max(0, Math.min(2, Math.round(target.scrollLeft / 250)));
    target.closest(".fieldrush-mobile-shell")?.querySelectorAll<HTMLElement>("[data-flow-dot]").forEach((dot, i) => {
      dot.style.width = i === index ? "18px" : "6px";
      dot.style.backgroundColor = i === index ? "#386641" : "#C9C2AE";
    });
  }

  const desktopMarkup = page === "home" ? homeDesktop : aboutDesktop;
  const mobileMarkup = page === "home" ? homeMobile : aboutMobile;
  return <div className="fieldrush-page" ref={root} data-fieldrush-page={page} data-city="phoenix">
    <div className="fieldrush-desktop-shell" style={{ zoom: desktopZoom, "--fieldrush-desktop-gutter": `${desktopGutter}px` } as CSSProperties}>
      <div className="fieldrush-download-banner"><strong>Fieldrush for iPhone and Android</strong><button onClick={() => navigate("get")}>Download the app now</button></div>
      <header className={`fieldrush-desktop-header${scrolled ? " is-scrolled" : ""}`}>
        <button className="fieldrush-wordmark" onClick={() => navigate("top")}>Fieldrush</button>
        <nav aria-label="Main navigation">{desktopLinks.map(([key, label]) => <button key={key} className={page === "about" && key === "about" ? "is-active" : ""} onClick={() => navigate(key)}>{label}</button>)}</nav>
      </header>
      <div className="fieldrush-desktop-content" onClick={handleContentClick} dangerouslySetInnerHTML={desktopMarkup} />
    </div>
    <div className="fieldrush-mobile-shell" style={{ zoom: (width ?? 390) / 390 }}>
      <div className="fieldrush-download-banner"><strong>Fieldrush for iPhone and Android</strong><button onClick={() => navigate("get")}>Download the app now</button></div>
      <header className={`fieldrush-mobile-header${scrolled || menuOpen ? " is-scrolled" : ""}`}>
        <button className="fieldrush-wordmark" onClick={() => navigate("top")}>Fieldrush</button>
        <button className="fieldrush-menu-toggle" ref={menuToggle} aria-controls={menuOpen ? "fieldrush-mobile-menu" : undefined} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span /><span /><span /></button>
      </header>
      {menuOpen && <div className="fieldrush-mobile-menu" id="fieldrush-mobile-menu">
        <div className="fieldrush-menu-top"><button onClick={() => navigate("top")}>Fieldrush</button><button ref={menuClose} aria-label="Close menu" onClick={() => { setMenuOpen(false); menuToggle.current?.focus(); }}>×</button></div>
        <nav aria-label="Mobile navigation">{mobileLinks.map(([key, label]) => <button key={key} onClick={() => navigate(key)}><span>{label}</span><span aria-hidden="true">›</span></button>)}</nav>

      </div>}
      <div className="fieldrush-mobile-content" onClick={handleContentClick} onScrollCapture={handleContentScroll} dangerouslySetInnerHTML={mobileMarkup} />
    </div>
  </div>;
}
