"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const HOLD_MS = 3500;
const FADE_MS = 500;

export default function IntroSplash() {
  const [phase, setPhase] = useState<"visible" | "fading" | "done">("visible");

  useEffect(() => {
    const fadeTimer = setTimeout(() => setPhase("fading"), HOLD_MS);
    const doneTimer = setTimeout(() => setPhase("done"), HOLD_MS + FADE_MS);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      aria-hidden="true"
      className={`intro-splash ${phase === "fading" ? "intro-splash-fade" : ""}`}
    >
      <Image
        src="/images/dtec30-full-on-dark-animated.svg"
        alt=""
        width={340}
        height={107}
        priority
        className="intro-splash-logo"
      />
    </div>
  );
}
