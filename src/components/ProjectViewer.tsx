"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { flagship } from "@/data/projects";
import { cx } from "@/lib/cx";
import { useLightbox } from "./Lightbox";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const tabs = flagship.tabs;
const lightboxItems = tabs.map((t) => ({ src: t.full ?? t.src, caption: t.caption }));

/** Visionneuse d'écrans façon navigateur, avec onglets accessibles au clavier. */
export function ProjectViewer() {
  const open = useLightbox();
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(0);
  const [swapping, setSwapping] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const select = (i: number) => {
    if (i === active) return;
    setActive(i);
    setSwapping(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(
      () => {
        setShown(i);
        setSwapping(false);
      },
      reduce ? 0 : 140,
    );
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (active + dir + tabs.length) % tabs.length;
    select(next);
    tabRefs.current[next]?.focus();
  };

  const current = tabs[shown];
  const tab = tabs[active];

  return (
    <div className="viewer" id="ctiViewer">
      <div
        className="viewer-tabs"
        role="tablist"
        aria-label="Écrans de l’application"
        onKeyDown={onKeyDown}
      >
        {tabs.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            id={`cti-tab-${t.id}`}
            className={cx("viewer-tab", i === active && "active")}
            role="tab"
            aria-selected={i === active}
            aria-controls="cti-panel"
            tabIndex={i === active ? 0 : -1}
            onClick={() => select(i)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="browser" role="tabpanel" id="cti-panel" aria-labelledby={`cti-tab-${tab.id}`}>
        <div className="browser-bar">
          <div className="terminal-dots">
            <span />
            <span />
            <span />
          </div>
          <div className="browser-url">
            <i className="fa-solid fa-flask" aria-hidden="true" />
            <span>{flagship.barLabel}</span>
          </div>
        </div>
        <button
          className="browser-shot"
          aria-label="Agrandir la capture"
          onClick={() => open(lightboxItems, active)}
        >
          <Image
            className={cx(swapping && "swap")}
            src={current.src}
            alt={current.alt}
            width={1360}
            height={900}
            sizes="(max-width: 1180px) 100vw, 1100px"
          />
        </button>
      </div>
      <p className="viewer-caption" aria-live="polite">
        {tab.label} — {tab.note}
      </p>
    </div>
  );
}
