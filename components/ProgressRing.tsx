"use client";
import { useEffect, useState } from "react";

/** Animated circular progress ring. `value` is 0–1. Children render in the center. */
export default function ProgressRing({
  value, size = 120, stroke = 10, color = "#C9B10A", track = "rgba(255,255,255,0.12)", delay = 150, children,
}: {
  value: number; size?: number; stroke?: number; color?: string; track?: string; delay?: number; children?: React.ReactNode;
}) {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setShown(Math.max(0, Math.min(1, value))), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={track} strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={c * (1 - shown)}
          style={{ transition: "stroke-dashoffset 1.1s cubic-bezier(0.22, 1, 0.36, 1)" }} />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">{children}</div>
    </div>
  );
}
