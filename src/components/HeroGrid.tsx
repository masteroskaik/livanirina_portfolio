"use client";

import { useEffect, useRef } from "react";

const SPACING = 46;
const RADIUS = 160;

/** Grille schématique en canvas, légèrement repoussée par le curseur. */
export function HeroGrid() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: -9999, y: -9999 };
    let w = 0;
    let h = 0;
    let cols = 0;
    let rows = 0;
    let raf = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.offsetWidth;
      h = canvas.offsetHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / SPACING) + 2;
      rows = Math.ceil(h / SPACING) + 2;
      if (reduce) draw();
    };

    const point = (i: number, j: number) => {
      const bx = i * SPACING;
      const by = j * SPACING;
      const dx = pointer.x - bx;
      const dy = pointer.y - by;
      const dist = Math.hypot(dx, dy);
      if (dist < RADIUS) {
        const force = (1 - dist / RADIUS) * 10;
        return { x: bx - (dx / (dist || 1)) * force, y: by - (dy / (dist || 1)) * force, near: true };
      }
      return { x: bx, y: by, near: false };
    };

    function draw() {
      ctx!.clearRect(0, 0, w, h);
      ctx!.strokeStyle = "rgba(154, 164, 184, 0.09)";
      ctx!.lineWidth = 1;
      ctx!.beginPath();
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const n = point(i, j);
          const r = point(i + 1, j);
          const d = point(i, j + 1);
          ctx!.moveTo(n.x, n.y);
          ctx!.lineTo(r.x, r.y);
          ctx!.moveTo(n.x, n.y);
          ctx!.lineTo(d.x, d.y);
        }
      }
      ctx!.stroke();

      ctx!.fillStyle = "rgba(57, 210, 192, 0.35)";
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const n = point(i, j);
          if (n.near) {
            ctx!.beginPath();
            ctx!.arc(n.x, n.y, 1.6, 0, Math.PI * 2);
            ctx!.fill();
          }
        }
      }
    }

    const loop = () => {
      draw();
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    };
    const onLeave = () => {
      pointer.x = pointer.y = -9999;
    };

    resize();
    window.addEventListener("resize", resize);
    host.addEventListener("mousemove", onMove);
    host.addEventListener("mouseleave", onLeave);
    if (reduce) draw();
    else loop();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      host.removeEventListener("mousemove", onMove);
      host.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return <canvas id="heroGrid" ref={ref} aria-hidden="true" />;
}
