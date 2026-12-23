"use client";
import { useEffect, useState } from "react";
import { BackLink, LangButton, TopBar } from "@/components/CrewUI";
import { useLang } from "@/lib/useCrew";

const EMAIL_KEY = "dtec_email";

type Row = { rank: number; name: string; passed: number; avg: number; me: boolean };

export default function LeaderboardPage() {
  const { lang, setLang } = useLang();
  const es = lang === "es";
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

  const month = new Date().toLocaleDateString(es ? "es-US" : "en-US", { month: "long" });
  const monthName = month[0].toUpperCase() + month.slice(1);

  return (
    <div className="crew-ui">
      <TopBar left={<BackLink href="/progress">{es ? "Progreso" : "Progress"}</BackLink>} right={<LangButton lang={lang} setLang={setLang} />} />
      <main className="mx-auto max-w-xl px-6 pb-16">
        <h1 className="reveal pt-9 text-[44px] leading-none font-semibold tracking-[-0.025em]">{es ? "Tabla de líderes" : "Leaderboard"}</h1>
        <p className="mt-3 text-[#6b6763]">{es ? "Por capacitaciones aprobadas, luego por promedio." : "By trainings passed, then average score."}</p>

        <div className="mt-8 flex gap-6 border-b border-[#e4e2df] text-lg font-medium">
          {(["month", "all"] as const).map((p) => (
            <button key={p} type="button" onClick={() => setPeriod(p)} aria-pressed={period === p}
              className={`-mb-px border-b-[3px] py-3 transition-colors duration-300 ${period === p ? "border-[#2d2926]" : "border-transparent text-[#6b6763]"}`}>
              {p === "month" ? monthName : es ? "Siempre" : "All time"}
            </button>
          ))}
        </div>

        {err && <p className="pt-8 text-lg">{es ? "No pudimos cargar la tabla. Intenta más tarde." : "We couldn’t load the leaderboard. Try again later."}</p>}
        {rows && rows.length === 0 && (
          <p className="pt-8 text-lg">{es ? "Nadie ha tomado un examen este mes. Sé el primero." : "No quizzes taken yet this month. Be the first."}</p>
        )}
        {rows && rows.length > 0 && (
          <ol>
            {rows.map((r, i) => (
              <li key={`${r.rank}-${r.name}`} style={{ "--i": Math.min(i, 12) } as React.CSSProperties} className={`rise flex items-center gap-4 border-b border-[#e4e2df] py-4 ${r.me ? "-mx-6 bg-[#d4c304] px-6" : ""}`}>
                <span className={`w-8 shrink-0 text-[21px] font-semibold tabular-nums ${r.rank > 3 && !r.me ? "text-[#6b6763]" : ""}`}>{r.rank}</span>
                <span className="min-w-0 flex-1 text-[21px] leading-tight font-medium tracking-[-0.01em] break-words">
                  {r.name}{r.me && <span className="text-[15px] font-normal tracking-normal"> {es ? "(tú)" : "(you)"}</span>}
                </span>
                <span className="shrink-0 text-right tabular-nums">
                  <span className="block text-[19px] leading-tight font-medium">{r.passed} {es ? "de" : "of"} {total}</span>
                  <span className={`text-[15px] ${r.me ? "" : "text-[#6b6763]"}`}>{r.avg}%</span>
                </span>
              </li>
            ))}
          </ol>
        )}
      </main>
    </div>
  );
}
