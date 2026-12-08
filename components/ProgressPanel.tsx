"use client";
import Link from "next/link";
import { Award, Lock, Trophy, Droplets, HardHat, Star, Hand, ChevronRight } from "lucide-react";
import ProgressRing from "@/components/ProgressRing";
import { summarize } from "@/lib/progress";
import { Category } from "@/types/module";

const ICONS: Record<Category, typeof Award> = {
  welcome: Hand,
  stormwater: Droplets,
  "field-ops": HardHat,
  advanced: Star,
};

const C = { charcoal: "#2D2926", box: "#3A3530", yellow: "#C9B10A", light: "#FFFFFF", subtle: "#B8B0A8" };

export default function ProgressPanel({ passed }: { passed: Set<string> }) {
  const s = summarize(passed);
  const pct = s.total ? s.done / s.total : 0;

  return (
    <div className="fade-up-enter rounded-2xl overflow-hidden shadow-sm" style={{ background: C.charcoal }}>
      <div className="px-6 py-5 flex items-center gap-5">
        <ProgressRing value={pct} size={96} stroke={9} delay={300}>
          <span className="text-xl font-bold tabular-nums" style={{ color: C.light, fontFamily: "Georgia, serif" }}>
            {Math.round(pct * 100)}%
          </span>
        </ProgressRing>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-bold tracking-widest" style={{ color: C.yellow }}>MY PROGRESS · MI PROGRESO</p>
          <p className="text-lg font-bold mt-1" style={{ color: C.light, fontFamily: "Georgia, serif" }}>
            {s.done} of {s.total} trainings passed
          </p>
          <p className="text-xs" style={{ color: C.subtle }}>{s.done} de {s.total} capacitaciones aprobadas</p>
          <Link href="/leaderboard"
            className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full transition-transform duration-150 active:scale-95"
            style={{ background: "rgba(201,177,10,0.15)", color: C.yellow }}>
            <Trophy size={13} /> Crew Leaderboard <ChevronRight size={13} />
          </Link>
        </div>
      </div>

      <div className="px-4 pb-4 grid grid-cols-4 gap-2">
        {s.byCat.map((cat, i) => {
          const Icon = ICONS[cat.key];
          const inner = (
            <>
              <div className="w-10 h-10 rounded-full flex items-center justify-center mb-1.5"
                style={{ background: cat.earned ? C.yellow : "rgba(255,255,255,0.08)", color: cat.earned ? C.charcoal : C.subtle }}>
                {cat.earned ? <Icon size={19} /> : <Lock size={15} />}
              </div>
              <span className="text-[11px] font-bold leading-tight text-center" style={{ color: cat.earned ? C.light : C.subtle }}>
                {cat.label.split(" ")[0]}
              </span>
              <span className="text-[10px] tabular-nums" style={{ color: cat.earned ? C.yellow : C.subtle }}>
                {cat.earned ? "Certificate" : `${cat.done}/${cat.total}`}
              </span>
            </>
          );
          const cls = `pop-in-enter flex flex-col items-center rounded-xl py-3 px-1 ${cat.earned ? "badge-earned" : ""}`;
          const style = { background: C.box, animationDelay: `${400 + i * 90}ms` };
          return cat.earned ? (
            <Link key={cat.key} href={`/certificate?section=${cat.key}`} className={`${cls} transition-transform duration-150 active:scale-95`} style={style}>
              {inner}
            </Link>
          ) : (
            <div key={cat.key} className={cls} style={style} title={`${cat.done} of ${cat.total} passed`}>{inner}</div>
          );
        })}
      </div>

      {s.allDone && (
        <Link href="/certificate?section=all"
          className="badge-earned mx-4 mb-4 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-transform duration-150 active:scale-[0.98]"
          style={{ background: C.yellow, color: C.charcoal }}>
          <Award size={17} /> Full Program Certificate
        </Link>
      )}
    </div>
  );
}
