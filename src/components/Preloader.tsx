"use client";

import { useEffect, useState } from "react";
import { site } from "@/data/site";

export function Preloader() {
  const [done, setDone] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let t: number | undefined;
    const hide = () => {
      t = window.setTimeout(() => setDone(true), reduce ? 0 : 500);
    };
    if (document.readyState === "complete") hide();
    else window.addEventListener("load", hide, { once: true });
    return () => {
      window.removeEventListener("load", hide);
      window.clearTimeout(t);
    };
  }, []);

  useEffect(() => {
    if (!done) return;
    const t = window.setTimeout(() => setRemoved(true), 800);
    return () => window.clearTimeout(t);
  }, [done]);

  if (removed) return null;

  return (
    <div id="preloader" className={done ? "done" : undefined} aria-hidden="true">
      <div className="preloader-mark">
        <span>{site.initials}</span>
        <div className="preloader-bar">
          <div className="preloader-fill" />
        </div>
      </div>
    </div>
  );
}
