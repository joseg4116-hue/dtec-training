"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Arrow, CountUp } from "@/components/CrewUI";
import Gate, { useManager } from "@/components/managers/Gate";
import { resultsKey } from "@/components/managers/session";
import { Hire, nextStep, progress } from "@/data/onboarding";
import type { QuizResult } from "@/lib/supabase";

export default function ManagersPage() {
  return <Gate><Home /></Gate>;
}

type Week = { people: number; quizzes: number; passed: number };

function thisWeek(results: QuizResult[]): Week {
  const from = Date.now() - 7 * 86_400_000;
  const rows = results.filter((r) => Date.parse(r.taken_at) >= from);
  return { people: new Set(rows.map((r) => r.name.trim().toLowerCase())).size, quizzes: rows.length, passed: rows.filter((r) => r.passed).length };
}

function nextFriday() {
  const d = new Date();
  d.setDate(d.getDate() + ((5 - d.getDay() + 7) % 7));
  return d;
}

/** Three areas, three looks: results in numbers on charcoal, new hires as a list of people, Safety Hub as a date on yellow. */
function Home() {
  const { me, call } = useManager();
  const [week, setWeek] = useState<Week | null>(null);
  const [hires, setHires] = useState<Hire[] | null>(null);
  const [friday] = useState(nextFriday);

  useEffect(() => {
    fetch("/api/results", { headers: { "x-admin-key": resultsKey() } })
      .then((r) => (r.ok ? r.json() : Promise.reject())).then((j) => setWeek(thisWeek(j.results ?? []))).catch(() => {});
    call<{ hires: Hire[] }>("/api/managers/hires").then((r) => setHires(r.hires)).catch(() => {});
  }, [call]);

  const active = hires?.filter((h) => !h.finished_at) ?? [];

  return (
    <main className="flex min-h-[calc(100vh-62px)] flex-col">
      <Link href="/managers/results" className="hero bg-band block">
        <div className="mx-auto max-w-xl px-6 pt-6 pb-8">
          <p className="reveal text-muted">Hi, {me.split(" ")[0]}</p>
          <h1 className="reveal mt-1 flex items-center justify-between gap-4 text-[34px] leading-none font-semibold tracking-[-0.025em]">Training results <Arrow /></h1>
          <div className="mt-7 flex min-h-[104px] items-end gap-6">
            {week && <>
              <p className="reveal text-[104px] leading-[0.8] font-semibold tracking-[-0.05em] text-accent tabular-nums"><CountUp to={week.quizzes} /></p>
              <p className="reveal pb-0.5 leading-snug">
                {week.quizzes === 1 ? "quiz" : "quizzes"} this week<br />
                <span className="text-muted">{week.passed} passed, {week.people} {week.people === 1 ? "person" : "people"}</span>
              </p>
            </>}
          </div>
        </div>
      </Link>

      <section className="mx-auto w-full max-w-xl flex-1 px-6 pt-9 pb-10">
        <h2 className="flex items-baseline justify-between gap-4 text-[26px] leading-none font-semibold tracking-[-0.02em]">
          New hires
          <Link href="/managers/hires?add" className="-my-3 py-3 text-base font-medium tracking-normal underline underline-offset-4">Add one</Link>
        </h2>
        <ul className="mt-5">
          {active.slice(0, 4).map((h, i) => {
            const { done, total } = progress(h);
            return (
              <li key={h.id} className="rise" style={{ "--i": i } as React.CSSProperties}>
                <Link href={`/managers/${h.id}`} className="press flex items-center gap-4 py-3">
                  <Ring part={done / total} name={h.info.name ?? ""} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[19px] leading-tight font-medium">{h.info.name}</span>
                    <span className="mt-0.5 block truncate text-[15px] text-muted">{nextStep(h)?.title ?? "Everything is done"}</span>
                  </span>
                  <span className="shrink-0 text-[15px] text-muted tabular-nums">{done}/{total}</span>
                </Link>
              </li>
            );
          })}
        </ul>
        {hires && !active.length && <p className="text-muted">No one is being onboarded right now.</p>}
        <Link href="/managers/hires" className="press mt-3 inline-flex items-center gap-3 py-3 font-medium">Checklists and documents <Arrow /></Link>
      </section>

      <Link href="/managers/safety" className="press bg-accent block">
        <div className="mx-auto flex max-w-xl items-center gap-5 px-6 pt-6 pb-[calc(env(safe-area-inset-bottom,0px)+24px)]">
          <p className="w-[84px] shrink-0 bg-band py-2.5 text-center leading-none">
            <span className="block text-[15px] font-medium">{friday.toLocaleDateString("en-US", { month: "short" })}</span>
            <span className="mt-1 block text-[44px] leading-none font-semibold tracking-[-0.03em]">{friday.getDate()}</span>
          </p>
          <p className="flex-1">
            <span className="block text-[26px] leading-none font-semibold tracking-[-0.02em]">Safety Hub</span>
            <span className="mt-1.5 block">Friday safety meetings</span>
          </p>
          <Arrow />
        </div>
      </Link>
    </main>
  );
}

/** A person's initials with their checklist progress drawn around them. */
function Ring({ part, name }: { part: number; name: string }) {
  const initials = name.split(/\s+/).slice(0, 2).map((w) => w[0] ?? "").join("").toUpperCase();
  return (
    <span aria-hidden="true" className="relative grid h-13 w-13 shrink-0 place-items-center text-[15px] font-semibold">
      <svg viewBox="0 0 52 52" className="absolute inset-0 -rotate-90" fill="none" strokeWidth="4">
        <circle cx="26" cy="26" r="24" stroke="var(--track)" />
        <circle cx="26" cy="26" r="24" stroke="#d4c304" pathLength={1} strokeDasharray={`${part} 2`} />
      </svg>
      {initials}
    </span>
  );
}
