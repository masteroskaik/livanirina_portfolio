"use client";

import Image from "next/image";
import { Fragment, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { heroCode, site } from "@/data/site";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const lineLengths = heroCode.map((line) => line.reduce((n, t) => n + t.text.length, 0));
const total = lineLengths.reduce((a, b) => a + b, 0);

/** Fiche profil « profil.json » tapée caractère par caractère. */
export function HeroTerminal() {
  const reduce = useReducedMotion();
  const [typed, setTyped] = useState(0);

  useEffect(() => {
    if (reduce) return;
    let count = 0;
    let line = 0;
    let pos = 0;
    let t: number;

    const tick = () => {
      count++;
      pos++;
      setTyped(count);
      if (pos >= lineLengths[line]) {
        line++;
        pos = 0;
        if (line >= heroCode.length) return;
        t = window.setTimeout(tick, 90);
      } else {
        t = window.setTimeout(tick, 14);
      }
    };
    t = window.setTimeout(tick, 650);
    return () => window.clearTimeout(t);
  }, [reduce]);

  const shown = reduce ? total : typed;
  const out: ReactNode[] = [];
  let remaining = shown;

  for (let i = 0; i < heroCode.length && remaining > 0; i++) {
    let budget = Math.min(remaining, lineLengths[i]);
    remaining -= budget;
    const complete = budget === lineLengths[i];
    out.push(
      <Fragment key={i}>
        {heroCode[i].map((tok, j) => {
          if (budget <= 0) return null;
          const txt = tok.text.slice(0, budget);
          budget -= txt.length;
          return (
            <span key={j} className={tok.cls}>
              {txt}
            </span>
          );
        })}
        {complete && i < heroCode.length - 1 ? "\n" : ""}
      </Fragment>,
    );
  }

  return (
    <div className="terminal" role="img" aria-label="Fiche profil présentée sous forme de code">
      <div className="terminal-bar">
        <div className="terminal-dots">
          <span />
          <span />
          <span />
        </div>
        <div className="terminal-title">
          <Image
            src="/assets/img/profile.jpg"
            alt=""
            width={20}
            height={20}
            className="terminal-avatar"
          />
          <span>profil.json</span>
        </div>
      </div>
      <pre className="terminal-body" aria-hidden="true">
        <code>{out}</code>
      </pre>
      <span className="sr-only">
        {site.name} — {site.role}, {site.location}.
      </span>
    </div>
  );
}
