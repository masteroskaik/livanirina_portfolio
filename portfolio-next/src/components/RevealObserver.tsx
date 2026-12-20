"use client";

import { useEffect } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Révèle progressivement les éléments `.reveal` au scroll.
 * Monté une seule fois : les sections restent des composants serveur.
 */
export function RevealObserver() {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));

    if (reduceMotion || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }

    const timers: number[] = [];
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry, i) => {
          if (!entry.isIntersecting) return;
          const delay = Math.min((i % 4) * 70, 210);
          timers.push(window.setTimeout(() => entry.target.classList.add("in"), delay));
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -60px 0px" },
    );
    els.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [reduceMotion]);

  return null;
}
