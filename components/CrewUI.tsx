"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Lang } from "@/types/module";

export function Arrow({ back = false }: { back?: boolean }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"
      className={`shrink-0 ${back ? "rotate-180" : ""}`}>
      <path d="M3 10h13M11 4.5 16.5 10 11 15.5" />
    </svg>
  );
}

export const btnDark = "flex w-full items-center justify-between gap-4 bg-[#2d2926] px-5 py-[17px] text-lg font-medium text-white active:bg-black";
export const btnLine = "flex w-full items-center justify-between gap-4 px-5 py-[17px] text-lg font-medium shadow-[inset_0_0_0_1.5px_#2d2926] active:bg-[#f1f0ee]";
export const rowText = "flex min-h-[62px] w-full items-center justify-between gap-4 py-3 text-left text-[21px] leading-tight font-medium tracking-[-0.01em]";

export function TopBar({ left, right }: { left: React.ReactNode; right: React.ReactNode }) {
  return (
    <header className="mx-auto grid w-full max-w-xl grid-cols-[1fr_auto_1fr] items-center px-6 py-2 text-[15px] font-medium">
      <div>{left}</div>
      <Link href="/" aria-label="DTEC Training">
        <Image src="/images/dtec30-on-light.svg" alt="DTEC 30 Years" width={121} height={30} priority />
      </Link>
      <div className="justify-self-end">{right}</div>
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

export function BackLink({ href = "/", children }: { href?: string; children: React.ReactNode }) {
  return <Link href={href} className="-ml-1 inline-flex items-center gap-1.5 py-3"><Arrow back /> {children}</Link>;
}

export function EmailForm({ lang, onSave, onSkip }: { lang: Lang; onSave: (email: string) => void; onSkip?: () => void }) {
  const [draft, setDraft] = useState("");
  const es = lang === "es";
  return (
    <form onSubmit={(e) => { e.preventDefault(); onSave(draft); }}>
      <label htmlFor="crew-email" className="block text-[34px] leading-[1.08] font-semibold tracking-[-0.02em]">
        {es ? "¿Cuál es tu correo?" : "What’s your email?"}
      </label>
      <p className="mt-2 mb-6">{es ? "Así guardamos tus capacitaciones." : "It keeps track of your trainings."}</p>
      <input id="crew-email" type="email" required autoComplete="email" inputMode="email" value={draft}
        onChange={(e) => setDraft(e.target.value)} placeholder={es ? "tu@correo.com" : "you@email.com"}
        className="w-full rounded-none bg-white px-5 py-4 text-lg text-[#2d2926] outline-none placeholder:text-[#6b6763] focus:ring-2 focus:ring-[#2d2926]" />
      <button type="submit" className="mt-2 flex w-full items-center justify-between bg-[#2d2926] px-5 py-[17px] text-lg font-medium text-white active:bg-black">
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
