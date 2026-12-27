"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Arrow, btnDark, CountUp } from "@/components/CrewUI";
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

/** Three areas with the same layout. The one scrolled to, or tapped, is in focus and the others step back. */
function Home() {
  const { me, call } = useManager();
  const [week, setWeek] = useState<Week | null>(null);
  const [hires, setHires] = useState<Hire[] | null>(null);
  const [friday] = useState(nextFriday);
  const { list, focus, bring } = useScrollFocus();

  useEffect(() => {
    fetch("/api/results", { headers: { "x-admin-key": resultsKey() } })
      .then((r) => (r.ok ? r.json() : Promise.reject())).then((j) => setWeek(thisWeek(j.results ?? []))).catch(() => {});
    call<{ hires: Hire[] }>("/api/managers/hires").then((r) => setHires(r.hires)).catch(() => {});
  }, [call]);

  const active = hires?.filter((h) => !h.finished_at) ?? [];
  const panel = (i: number) => ({ on: focus === i, bring: () => bring(i) });

  return (
    <main ref={list}>
      <h1 className="sr-only">Managers</h1>
      <Panel {...panel(0)} look="hero bg-band" title="Training results" above={`Hi, ${me.split(" ")[0]}`} href="/managers/results" action="See all results">
        <div className="flex min-h-[104px] items-end gap-6">
          {week && <>
            <p className="text-[104px] leading-[0.8] font-semibold tracking-[-0.05em] text-accent tabular-nums"><CountUp to={week.quizzes} /></p>
            <p className="pb-0.5 leading-snug">
              {week.quizzes === 1 ? "quiz" : "quizzes"} this week<br />
              <span className="text-muted">{week.passed} passed, {week.people} {week.people === 1 ? "person" : "people"}</span>
            </p>
          </>}
        </div>
      </Panel>

      <Panel {...panel(1)} look="bg-paper" title="New hires" href="/managers/hires" action="Checklists and documents">
        <ul>
          {active.slice(0, 3).map((h) => {
            const { done, total } = progress(h);
            return (
              <li key={h.id}>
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
        {active.length > 3 && <p className="pt-2 text-[15px] text-muted">and {active.length - 3} more</p>}
        {hires && !active.length && <p>No one is being onboarded right now. <Link href="/managers/hires?add" className="font-medium underline underline-offset-4">Add a new hire</Link></p>}
      </Panel>

      <Panel {...panel(2)} look="bg-accent" title="Safety Hub" href="/managers/safety" action="Open Safety Hub">
        <div className="flex items-end gap-6">
          <p className="text-[104px] leading-[0.8] font-semibold tracking-[-0.05em] tabular-nums">{friday.getDate()}</p>
          <p className="pb-0.5 leading-snug">{friday.toLocaleDateString("en-US", { month: "long" })}<br />Next Friday on the calendar</p>
        </div>
      </Panel>
    </main>
  );
}

/** Which panel is in focus. The focus line slides from the top of the screen to the bottom as the page scrolls,
    so the first panel always has its turn at the top and the last one at the end. */
function useScrollFocus() {
  const list = useRef<HTMLElement>(null);
  const [focus, setFocus] = useState(0);
  const room = () => document.documentElement.scrollHeight - innerHeight;

  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const line = innerHeight * Math.min(1, Math.max(0, scrollY / Math.max(1, room())));
      const panels = [...(list.current?.children ?? [])].filter((c) => c.tagName === "SECTION");
      const at = panels.findIndex((c) => c.getBoundingClientRect().bottom > line);
      setFocus(at < 0 ? panels.length - 1 : at);
    };
    const queue = () => { frame ||= requestAnimationFrame(read); };
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    return () => { removeEventListener("scroll", queue); removeEventListener("resize", queue); cancelAnimationFrame(frame); };
  }, []);

  /** Scrolls to where the focus line crosses the middle of panel i. */
  const bring = (i: number) => {
    const box = list.current?.querySelectorAll(":scope > section")[i]?.getBoundingClientRect();
    if (!box) return;
    const middle = box.top + scrollY + box.height / 2, max = room();
    scrollTo({ top: i === 0 ? 0 : (middle * max) / (max + innerHeight), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  return { list, focus, bring };
}

function Panel({ on, bring, look, title, above, href, action, children }: {
  on: boolean; bring: () => void; look: string; title: string; above?: string; href: string; action: string; children: React.ReactNode;
}) {
  // Links and buttons work right away. A tap anywhere else, or tabbing in, brings the panel into focus.
  const tap = (e: React.MouseEvent) => { if (!on && !(e.target as HTMLElement).closest("a, button")) bring(); };
  return (
    <section data-on={on} onClick={tap} onFocus={(e) => { if (!on && e.target.matches(":focus-visible")) bring(); }} className={`panel ${look}`}>
      <div className="mx-auto flex min-h-[66vh] w-full max-w-xl flex-col px-6 py-8">
        {above && <p className="text-muted">{above}</p>}
        <h2 className="panel-title text-[44px] leading-none font-semibold tracking-[-0.03em]">{title}</h2>
        <div className="panel-body flex flex-1 flex-col justify-between gap-8 pt-8">
          <div>{children}</div>
          <Link href={href} className={btnDark}>{action} <Arrow /></Link>
        </div>
      </div>
    </section>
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
