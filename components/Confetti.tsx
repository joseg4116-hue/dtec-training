"use client";
import { useEffect, useRef } from "react";

const COLORS = ["#C9B10A", "#E8D44D", "#FFFFFF", "#8A7A08", "#B8B0A8", "#4CAF50"];

type P = { x: number; y: number; vx: number; vy: number; r: number; w: number; h: number; c: string; spin: number; life: number };

/** One-shot confetti burst. Renders nothing for users who prefer reduced motion. */
export default function Confetti({ fire }: { fire: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!fire) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = ref.current; if (!canvas) return;
    const g = canvas.getContext("2d"); if (!g) return;
    const dpr = window.devicePixelRatio || 1;
    const W = window.innerWidth, H = window.innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    g.scale(dpr, dpr);

    const parts: P[] = [];
    const burst = (ox: number, dir: number) => {
      for (let i = 0; i < 90; i++) {
        const angle = (-Math.PI / 2) + dir * (0.25 + Math.random() * 0.6);
        const speed = 9 + Math.random() * 9;
        parts.push({
          x: ox, y: H * 0.85,
          vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
          r: Math.random() * Math.PI, w: 6 + Math.random() * 6, h: 3 + Math.random() * 5,
          c: COLORS[(Math.random() * COLORS.length) | 0], spin: (Math.random() - 0.5) * 0.4, life: 0,
        });
      }
    };
    burst(W * 0.1, 1); burst(W * 0.9, -1);

    let raf = 0;
    const step = () => {
      g.clearRect(0, 0, W, H);
      let alive = 0;
      for (const p of parts) {
        p.life++;
        p.vy += 0.28; p.vx *= 0.985; p.vy *= 0.985;
        p.x += p.vx; p.y += p.vy; p.r += p.spin;
        if (p.y < H + 20 && p.life < 260) {
          alive++;
          g.save(); g.translate(p.x, p.y); g.rotate(p.r);
          g.globalAlpha = Math.max(0, 1 - p.life / 260);
          g.fillStyle = p.c; g.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.r * 2)));
          g.restore();
        }
      }
      if (alive) raf = requestAnimationFrame(step);
      else g.clearRect(0, 0, W, H);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [fire]);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-50" style={{ width: "100vw", height: "100vh" }} />;
}
