"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { desktopHomeMarkup, mobileHomeMarkup, desktopAboutMarkup, mobileAboutMarkup } from "./fieldrushMarkup";

type Page = "home" | "about";
const desktopLinks = [["how", "How it works"], ["divisions", "Divisions"], ["rewards", "Rewards"], ["prizes", "Prizes"], ["faq", "FAQ"], ["about", "About us"]] as const;
const mobileLinks = [["when", "Game details"], ["how", "How it works"], ["divisions", "Divisions"], ["rewards", "Rewards"], ["prizes", "Season 0 prizes"], ["faq", "FAQ"], ["about", "About us"]] as const;

export function FieldrushLanding({ page }: { page: Page }) {
  const router = useRouter();
  const [width, setWidth] = useState(1200);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const update = () => { setWidth(window.innerWidth); setScrolled(window.scrollY > 24); };
    update();
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, { passive: true });
    return () => { window.removeEventListener("resize", update); window.removeEventListener("scroll", update); };
  }, []);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(""), 2600);
    return () => window.clearTimeout(timer);
  }, [notice]);

  useEffect(() => {
    if (page !== "home") return;
    const section = window.location.hash.slice(1);
    if (!/^[a-z]+$/.test(section)) return;
    const frame = window.requestAnimationFrame(() => {
      const shell = document.querySelector(width < 768 ? ".fieldrush-mobile-shell" : ".fieldrush-desktop-shell");
      shell?.querySelector(`[data-sec="${section}"]`)?.scrollIntoView({ block: "start" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [page, width]);

  const isMobile = width < 768;
  function navigate(section: string) {
    setMenuOpen(false);
    if (section === "about") {
      if (page !== "about") router.push("/about");
      else window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (page !== "home") { router.push(section === "top" ? "/" : `/#${section}`); return; }
    if (section === "top") { window.scrollTo({ top: 0, behavior: "smooth" }); return; }
    const shell = document.querySelector(isMobile ? ".fieldrush-mobile-shell" : ".fieldrush-desktop-shell");
    shell?.querySelector(`[data-sec="${section}"]`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function handleContentClick(event: React.MouseEvent<HTMLDivElement>) {
    const target = event.target as HTMLElement;
    const actionNode = target.closest<HTMLElement>("[data-fieldrush-action]");
    const action = actionNode?.dataset.fieldrushAction;
    if (action === "goAbout") { navigate("about"); return; }
    if (action === "subscribe") {
      const input = actionNode?.parentElement?.querySelector<HTMLInputElement>('input[type="email"]');
      if (!input?.value.trim() || !input.checkValidity()) { setNotice("Enter a valid email address."); return; }
      // The reference contains a local-only signup prototype. Delivery comes later.
      setNotice("Email signup is coming soon.");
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

  const desktopMarkup = page === "home" ? desktopHomeMarkup : desktopAboutMarkup;
  const mobileMarkup = page === "home" ? mobileHomeMarkup : mobileAboutMarkup;
  return <div className="fieldrush-page">
    <div className="fieldrush-desktop-shell" style={{ zoom: Math.min(width / 1200, 1.5) }}>
      <header className={`fieldrush-desktop-header${scrolled ? " is-scrolled" : ""}`}>
        <button className="fieldrush-wordmark" onClick={() => navigate("top")}>Fieldrush</button>
        <nav aria-label="Main navigation">{desktopLinks.map(([key, label]) => <button key={key} className={page === "about" && key === "about" ? "is-active" : ""} onClick={() => navigate(key)}>{label}</button>)}</nav>
      </header>
      <div className="fieldrush-desktop-content" onClick={handleContentClick} dangerouslySetInnerHTML={{ __html: desktopMarkup }} />
    </div>
    <div className="fieldrush-mobile-shell" style={{ zoom: width / 390 }}>
      <header className={`fieldrush-mobile-header${scrolled || menuOpen ? " is-scrolled" : ""}`}>
        <button className="fieldrush-wordmark" onClick={() => navigate("top")}>Fieldrush</button>
        <button className="fieldrush-menu-toggle" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span /><span /><span /></button>
      </header>
      {menuOpen && <div className="fieldrush-mobile-menu">
        <div className="fieldrush-menu-top"><button onClick={() => navigate("top")}>Fieldrush</button><button aria-label="Close menu" onClick={() => setMenuOpen(false)}>×</button></div>
        <nav aria-label="Mobile navigation">{mobileLinks.map(([key, label]) => <button key={key} onClick={() => navigate(key)}><span>{label}</span><span aria-hidden="true">›</span></button>)}</nav>
        <p>App launches November 7.</p>
      </div>}
      <div className="fieldrush-mobile-content" onClick={handleContentClick} onScrollCapture={handleContentScroll} dangerouslySetInnerHTML={{ __html: mobileMarkup }} />
    </div>
    {notice && <div className="fieldrush-notice" role="status">{notice}</div>}
  </div>;
}
