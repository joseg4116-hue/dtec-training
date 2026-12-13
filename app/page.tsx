"use client";
import { modules } from "@/data/modules";
import { CATEGORIES } from "@/lib/progress";
import ProgressPanel from "@/components/ProgressPanel";
import { Category } from "@/types/module";
import Link from "next/link";
import Image from "next/image";
import { BookOpen, Globe, ClipboardList, CheckCircle, ChevronDown, FileText, Signpost, TrendingUp } from "lucide-react";
import { useState, useEffect, useRef } from "react";

const EMAIL_KEY = "dtec_email";

const C = {
  charcoal:   "#2D2926",
  yellow:     "#C9B10A",
  lightGray:  "#EBEBEB",
  textDark:   "#1E1B18",
  textMuted:  "#5A5550",
  textLight:  "#FFFFFF",
  textSubtle: "#B8B0A8",
};


export default function Home() {
  const [email, setEmail]       = useState("");
  const [draft, setDraft]       = useState("");
  const [editing, setEditing]   = useState(false);
  const [passed, setPassed]     = useState<Record<string, boolean>>({});
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [progressOpen, setProgressOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  function toggleCategory(key: string) {
    setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  function openCategory(key: Category) {
    setExpanded((prev) => ({ ...prev, [key]: true }));
    // Wait for the section to finish opening, or the page is too short to scroll it to the top.
    setTimeout(() => document.getElementById(`cat-${key}`)?.scrollIntoView({ behavior: "smooth", block: "start" }), 320);
  }

  useEffect(() => {
    const saved = localStorage.getItem(EMAIL_KEY) ?? "";
    setEmail(saved);
    setDraft(saved);
    if (saved) loadProgress(saved);
  }, []);

  async function loadProgress(e: string) {
    if (!e) { setPassed({}); return; }
    try {
      const res  = await fetch(`/api/results?email=${encodeURIComponent(e)}`);
      const json = await res.json();
      const ids  = new Set<string>(json.passed ?? []);
      const result: Record<string, boolean> = {};
      modules.forEach((m) => { result[m.id] = ids.has(m.id); });
      result["driver-training"] = ids.has("driver-training");
      setPassed(result);
    } catch {
      setPassed({});
    }
  }

  function saveEmail(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = draft.trim().toLowerCase();
    if (!trimmed) return;
    localStorage.setItem(EMAIL_KEY, trimmed);
    setEmail(trimmed);
    setEditing(false);
    loadProgress(trimmed);
  }

  function startEdit() {
    setDraft(email);
    setEditing(true);
    setTimeout(() => inputRef.current?.focus(), 50);
  }

  return (
    <main className="min-h-screen" style={{ background: C.lightGray, fontFamily: "Calibri, 'Trebuchet MS', Arial, sans-serif" }}>

      <header style={{ background: C.charcoal }} className="px-6 py-5">
        <h1 className="sr-only">DTEC Training</h1>
        <a href="https://trustdtec.com" target="_blank" rel="noopener noreferrer" className="block w-fit mx-auto">
          <Image
            src="/images/dtec30-compact-on-dark.svg"
            alt="DTEC 30 Years"
            width={190}
            height={47}
            priority
          />
        </a>
      </header>

      {/* Email progress banner */}
      <div style={{ background: "#3A3530" }} className="px-6 py-3">
        <div className="max-w-2xl mx-auto">
          {!email && (
            <p className="text-xs mb-2" style={{ color: C.textSubtle }}>
              Enter your email to save your progress · Escribe tu correo para guardar tu progreso
            </p>
          )}
          {editing || !email ? (
            <form onSubmit={saveEmail} className="flex items-center gap-2">
              <input
                ref={inputRef}
                type="email"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="your@email.com"
                required
                className="flex-1 px-3 py-1.5 rounded-lg text-sm outline-none border border-transparent focus:border-[#C9B10A]"
                style={{ background: "#2D2926", color: C.textLight, fontFamily: "Calibri, sans-serif" }}
              />
              <button type="submit"
                disabled={!draft.trim()}
                className="px-4 py-1.5 rounded-lg text-sm font-medium disabled:opacity-40 transition-transform duration-150 active:scale-95"
                style={{ background: C.yellow, color: C.charcoal }}>
                Save
              </button>
              {email && (
                <button type="button" onClick={() => setEditing(false)}
                  className="text-xs px-2 py-1.5 rounded-lg"
                  style={{ color: C.textSubtle }}>
                  Cancel
                </button>
              )}
            </form>
          ) : (
            <div className="flex items-center justify-between">
              <span className="text-xs" style={{ color: C.textSubtle }}>
                Tracking progress for{" "}
                <span style={{ color: C.textLight }}>{email}</span>
              </span>
              <button onClick={startEdit}
                className="text-xs underline"
                style={{ color: C.textSubtle }}>
                Change
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-6 py-8 space-y-4">
        {/* My Progress: closed until the user chooses to look at it */}
        <div className="fade-up-enter rounded-2xl overflow-hidden shadow-sm" style={{ background: C.charcoal, animationDuration: "0.6s" }}>
          <button type="button" onClick={() => setProgressOpen((o) => !o)} aria-expanded={progressOpen}
            className="w-full flex items-center justify-between px-6 py-4 transition-transform duration-150 active:scale-[0.99]">
            <span className="flex items-center gap-2.5 font-bold text-left max-[359px]:text-sm" style={{ color: C.yellow, fontFamily: "Georgia, serif" }}>
              <TrendingUp size={18} /> My Progress · Mi Progreso
            </span>
            <ChevronDown size={18}
              className="transition-transform duration-200 shrink-0"
              style={{ color: C.yellow, transform: progressOpen ? "rotate(180deg)" : "rotate(0deg)" }} />
          </button>
          <div className={`accordion ${progressOpen ? "accordion-open" : ""}`}>
            <div>
              {progressOpen && (email ? (
                <ProgressPanel passed={new Set(Object.keys(passed).filter((k) => passed[k]))} onOpenCategory={openCategory} />
              ) : (
                <div className="px-6 pb-5">
                  <p className="text-sm" style={{ color: C.textSubtle }}>
                    Enter your email to see your progress.<br />Escribe tu correo para ver tu progreso.
                  </p>
                  <button type="button" onClick={() => inputRef.current?.focus()}
                    className="mt-3 px-4 py-2 rounded-lg text-sm font-bold transition-transform duration-150 active:scale-95"
                    style={{ background: C.yellow, color: C.charcoal }}>
                    Enter email · Escribir correo
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
        {CATEGORIES.map((cat, ci) => {
          const isOpen = !!expanded[cat.key];
          const isEmpty = cat.visible.length === 0 && cat.comingSoon.length === 0 && cat.key !== "advanced";

          return (
            <div key={cat.key} id={`cat-${cat.key}`} className="fade-up-enter scroll-mt-4 rounded-2xl overflow-hidden shadow-sm"
              style={{ background: C.textLight, border: `1px solid #D0CECA`, animationDuration: "0.6s", animationDelay: `${(ci + 1) * 160}ms` }}>

              <button type="button" onClick={() => toggleCategory(cat.key)}
                className="w-full flex items-center justify-between px-6 py-4 transition-transform duration-150 active:scale-[0.99]"
                style={{ background: C.charcoal }}>
                <span className="font-bold" style={{ color: C.textLight, fontFamily: "Georgia, serif" }}>
                  {cat.label}
                </span>
                <ChevronDown size={18}
                  className="transition-transform duration-200"
                  style={{ color: C.yellow, transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }} />
              </button>

              <div className={`accordion ${isOpen ? "accordion-open" : ""}`}>
                <div>
                <div className="p-3 space-y-4 sm:p-6 sm:space-y-6" style={{ background: C.lightGray }}>
                  {isEmpty && (
                    <p className="text-sm text-center py-4" style={{ color: C.textMuted }}>
                      New training modules coming soon.
                    </p>
                  )}
                  {cat.visible.map((num) => {
                    const versions = modules.filter((m) => m.moduleNum === num && m.category === cat.key);
                    const en = versions.find((m) => m.lang === "en");
                    const es = versions.find((m) => m.lang === "es");
                    const enPassed = en ? passed[en.id] : false;
                    const esPassed = es ? passed[es.id] : false;
                    const anyPassed = enPassed || esPassed;

                    return (
                      <div key={num} className="rounded-2xl overflow-hidden shadow-sm"
                        style={{ background: C.textLight, border: `1px solid #D0CECA` }}>

                        <div className="px-4 sm:px-6 py-4 flex items-center gap-3"
                          style={{ borderBottom: `3px solid ${C.yellow}` }}>
                          <div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm shrink-0"
                            style={{ background: C.charcoal, color: C.yellow, fontFamily: "Georgia, serif" }}>
                            {String(num).padStart(2, "0")}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h2 className="font-bold leading-snug" style={{ color: C.textDark, fontFamily: "Georgia, serif" }}>
                              {en?.title ?? es?.title}
                            </h2>
                            <p className="text-xs" style={{ color: C.textMuted }}>{en?.subtitle ?? es?.subtitle}</p>
                          </div>
                          {anyPassed && (
                            <span className="pop-in-enter flex items-center gap-1 text-xs font-bold p-1.5 sm:px-2.5 sm:py-1 rounded-full shrink-0"
                              style={{ background: "#f0f7ee", color: "#2d6a2d" }}>
                              <CheckCircle size={14} /> <span className="sr-only sm:not-sr-only">Passed</span>
                            </span>
                          )}
                        </div>

                        <div className="px-4 sm:px-6 pt-4 pb-3 grid grid-cols-2 gap-2 sm:gap-3">
                          {en && (
                            <Link href={`/modules/${en.id}/lesson`}
                              className="flex items-center justify-center gap-2 px-2 py-2.5 rounded-xl text-sm text-center leading-tight font-medium max-[359px]:[&>svg]:hidden [&>svg]:shrink-0 hover:opacity-90 transition-all duration-150 active:scale-[0.97]"
                              style={{ background: C.charcoal, color: C.textLight }}>
                              <BookOpen size={15} />
                              {enPassed ? "Review EN" : "Start English"}
                            </Link>
                          )}
                          {es && (
                            <Link href={`/modules/${es.id}/lesson`}
                              className="flex items-center justify-center gap-2 px-2 py-2.5 rounded-xl text-sm text-center leading-tight font-medium max-[359px]:[&>svg]:hidden [&>svg]:shrink-0 hover:opacity-90 transition-all duration-150 active:scale-[0.97]"
                              style={{ background: C.charcoal, color: C.yellow }}>
                              <Globe size={15} />
                              {esPassed ? "Repasar ES" : "Iniciar Español"}
                            </Link>
                          )}
                        </div>

                        <div className="px-4 sm:px-6 pb-4 sm:pb-5 grid grid-cols-2 gap-2 sm:gap-3 border-t pt-3"
                          style={{ borderColor: "#E8E5E2" }}>
                          {en && (
                            <Link href={`/modules/${en.id}/quiz`}
                              className="flex items-center justify-center gap-2 px-2 py-2.5 rounded-xl text-sm text-center leading-tight font-medium max-[359px]:[&>svg]:hidden [&>svg]:shrink-0 hover:opacity-90 transition-all duration-150 active:scale-[0.97]"
                              style={{
                                background: enPassed ? "#e8f5e9" : C.yellow,
                                color: enPassed ? "#2d6a2d" : C.charcoal,
                                border: enPassed ? "1.5px solid #a5d6a7" : "none",
                              }}>
                              {enPassed ? <CheckCircle size={15} /> : <ClipboardList size={15} />}
                              {enPassed ? "Passed (EN)" : "Quiz English"}
                            </Link>
                          )}
                          {es && (
                            <Link href={`/modules/${es.id}/quiz`}
                              className="flex items-center justify-center gap-2 px-2 py-2.5 rounded-xl text-sm text-center leading-tight font-medium max-[359px]:[&>svg]:hidden [&>svg]:shrink-0 hover:opacity-90 transition-all duration-150 active:scale-[0.97]"
                              style={{
                                background: esPassed ? "#e8f5e9" : C.yellow,
                                color: esPassed ? "#2d6a2d" : C.charcoal,
                                border: esPassed ? "1.5px solid #a5d6a7" : "none",
                              }}>
                              {esPassed ? <CheckCircle size={15} /> : <ClipboardList size={15} />}
                              {esPassed ? "Aprobado (ES)" : "Examen ES"}
                            </Link>
                          )}
                        </div>

                      </div>
                    );
                  })}
                  {cat.key === "welcome" && (
                    <div className="rounded-2xl overflow-hidden shadow-sm"
                      style={{ background: C.textLight, border: `1px solid #D0CECA` }}>

                      <div className="px-4 sm:px-6 py-4 flex items-center gap-3"
                        style={{ borderBottom: `3px solid ${C.yellow}` }}>
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                          style={{ background: C.charcoal, color: C.yellow }}>
                          <FileText size={18} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h2 className="font-bold leading-snug" style={{ color: C.textDark, fontFamily: "Georgia, serif" }}>
                            Employee Handbook
                          </h2>
                          <p className="text-xs" style={{ color: C.textMuted }}>Policies, PTO, benefits — searchable reference</p>
                        </div>
                      </div>

                      <div className="px-4 sm:px-6 pt-4 pb-4 sm:pb-5 grid grid-cols-2 gap-2 sm:gap-3">
                        <Link href="/handbook"
                          className="flex items-center justify-center gap-2 px-2 py-2.5 rounded-xl text-sm text-center leading-tight font-medium max-[359px]:[&>svg]:hidden [&>svg]:shrink-0 hover:opacity-90 transition-all duration-150 active:scale-[0.97]"
                          style={{ background: C.charcoal, color: C.textLight }}>
                          <BookOpen size={15} />
                          Open English
                        </Link>
                        <Link href="/handbook#es"
                          className="flex items-center justify-center gap-2 px-2 py-2.5 rounded-xl text-sm text-center leading-tight font-medium max-[359px]:[&>svg]:hidden [&>svg]:shrink-0 hover:opacity-90 transition-all duration-150 active:scale-[0.97]"
                          style={{ background: C.charcoal, color: C.yellow }}>
                          <Globe size={15} />
                          Abrir Español
                        </Link>
                      </div>
                    </div>
                  )}
                  {cat.key === "advanced" && (() => {
                    const driverTrainingPassed = !!passed["driver-training"];
                    return (
                    <div className="rounded-2xl overflow-hidden shadow-sm"
                      style={{ background: C.textLight, border: `1px solid #D0CECA` }}>

                      <div className="px-4 sm:px-6 py-4 flex items-center gap-3"
                        style={{ borderBottom: `3px solid ${C.yellow}` }}>
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                          style={{ background: C.charcoal, color: C.yellow }}>
                          <Signpost size={18} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h2 className="font-bold leading-snug" style={{ color: C.textDark, fontFamily: "Georgia, serif" }}>
                            Driver Training
                          </h2>
                          <p className="text-xs" style={{ color: C.textMuted }}>CO Road Signs — flashcards & practice test (EN/ES)</p>
                        </div>
                        {driverTrainingPassed && (
                          <span className="pop-in-enter flex items-center gap-1 text-xs font-bold p-1.5 sm:px-2.5 sm:py-1 rounded-full shrink-0"
                            style={{ background: "#f0f7ee", color: "#2d6a2d" }}>
                            <CheckCircle size={14} /> <span className="sr-only sm:not-sr-only">Passed</span>
                          </span>
                        )}
                      </div>

                      <div className="px-4 sm:px-6 pt-4 pb-4 sm:pb-5">
                        <a href="/driver-training.html"
                          className="flex items-center justify-center gap-2 px-2 py-2.5 rounded-xl text-sm text-center leading-tight font-medium max-[359px]:[&>svg]:hidden [&>svg]:shrink-0 hover:opacity-90 transition-all duration-150 active:scale-[0.97]"
                          style={{ background: C.charcoal, color: C.textLight }}>
                          <BookOpen size={15} />
                          {driverTrainingPassed ? "Review Driver Training" : "Open Driver Training"}
                        </a>
                      </div>
                    </div>
                    );
                  })()}
                  {cat.comingSoon.map((num) => {
                    const versions = modules.filter((m) => m.moduleNum === num && m.category === cat.key);
                    const en = versions.find((m) => m.lang === "en");
                    const es = versions.find((m) => m.lang === "es");

                    return (
                      <div key={`cs-${num}`} className="rounded-2xl overflow-hidden shadow-sm"
                        style={{ background: "#F7F6F5", border: `1px solid #D0CECA`, opacity: 0.75 }}>

                        <div className="px-4 sm:px-6 py-4 flex items-center gap-3"
                          style={{ borderBottom: `3px solid #D0CECA` }}>
                          <div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm shrink-0"
                            style={{ background: "#9A9590", color: "#FFFFFF", fontFamily: "Georgia, serif" }}>
                            {String(num).padStart(2, "0")}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h2 className="font-bold leading-snug" style={{ color: C.textMuted, fontFamily: "Georgia, serif" }}>
                              {en?.title ?? es?.title}
                            </h2>
                            <p className="text-xs" style={{ color: C.textSubtle }}>{en?.subtitle ?? es?.subtitle}</p>
                          </div>
                        </div>

                        <div className="px-4 sm:px-6 pt-4 pb-3 grid grid-cols-2 gap-2 sm:gap-3">
                          <div className="flex items-center justify-center gap-2 px-2 py-2.5 rounded-xl text-sm text-center leading-tight font-medium max-[359px]:[&>svg]:hidden [&>svg]:shrink-0 cursor-not-allowed"
                            style={{ background: "#DEDBD8", color: "#9A9590" }}>
                            <BookOpen size={15} />
                            Start English
                          </div>
                          <div className="flex items-center justify-center gap-2 px-2 py-2.5 rounded-xl text-sm text-center leading-tight font-medium max-[359px]:[&>svg]:hidden [&>svg]:shrink-0 cursor-not-allowed"
                            style={{ background: "#DEDBD8", color: "#9A9590" }}>
                            <Globe size={15} />
                            Iniciar Español
                          </div>
                        </div>

                        <div className="px-4 sm:px-6 pb-4 sm:pb-5 grid grid-cols-2 gap-2 sm:gap-3 border-t pt-3"
                          style={{ borderColor: "#E8E5E2" }}>
                          <div className="flex items-center justify-center gap-2 px-2 py-2.5 rounded-xl text-sm text-center leading-tight font-medium max-[359px]:[&>svg]:hidden [&>svg]:shrink-0 cursor-not-allowed"
                            style={{ background: "#DEDBD8", color: "#9A9590" }}>
                            <ClipboardList size={15} />
                            Quiz English
                          </div>
                          <div className="flex items-center justify-center gap-2 px-2 py-2.5 rounded-xl text-sm text-center leading-tight font-medium max-[359px]:[&>svg]:hidden [&>svg]:shrink-0 cursor-not-allowed"
                            style={{ background: "#DEDBD8", color: "#9A9590" }}>
                            <ClipboardList size={15} />
                            Examen ES
                          </div>
                        </div>

                      </div>
                    );
                  })}
                </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <footer className="text-center py-8 text-xs" style={{ color: C.textMuted }}>
        DTEC — Colorado Erosion Control & Stormwater Management
      </footer>
    </main>
  );
}
