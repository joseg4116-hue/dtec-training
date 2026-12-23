"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Arrow, btnDark, buzz, EmailForm, LangButton, rowText as row, TopBar } from "@/components/CrewUI";
import { listTrainings, SECTIONS } from "@/lib/trainings";
import { useCrew } from "@/lib/useCrew";

const SKIP_KEY = "dtec_email_skip";

export default function Home() {
  const { lang, setLang, email, setEmail, passed, ready } = useCrew();
  const [skipped, setSkipped] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const es = lang === "es";
  const trainings = listTrainings(lang, passed);
  const next = trainings.find((t) => !t.passed);
  const longest = Math.max(...(next?.name ?? "").split(" ").map((w) => w.length));

  useEffect(() => { setSkipped(localStorage.getItem(SKIP_KEY) === "1"); }, []);

  return (
    <div className="crew-ui">
      <TopBar right={<LangButton lang={lang} setLang={setLang} />}
        left={<Link href="/progress" className="-ml-2 inline-block px-2 py-3">{es ? "Progreso" : "Progress"}</Link>} />

      <div className="bg-[#d4c304]">
        <div className="mx-auto flex min-h-[296px] max-w-xl flex-col justify-between px-6 pt-7 pb-6" aria-busy={!ready}>
          {!ready ? null : !email && !skipped ? (
            <EmailForm lang={lang} onSave={setEmail} onSkip={() => { localStorage.setItem(SKIP_KEY, "1"); setSkipped(true); }} />
          ) : next ? (
            <>
              <div>
                <p className="reveal text-[15px] font-medium">{es ? "Sigue" : "Up next"}</p>
                <h1 style={{ "--i": 1 } as React.CSSProperties} className={`reveal mt-1 mb-9 max-w-[9em] leading-none font-semibold tracking-[-0.025em] ${longest > 10 ? "text-[44px]" : "text-[56px]"}`}>
                  {next.name}
                </h1>
              </div>
              <a href={next.lesson} style={{ "--i": 2 } as React.CSSProperties} className={`reveal ${btnDark}`}>
                {es ? "Empezar lección" : "Start lesson"} <Arrow />
              </a>
            </>
          ) : (
            <h1 className="reveal my-auto text-[56px] leading-none font-semibold tracking-[-0.025em]">{es ? "Todo listo." : "All done."}</h1>
          )}
        </div>
      </div>

      <main className="mx-auto max-w-xl px-6 pb-16">
        {SECTIONS.map((s) => (
          <section key={s.key}>
            <h2 className="mt-10 mb-3 bar-grow pl-4 text-[24px] leading-tight font-extrabold tracking-[0.04em] text-[#2d2926] uppercase">{s.name[lang]}</h2>
            <ul>
              {s.key === "welcome" && (
                <li className="rise border-t border-[#e4e2df]">
                  <a href={`/modules/orientation-${lang}/lesson`} className={row}>
                    {es ? "Orientación" : "New Hire Orientation"} <Arrow />
                  </a>
                </li>
              )}
              {trainings.filter((t) => t.category === s.key).map((t, i) => {
                const isOpen = open === t.id;
                return (
                  <li key={t.id} style={{ "--i": i + 1 } as React.CSSProperties} className={`rise row-rule ${isOpen ? "border-t-2 border-[#2d2926]" : "border-t border-[#e4e2df]"}`}>
                    <button type="button" aria-expanded={isOpen} onClick={() => { buzz(); setOpen(isOpen ? null : t.id); }}
                      className={`${row} ${t.passed && !isOpen ? "text-[#6b6763]" : ""}`}>
                      {t.name}
                      {t.passed && <span className="shrink-0 text-[15px] font-normal tracking-normal text-[#6b6763]">{es ? "Aprobado" : "Passed"}</span>}
                    </button>
                    <div className={`accordion ${isOpen ? "accordion-open" : ""}`} inert={!isOpen}><div>
                      <div className="flex gap-2 pt-1 pb-5 text-center font-medium">
                        <a href={t.lesson} className="press flex-1 bg-[#2d2926] px-4 py-3.5 text-white active:bg-black">
                          {t.quiz ? (es ? "Lección" : "Lesson") : (es ? "Abrir" : "Open")}
                        </a>
                        {t.quiz && (
                          <a href={t.quiz} className="press flex-1 px-4 py-3.5 shadow-[inset_0_0_0_1.5px_#2d2926] active:bg-[#f1f0ee]">
                            {es ? "Examen" : "Quiz"}
                          </a>
                        )}
                      </div>
                    </div></div>
                  </li>
                );
              })}
              {s.key === "welcome" && (
                <li className="rise border-t border-[#e4e2df]" style={{ "--i": 8 } as React.CSSProperties}>
                  <a href="/handbook" className={row}>
                    {es ? "Manual del Empleado" : "Employee Handbook"} <Arrow />
                  </a>
                </li>
              )}
            </ul>
          </section>
        ))}
        <p className="mt-10 border-t border-[#e4e2df] pt-4">
          <Link href="/managers" className="inline-block py-2 text-[15px] font-medium text-[#6b6763]">{es ? "Para gerentes" : "For managers"}</Link>
        </p>
      </main>
    </div>
  );
}
