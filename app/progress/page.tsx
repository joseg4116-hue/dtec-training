"use client";
import Link from "next/link";
import { useState } from "react";
import { Arrow, BackLink, CountUp, EmailForm, LangButton, TopBar } from "@/components/CrewUI";
import FocusArea from "@/components/Focus";
import { listTrainings, SECTIONS } from "@/lib/trainings";
import { useCrew } from "@/lib/useCrew";

export default function ProgressPage() {
  const { lang, setLang, email, setEmail, passed, ready, failed, retry } = useCrew();
  const [editing, setEditing] = useState(false);
  const es = lang === "es";
  const trainings = listTrainings(lang, passed);
  const done = trainings.filter((t) => t.passed).length;

  return (
    <div className="crew-ui">
      <TopBar left={<BackLink>{es ? "Atrás" : "Back"}</BackLink>} right={<LangButton lang={lang} setLang={setLang} />} />

      {ready && (!email || editing) ? (
        <div className="hero bg-band">
          <div className="mx-auto max-w-xl px-6 pt-7 pb-6">
            <EmailForm lang={lang} onSave={(e) => { setEditing(false); setEmail(e); }} onSkip={editing ? () => setEditing(false) : undefined} />
          </div>
        </div>
      ) : (
        <FocusArea className="mx-auto max-w-xl px-6 pb-16">
          <h1 className="sr-only">{es ? "Mi progreso" : "My progress"}</h1>
          {ready && failed && (
            <div className="py-12">
              <p className="text-[28px] leading-tight font-semibold">{es ? "No pudimos cargar tu progreso." : "We couldn’t load your progress."}</p>
              <button type="button" onClick={retry} className="mt-6 bg-ink px-5 py-3.5 font-medium text-paper">{es ? "Intentar de nuevo" : "Try again"}</button>
            </div>
          )}
          {ready && !failed && (
            <>
              <p className="reveal pt-9 text-[128px] leading-[0.9] font-semibold tracking-[-0.05em] max-[359px]:text-[104px]">
                <CountUp to={done} /><span className="text-faint">/{trainings.length}</span>
              </p>
              <p style={{ "--i": 1 } as React.CSSProperties} className="reveal pt-3 pb-9 text-[21px]">{es ? "capacitaciones aprobadas" : "trainings passed"}</p>
              <ul>
                {SECTIONS.map((s, si) => {
                  const items = trainings.filter((t) => t.category === s.key);
                  const n = items.filter((t) => t.passed).length;
                  return (
                    <li key={s.key} data-focus style={{ "--i": si + 2 } as React.CSSProperties} className="rise border-t border-line py-4">
                      <div className="focus-row">
                      <p className="flex justify-between text-[19px] font-medium"><span>{s.name[lang]}</span><span>{n} {es ? "de" : "of"} {items.length}</span></p>
                      <div className="mt-2.5 h-[5px] bg-track"><div className="fill-grow h-full bg-accent" style={{ width: `${(100 * n) / items.length}%`, "--i": si } as React.CSSProperties} /></div>
                      </div>
                    </li>
                  );
                })}
              </ul>
              <Link href="/leaderboard" className="press flex items-center justify-between border-y border-line py-5 text-[21px] font-medium tracking-[-0.01em]">
                {es ? "Tabla de líderes" : "Crew leaderboard"} <Arrow />
              </Link>
            </>
          )}
          {ready && (
            <p className="flex flex-wrap items-center justify-between gap-x-4 pt-5 text-[15px] text-muted">
              <span className="break-all">{email}</span>
              <button type="button" onClick={() => setEditing(true)} className="py-2 font-medium text-ink underline underline-offset-4">{es ? "Cambiar correo" : "Change email"}</button>
            </p>
          )}
        </FocusArea>
      )}
    </div>
  );
}
