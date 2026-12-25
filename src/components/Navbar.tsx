"use client";

import { useEffect, useState } from "react";
import { navItems, site } from "@/data/site";
import { cx } from "@/lib/cx";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navItems
      .map((n) => document.getElementById(n.id))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className={cx("site-nav", scrolled && "scrolled")} id="siteNav">
      <div className="container nav-inner">
        <a href="#hero" className="brand" aria-label="Accueil">
          <span className="brand-mark">{site.initials}</span>
          <span className="brand-dot">.</span>
        </a>

        <nav className={cx("nav-links", open && "open")} id="navLinks" aria-label="Navigation principale">
          {navItems.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className={cx(active === n.id && "active")}
              aria-current={active === n.id ? "true" : undefined}
              onClick={() => setOpen(false)}
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <ThemeToggle />
          <a className="btn btn-ghost btn-sm" href={site.cv} download>
            <i className="fa-solid fa-download" aria-hidden="true" />
            <span>CV</span>
          </a>
          <button
            className="nav-toggle"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            aria-controls="navLinks"
            onClick={() => setOpen((o) => !o)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
