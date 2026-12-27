"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { Arrow, btnDark, btnLine } from "@/components/CrewUI";
import Gate, { useManager } from "@/components/managers/Gate";
import { fmtDay, Hire, keyDates, nextStep, progress } from "@/data/onboarding";

export default function ManagersPage() {
  return <Gate><Home /></Gate>;
}

const input = "on-light w-full rounded-none bg-paper px-4 py-3.5 text-lg text-ink outline-none focus:ring-3 focus:ring-accent";

function Home() {
  const { me, call } = useManager();
  const router = useRouter();
  const [hires, setHires] = useState<Hire[] | null>(null);
  const [error, setError] = useState("");
  const [adding, setAdding] = useState(false);
  const [busy, setBusy] = useState(false);

  const load = useCallback(() => {
    call<{ hires: Hire[] }>("/api/managers/hires").then((r) => { setHires(r.hires); setError(""); }).catch(() => setError("Can’t load the list. Check your connection."));
  }, [call]);
  useEffect(() => {
    load();
    const t = setInterval(() => { if (!document.hidden) load(); }, 10_000);
    return () => clearInterval(t);
  }, [load]);

  const add = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const info = Object.fromEntries(new FormData(e.currentTarget));
    setBusy(true);
    try {
      const { hire } = await call<{ hire: Hire }>("/api/managers/hires", { method: "POST", body: JSON.stringify({ info, by: me }) });
      router.push(`/managers/${hire.id}`);
    } catch { setError("That didn’t save. Try again."); setBusy(false); }
  };

  const active = hires?.filter((h) => !h.finished_at) ?? [];
  const finished = hires?.filter((h) => h.finished_at) ?? [];

  return (
    <>
      <div className="hero bg-band">
        <div className="mx-auto max-w-xl px-6 pt-7 pb-6">
          <h1 className="text-[44px] leading-none font-semibold tracking-[-0.025em]">New hires</h1>
          {adding ? (
            <form onSubmit={add} className="mt-6 grid gap-3">
              <label className="font-medium">Name<input name="name" required autoFocus className={`mt-1 ${input}`} /></label>
              <label className="font-medium">Position<input name="position" className={`mt-1 ${input}`} /></label>
              <label className="font-medium">Start date, if you know it<input name="start" type="date" className={`mt-1 ${input}`} /></label>
              <button type="submit" disabled={busy} className={`${btnDark} mt-1 disabled:opacity-60`}>{busy ? "Starting" : "Start their checklist"} <Arrow /></button>
              <button type="button" onClick={() => setAdding(false)} className="py-3 font-medium">Cancel</button>
            </form>
          ) : (
            <div className="mt-7 grid gap-2">
              <button type="button" onClick={() => setAdding(true)} className={btnDark}>Add a new hire <Arrow /></button>
              <Link href="/managers/print" className={btnLine}>Print the documents <Arrow /></Link>
            </div>
          )}
        </div>
      </div>
      <main className="mx-auto max-w-xl px-6 pb-16">
        {error && <p role="alert" className="mt-6 font-medium text-bad">{error}</p>}
        <Link href="/managers/results" className="press flex items-center justify-between gap-4 border-b border-line py-6">
          <span>
            <span className="block text-[26px] leading-none font-semibold tracking-[-0.02em]">Training results</span>
            <span className="mt-1.5 block text-[15px] text-muted">Users, quiz scores and time in the app</span>
          </span>
          <Arrow />
        </Link>
        <Link href="/managers/safety" className="press flex items-center justify-between gap-4 border-b border-line py-6">
          <span>
            <span className="block text-[26px] leading-none font-semibold tracking-[-0.02em]">Safety Hub</span>
            <span className="mt-1.5 block text-[15px] text-muted">Friday safety meetings</span>
          </span>
          <Arrow />
        </Link>
        <h2 className="pt-10 pb-4 text-[26px] leading-none font-semibold tracking-[-0.02em]">In progress</h2>
        {hires && !active.length && <p className="border-t border-line py-5">No one right now. Add a new hire to start.</p>}
        <ul>{active.map((h) => <Row key={h.id} h={h} />)}</ul>
        {finished.length > 0 && <>
          <h2 className="pt-10 pb-4 text-[26px] leading-none font-semibold tracking-[-0.02em]">Finished</h2>
          <ul>{finished.map((h) => <Row key={h.id} h={h} />)}</ul>
        </>}
      </main>
    </>
  );
}

function Row({ h }: { h: Hire }) {
  const { done, total } = progress(h);
  const next = nextStep(h);
  const start = keyDates(h.info.start)?.day1;
  return (
    <li className="border-t border-line">
      <Link href={`/managers/${h.id}`} className="block py-4">
        <span className="flex items-baseline justify-between gap-4">
          <span className="text-[19px] leading-tight font-medium tracking-[-0.01em]">{h.info.name}</span>
          <span className="shrink-0 text-[15px] text-muted">{done} of {total}</span>
        </span>
        <span className="mt-1 block text-[15px] text-muted">
          {next ? `Next: ${next.title}` : "Everything is done"}{start && ` · Starts ${fmtDay(start)}`}
        </span>
        <span className="mt-3 block h-1.5 bg-line"><span className="block h-full bg-accent" style={{ width: `${(done / total) * 100}%` }} /></span>
      </Link>
    </li>
  );
}
