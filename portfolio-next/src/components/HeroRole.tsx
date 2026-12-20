"use client";

import { useEffect, useState } from "react";
import { heroRoles } from "@/data/site";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/** Rôle qui s'écrit puis s'efface en boucle. */
export function HeroRole() {
  const reduce = useReducedMotion();
  const [text, setText] = useState("");

  useEffect(() => {
    if (reduce) return;
    let role = 0;
    let chars = 0;
    let deleting = false;
    let t: number;

    const tick = () => {
      const current = heroRoles[role];
      if (!deleting) {
        chars++;
        setText(current.slice(0, chars));
        if (chars === current.length) {
          deleting = true;
          t = window.setTimeout(tick, 1700);
          return;
        }
        t = window.setTimeout(tick, 45);
      } else {
        chars--;
        setText(current.slice(0, chars));
        if (chars === 0) {
          deleting = false;
          role = (role + 1) % heroRoles.length;
          t = window.setTimeout(tick, 300);
          return;
        }
        t = window.setTimeout(tick, 24);
      }
    };
    t = window.setTimeout(tick, 650);
    return () => window.clearTimeout(t);
  }, [reduce]);

  return (
    <p className="hero-role">
      <span className="hero-role-text">{reduce ? heroRoles[0] : text}</span>
      <span className="caret" aria-hidden="true" />
    </p>
  );
}
