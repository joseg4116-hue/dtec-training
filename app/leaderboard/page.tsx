"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Home, Trophy, Medal } from "lucide-react";

const EMAIL_KEY = "dtec_email";
const C = { charcoal: "#2D2926", box: "#3A3530", deep: "#2A2520", yellow: "#C9B10A", light: "#FFFFFF", subtle: "#B8B0A8" };
const PODIUM = ["#C9B10A", "#B8B0A8", "#B07A45"]; // gold, silver, bronze

type Row = { rank: number; name: string; passed: number; avg: number; me: boolean };

export default function LeaderboardPage() {
  const [period, setPeriod] = useState<"month" | "all">("month");
  const [rows, setRows] = useState<Row[] | null>(null);
  const [total, setTotal] = useState(0);
  const [err, setErr] = useState(false);

  useEffect(() => {
    const email = localStorage.getItem(EMAIL_KEY) ?? "";
    setRows(null); setErr(false);
    fetch(`/api/leaderboard?period=${period}&email=${encodeURIComponent(email)}`)
      .then((r) => r.json())
      .then((j) => { if (j.error) throw new Error(j.error); setRows(j.rows); setTotal(j.total); })
      .catch(() => setErr(true));
  }, [period]);

  const month = new Date().toLocaleDateString("en-US", { month: "long" });

  return (
    <main className="min-h-screen flex flex-col" style={{ background: C.deep, fontFamily: "Calibri, 'Trebuchet MS', Arial, sans-serif" }}>
      <header className="flex items-center justify-between px-5 py-3" style={{ background: C.charcoal }}>
        <Link href="/" className="flex items-center gap-1 text-sm" style={{ color: C.subtle }}><Home size={15} /> Home</Link>
        <a href="https://trustdtec.com" target="_blank" rel="noopener noreferrer" style={{ mixBlendMode: "screen" }}>
          <Image src="/images/dtec_30_years.png" alt="DTEC" width={80} height={32} className="object-contain" style={{ filter: "invert(1) opacity(0.85)" }} />
        </a>
        <div className="w-14" />
      </header>

      <div className="w-full max-w-md mx-auto px-5 py-6 flex-1">
        <div className="text-center mb-5">
          <Trophy size={40} className="pop-in-enter mx-auto" style={{ color: C.yellow }} />
          <h1 className="text-2xl font-bold mt-2" style={{ color: C.light, fontFamily: "Georgia, serif" }}>Crew Leaderboard</h1>
          <p className="text-xs" style={{ color: C.subtle }}>Tabla de Líderes · ranked by trainings passed, then average score</p>
        </div>

        <div className="grid grid-cols-2 gap-1 p-1 rounded-xl mb-5" style={{ background: C.box }}>
          {(["month", "all"] as const).map((p) => (
            <button key={p} onClick={() => setPeriod(p)}
              className="py-2 rounded-lg text-sm font-bold transition-all duration-200"
              style={{ background: period === p ? C.yellow : "transparent", color: period === p ? C.charcoal : C.subtle }}>
              {p === "month" ? `${month} · Este mes` : "All Time · Siempre"}
            </button>
          ))}
        </div>

        {err && <p className="text-center text-sm" style={{ color: C.subtle }}>Couldn&rsquo;t load the leaderboard. Try again later.</p>}
        {!rows && !err && (
          <div className="space-y-2">{[0, 1, 2, 3].map((i) => <div key={i} className="h-14 rounded-xl animate-pulse" style={{ background: C.box }} />)}</div>
        )}
        {rows && rows.length === 0 && (
          <p className="text-center text-sm" style={{ color: C.subtle }}>No quizzes taken yet this month. Be the first! · ¡Sé el primero!</p>
        )}

        {rows && rows.length > 0 && (
          <ol className="space-y-2">
            {rows.map((r, i) => {
              const podium = r.rank <= 3;
              return (
                <li key={`${r.rank}-${r.name}`} className="fade-up-enter flex items-center gap-3 px-4 py-3 rounded-xl"
                  style={{
                    background: r.me ? "rgba(201,177,10,0.18)" : C.box,
                    border: `1.5px solid ${r.me ? C.yellow : "transparent"}`,
                    animationDelay: `${i * 50}ms`,
                  }}>
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0"
                    style={{ background: podium ? PODIUM[r.rank - 1] : "rgba(255,255,255,0.08)", color: podium ? C.charcoal : C.subtle }}>
                    {podium ? <Medal size={16} /> : r.rank}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold truncate" style={{ color: C.light }}>{r.name}{r.me && <span className="text-xs ml-1.5" style={{ color: C.yellow }}>(you · tú)</span>}</p>
                    <div className="mt-1 h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
                      <div className="h-full rounded-full" style={{ width: `${total ? (r.passed / total) * 100 : 0}%`, background: C.yellow, transition: "width 0.8s ease" }} />
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-bold tabular-nums" style={{ color: C.light }}>{r.passed}<span style={{ color: C.subtle }}>/{total}</span></p>
                    <p className="text-[11px] tabular-nums" style={{ color: C.subtle }}>avg {r.avg}%</p>
                  </div>
                </li>
              );
            })}
          </ol>
        )}
      </div>
    </main>
  );
}
