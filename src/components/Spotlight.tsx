"use client";
import { useEffect } from "react";

const SURF = ".skill-card,.pillar,.highlight-card,.cert-card,.xp,.flagship";

/** Halo qui suit la souris, inclinaison 3D légère des cartes et curseur en anneau. */
export function Spotlight() {
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ring = document.createElement("div");
    ring.className = "cursor-ring";
    if (fine) document.body.appendChild(ring);

    const move = (e: PointerEvent) => {
      ring.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      const t = e.target as HTMLElement | null;
      ring.classList.toggle("big", !!t?.closest("a,button,.skill-card,.pillar,.cert-card,.flagship"));
      const el = t?.closest<HTMLElement>(SURF);
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      el.style.setProperty("--mx", `${x * 100}%`);
      el.style.setProperty("--my", `${y * 100}%`);
      if (fine && !calm && !el.matches(".flagship,.xp"))
        el.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 6}deg) rotateY(${(x - 0.5) * 8}deg)`;
    };
    const leave = (e: PointerEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>(SURF);
      if (el) el.style.transform = "";
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerout", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerout", leave);
      ring.remove();
    };
  }, []);
  return null;
}
