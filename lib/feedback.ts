"use client";
// Sound + vibration feedback. Sounds are synthesized with Web Audio (no files to load).
import { useEffect, useState } from "react";

const MUTE_KEY = "dtec_muted";
let ctx: AudioContext | null = null;

function isMuted(): boolean {
  try { return localStorage.getItem(MUTE_KEY) === "1"; } catch { return false; }
}

function audio(): AudioContext | null {
  if (typeof window === "undefined") return null;
  try {
    if (!ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  } catch { return null; }
}

function tone(freq: number, start: number, dur: number, type: OscillatorType = "sine", vol = 0.18) {
  const a = audio(); if (!a) return;
  const t0 = a.currentTime + start;
  const osc = a.createOscillator();
  const gain = a.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(gain).connect(a.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

function vibrate(pattern: number | number[]) {
  try { navigator.vibrate?.(pattern); } catch { /* not supported */ }
}

export const feedback = {
  correct() {
    vibrate(20);
    if (isMuted()) return;
    tone(880, 0, 0.12); tone(1320, 0.09, 0.2);
  },
  wrong() {
    vibrate([60, 40, 60]);
    if (isMuted()) return;
    tone(220, 0, 0.18, "square", 0.08); tone(160, 0.14, 0.24, "square", 0.08);
  },
  pass() {
    vibrate([30, 50, 30, 50, 80]);
    if (isMuted()) return;
    [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.11, i === 3 ? 0.45 : 0.16, "triangle", 0.2));
  },
  tap() {
    if (isMuted()) return;
    tone(600, 0, 0.05, "sine", 0.06);
  },
};

export function useMuted(): [boolean, () => void] {
  const [muted, setMuted] = useState(false);
  useEffect(() => { setMuted(isMuted()); }, []);
  const toggle = () => {
    const next = !muted;
    setMuted(next);
    try { localStorage.setItem(MUTE_KEY, next ? "1" : "0"); } catch { /* ignore */ }
    if (!next) feedback.tap();
  };
  return [muted, toggle];
}
