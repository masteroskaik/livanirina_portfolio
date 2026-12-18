"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

export type LightboxItem = { src: string; caption: string };

type OpenFn = (items: LightboxItem[], index: number) => void;

const LightboxContext = createContext<OpenFn>(() => {});

export const useLightbox = () => useContext(LightboxContext);

type State = { items: LightboxItem[]; index: number; open: boolean };

export function LightboxProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>({ items: [], index: 0, open: false });
  const lastFocused = useRef<HTMLElement | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  const open = useCallback<OpenFn>((items, index) => {
    lastFocused.current = document.activeElement as HTMLElement | null;
    setState({ items, index, open: true });
  }, []);

  const close = useCallback(() => {
    setState((s) => ({ ...s, open: false }));
    lastFocused.current?.focus();
  }, []);

  const step = useCallback((delta: number) => {
    setState((s) =>
      s.items.length ? { ...s, index: (s.index + delta + s.items.length) % s.items.length } : s,
    );
  }, []);

  useEffect(() => {
    if (!state.open) return;

    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return close();
      if (e.key === "ArrowLeft") return step(-1);
      if (e.key === "ArrowRight") return step(1);
      if (e.key === "Tab" && root.current) {
        const focusable = Array.from(
          root.current.querySelectorAll<HTMLElement>("button:not([hidden])"),
        ).filter((el) => el.offsetParent !== null || el === document.activeElement);
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [state.open, close, step]);

  const current = state.items[state.index];
  const multi = state.items.length > 1;

  return (
    <LightboxContext.Provider value={open}>
      {children}
      <div
        ref={root}
        className={state.open ? "lightbox open" : "lightbox"}
        role="dialog"
        aria-modal="true"
        aria-label="Aperçu de l’image"
        aria-hidden={!state.open}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        <button ref={closeBtn} className="lightbox-close" onClick={close} aria-label="Fermer">
          <i className="fa-solid fa-xmark" aria-hidden="true" />
        </button>
        {multi && (
          <button
            className="lightbox-nav lightbox-prev"
            onClick={() => step(-1)}
            aria-label="Image précédente"
          >
            <i className="fa-solid fa-chevron-left" aria-hidden="true" />
          </button>
        )}
        <figure className="lightbox-figure">
          {current && (
            // eslint-disable-next-line @next/next/no-img-element -- dimensions inconnues, plein format voulu
            <img src={current.src} alt={current.caption} />
          )}
          <figcaption>{current?.caption}</figcaption>
        </figure>
        {multi && (
          <button
            className="lightbox-nav lightbox-next"
            onClick={() => step(1)}
            aria-label="Image suivante"
          >
            <i className="fa-solid fa-chevron-right" aria-hidden="true" />
          </button>
        )}
      </div>
    </LightboxContext.Provider>
  );
}
