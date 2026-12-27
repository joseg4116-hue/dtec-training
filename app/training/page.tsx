"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Arrow, BackLink, btnDark, buzz, EmailForm, LangButton, rowText, ThemeSwitch, TopBar } from "@/components/CrewUI";
import FocusArea from "@/components/Focus";
import { listTrainings, SECTIONS } from "@/lib/trainings";
import { useCrew } from "@/lib/useCrew";

const SKIP_KEY = "dtec_email_skip";
const OPEN_KEY = "dtec_open_sections";

const row = rowText.replace("text-[21px]", "text-[19px]");

export default function Home() {
  const { lang, setLang, email, setEmail, passed, ready } = useCrew();
  const [skipped, setSkipped] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  // Sections the user opened or closed. Until they touch one, the section with the next training is open.
  const [sections, setSections] = useState<string[] | null>(null);
  const es = lang === "es";
  const trainings = listTrainings(lang, passed);
  const next = trainings.find((t) => !t.passed);
  const longest = Math.max(...(next?.name ?? "").split(" ").map((w) => w.length));

  useEffect(() => {
    setSkipped(localStorage.getItem(SKIP_KEY) === "1");
    try { setSections(JSON.parse(sessionStorage.getItem(OPEN_KEY) ?? "null")); } catch {}
  }, []);

  const [leader, setLeader] = useState("");
  useEffect(() => {
    fetch("/api/leaderboard?period=month").then((r) => r.json()).then((j) => setLeader(j.rows?.[0]?.name ?? "")).catch(() => {});
  }, []);
  const month = new Date().toLocaleDateString(es ? "es-US" : "en-US", { month: "long" });

  const shown = sections ?? (ready && next ? [next.category] : []);
  function toggleSection(key: string) {
    const now = shown.includes(key) ? shown.filter((k) => k !== key) : [...shown, key];
    buzz();
    setSections(now);
    try { sessionStorage.setItem(OPEN_KEY, JSON.stringify(now)); } catch {}
  }

  return (
    <div className="crew-ui flex flex-col">
      <TopBar right={<LangButton lang={lang} setLang={setLang} />}
        left={<BackLink href="/">{es ? "Inicio" : "Home"}</BackLink>} />

      <FocusArea className="flex-1">
      <div data-focus className="hero bg-band">
        <div className="focus-body mx-auto flex min-h-[296px] max-w-xl flex-col justify-between px-6 pt-7 pb-6" aria-busy={!ready}>
          {!ready ? null : !email && !skipped ? (
            <EmailForm lang={lang} onSave={setEmail} onSkip={() => { localStorage.setItem(SKIP_KEY, "1"); setSkipped(true); }} />
          ) : next ? (
            <>
              <div>
                <p className="reveal flex justify-between text-[15px] font-medium text-accent">
                  {es ? "Sigue" : "Up next"}
                  <Link href="/progress" className="-my-3 -mr-2 px-2 py-3 text-ink underline underline-offset-4">{es ? "Mi progreso" : "My progress"}</Link>
                </p>
                <h1 style={{ "--i": 1 } as React.CSSProperties} className={`reveal mt-1 mb-9 max-w-[9em] leading-none font-semibold tracking-[-0.025em] ${longest > 10 ? "text-[44px]" : "text-[56px]"}`}>
                  {next.name}
                </h1>
              </div>
              <a href={next.lesson} style={{ "--i": 2 } as React.CSSProperties} className={`reveal ${btnDark}`}>
                {es ? "Empezar lección" : "Start lesson"} <Arrow />
              </a>
            </>
          ) : (
            <>
            <Link href="/progress" className="-my-3 -mr-2 self-end px-2 py-3 text-[15px] font-medium underline underline-offset-4">{es ? "Mi progreso" : "My progress"}</Link>
            <h1 className="reveal my-auto text-[56px] leading-none font-semibold tracking-[-0.025em]">{es ? "Todo listo." : "All done."}</h1>
            </>
          )}
        </div>
      </div>

      <div className="mx-auto w-full max-w-xl px-6 pt-4 pb-12">
        <div data-focus className="border-b border-line"><Link href="/leaderboard" className="press flex min-h-[92px] items-center justify-between gap-4 py-4">
          <span>
            <span className="focus-title block text-[30px] leading-none font-semibold tracking-[-0.02em]">{es ? "Tabla de líderes" : "Leaderboard"}</span>
            <span className="focus-dim mt-1.5 block text-[15px] text-muted">
              {leader ? (es ? `${leader} va primero en ${month}` : `${leader} leads ${month}`) : es ? "Mira cómo va el equipo" : "See how the crew is doing"}
            </span>
          </span>
          <Arrow />
        </Link></div>
        {SECTIONS.map((s) => {
          const shows = shown.includes(s.key);
          return (
          <section key={s.key} data-focus className="border-b border-line last:border-0">
            <h2>
              <button type="button" aria-expanded={shows} aria-controls={`section-${s.key}`} onClick={() => toggleSection(s.key)}
                className="press flex min-h-[80px] w-full items-center justify-between gap-4 text-left text-[30px] leading-none font-semibold tracking-[-0.02em]">
                <span className="focus-title">{s.name[lang]}</span>
                <span aria-hidden="true" className="plus relative -mr-1 h-7 w-7 shrink-0" />
              </button>
            </h2>
            <div id={`section-${s.key}`} className={`accordion ${shows ? "accordion-open" : ""}`} inert={!shows}><div>
            <ul className="focus-dim pb-5">
              {s.key === "welcome" && (
                <li className="rise border-t border-line">
                  <a href={`/modules/orientation-${lang}/lesson`} className={row}>
                    {es ? "Orientación" : "New Hire Orientation"} <Arrow />
                  </a>
                </li>
              )}
              {trainings.filter((t) => t.category === s.key).map((t, i) => {
                const isOpen = open === t.id;
                return (
                  <li key={t.id} style={{ "--i": i + 1 } as React.CSSProperties} className={`rise row-rule ${isOpen ? "border-t-2 border-ink" : "border-t border-line"}`}>
                    <button type="button" aria-expanded={isOpen} onClick={() => { buzz(); setOpen(isOpen ? null : t.id); }}
                      className={`${row} ${t.passed && !isOpen ? "text-muted" : ""}`}>
                      {t.name}
                      {t.passed && <span className="flex shrink-0 items-center gap-1.5 text-[15px] font-normal tracking-normal text-muted">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m3 8.5 3.2 3.2L13 4.8" /></svg>
                        {es ? "Aprobado" : "Passed"}
                      </span>}
                    </button>
                    <div className={`accordion ${isOpen ? "accordion-open" : ""}`} inert={!isOpen}><div>
                      <div className="flex gap-2 pt-1 pb-5 text-center font-medium">
                        <a href={t.lesson} className="press flex-1 bg-btn px-4 py-3.5 text-btn-ink active:bg-btn-press">
                          {t.quiz ? (es ? "Lección" : "Lesson") : (es ? "Abrir" : "Open")}
                        </a>
                        {t.quiz && (
                          <a href={t.quiz} className="press flex-1 px-4 py-3.5 shadow-[inset_0_0_0_1.5px_var(--ink)] active:bg-tint">
                            {es ? "Examen" : "Quiz"}
                          </a>
                        )}
                      </div>
                    </div></div>
                  </li>
                );
              })}
              {s.key === "welcome" && (
                <li className="rise border-t border-line" style={{ "--i": 8 } as React.CSSProperties}>
                  <a href="/handbook" className={row}>
                    {es ? "Manual del Empleado" : "Employee Handbook"} <Arrow />
                  </a>
                </li>
              )}
            </ul>
            </div></div>
          </section>
          );
        })}
      </div>
      </FocusArea>

      <footer className="bg-band">
        <div className="mx-auto max-w-xl px-6 pt-3 pb-[calc(env(safe-area-inset-bottom,0px)+20px)]">
          <ThemeSwitch lang={lang} />
        </div>
      </footer>
    </div>
  );
}
