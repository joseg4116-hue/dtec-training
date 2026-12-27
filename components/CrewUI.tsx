"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Lang } from "@/types/module";

export function Arrow({ back = false }: { back?: boolean }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"
      className={`arrow shrink-0 ${back ? "rotate-180" : ""}`}>
      <path d="M3 10h13M11 4.5 16.5 10 11 15.5" />
    </svg>
  );
}

export const btnDark = "press flex w-full items-center justify-between gap-4 bg-btn px-5 py-[17px] text-lg font-medium text-btn-ink active:bg-btn-press";
export const btnLine = "press flex w-full items-center justify-between gap-4 px-5 py-[17px] text-lg font-medium shadow-[inset_0_0_0_1.5px_var(--ink)] active:bg-tint";
export const rowText = "press flex min-h-[62px] w-full items-center justify-between gap-4 py-3 text-left text-[21px] leading-tight font-medium tracking-[-0.01em]";

/** Light haptic tap on phones that support it (Android). Silent elsewhere. */
export function buzz(pattern: number | number[] = 8) {
  if (typeof navigator === "undefined" || !navigator.vibrate) return;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
  try { navigator.vibrate(pattern); } catch {}
}

/** Number that counts up from 0 to `to` on mount. Writes to the DOM directly, no re-renders. */
export function CountUp({ to, ms = 900 }: { to: number; ms?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || to === 0 || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0; const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / ms);
      el.textContent = String(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    el.textContent = "0"; raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); el.textContent = String(to); };
  }, [to, ms]);
  return <span ref={ref}>{to}</span>;
}

export function TopBar({ left, right }: { left: React.ReactNode; right: React.ReactNode }) {
  return (
    <header className="bg-band">
      <div className="mx-auto grid w-full max-w-xl grid-cols-[1fr_auto_1fr] items-center px-6 py-2 text-[15px] font-medium">
      <div>{left}</div>
      <Link href="/" aria-label="DTEC Training">
        <Image src="/images/dtec30-compact-on-dark.svg" alt="DTEC 30 Years" width={121} height={30} priority />
      </Link>
      <div className="justify-self-end">{right}</div>
      </div>
    </header>
  );
}

export function LangButton({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  const other = lang === "en" ? "es" : "en";
  return (
    <button type="button" lang={other} onClick={() => setLang(other)} className="-mr-2 px-2 py-3">
      {other === "es" ? "Español" : "English"}
    </button>
  );
}

/** Light/dark switch. The choice is kept on the device and applied before first paint in app/layout.tsx. */
export function ThemeSwitch({ lang }: { lang: Lang }) {
  const [dark, setDark] = useState(false);
  useEffect(() => { setDark(document.documentElement.dataset.theme === "dark"); }, []);
  function toggle() {
    const on = !dark;
    setDark(on);
    document.documentElement.dataset.theme = on ? "dark" : "light";
    try { localStorage.setItem("dtec_theme", on ? "dark" : "light"); } catch {}
    buzz();
  }
  return (
    <button type="button" role="switch" aria-checked={dark} onClick={toggle} className={rowText}>
      {lang === "es" ? "Modo oscuro" : "Dark mode"}
      <span aria-hidden="true" className={`flex h-7 w-12 shrink-0 p-1 transition-colors ${dark ? "justify-end bg-accent" : "bg-faint"}`}>
        <span className={`h-5 w-5 ${dark ? "bg-band" : "bg-paper"}`} />
      </span>
    </button>
  );
}

export function BackLink({ href = "/", children }: { href?: string; children: React.ReactNode }) {
  return <Link href={href} className="-ml-1 inline-flex items-center gap-1.5 py-3"><Arrow back /> {children}</Link>;
}

export function EmailForm({ lang, onSave, onSkip }: { lang: Lang; onSave: (email: string) => void; onSkip?: () => void }) {
  const [draft, setDraft] = useState("");
  const es = lang === "es";
  return (
    <form className="reveal" onSubmit={(e) => { e.preventDefault(); onSave(draft); }}>
      <label htmlFor="crew-email" className="block text-[34px] leading-[1.08] font-semibold tracking-[-0.02em]">
        {es ? "¿Cuál es tu correo?" : "What’s your email?"}
      </label>
      <p className="mt-2 mb-6">{es ? "Así guardamos tus capacitaciones." : "It keeps track of your trainings."}</p>
      <input id="crew-email" type="email" required autoComplete="email" inputMode="email" value={draft}
        onChange={(e) => setDraft(e.target.value)} placeholder={es ? "tu@correo.com" : "you@email.com"}
        className="on-light w-full rounded-none bg-paper px-5 py-4 text-lg text-ink outline-none placeholder:text-muted focus:ring-3 focus:ring-accent" />
      <button type="submit" className="press mt-2 flex w-full items-center justify-between bg-btn px-5 py-[17px] text-lg font-medium text-btn-ink active:bg-btn-press">
        {es ? "Continuar" : "Continue"} <Arrow />
      </button>
      {onSkip && (
        <button type="button" onClick={onSkip} className="mt-2 w-full py-3 text-base font-medium">
          {es ? "Ahora no" : "Not now"}
        </button>
      )}
    </form>
  );
}
