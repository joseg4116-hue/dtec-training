"use client";
import Link from "next/link";
import { Award, Check, Trophy, Droplets, HardHat, Star, Hand, ChevronRight } from "lucide-react";
import ProgressRing from "@/components/ProgressRing";
import { summarize, nextItem } from "@/lib/progress";
import { Category } from "@/types/module";

const ICONS: Record<Category, typeof Award> = {
  welcome: Hand,
  stormwater: Droplets,
  "field-ops": HardHat,
  advanced: Star,
};

const C = { charcoal: "#2D2926", box: "#3A3530", yellow: "#C9B10A", light: "#FFFFFF", subtle: "#B8B0A8" };
const btn = "flex items-center justify-center py-2.5 rounded-xl text-sm font-bold transition-transform duration-150 active:scale-[0.97]";

/** Body of the "My Progress" section on the home page. `onOpenCategory` opens that section below. */
export default function ProgressPanel({ passed, onOpenCategory }: { passed: Set<string>; onOpenCategory: (key: Category) => void }) {
  const s = summarize(passed);
  const pct = s.total ? s.done / s.total : 0;
  const next = nextItem(passed);

  return (
    <div className="px-4 pb-4 space-y-4" style={{ background: C.charcoal }}>
      <div className="px-2 pt-2 flex items-center gap-5">
        <ProgressRing value={pct} size={88} stroke={9}>
          <span className="text-xl font-bold tabular-nums" style={{ color: C.light, fontFamily: "Georgia, serif" }}>
            {Math.round(pct * 100)}%
          </span>
        </ProgressRing>
        <div className="flex-1 min-w-0">
          <p className="text-2xl font-bold tabular-nums leading-tight" style={{ color: C.light, fontFamily: "Georgia, serif" }}>
            {s.done} of {s.total}
          </p>
          <p className="text-sm" style={{ color: C.subtle }}>passed · aprobadas</p>
          <Link href="/leaderboard" className="mt-2 inline-flex items-center gap-1.5 py-1 text-sm font-bold" style={{ color: C.yellow }}>
            <Trophy size={14} /> Leaderboard <ChevronRight size={14} />
          </Link>
        </div>
      </div>

      <div className="rounded-xl p-4" style={{ background: C.box }}>
        {next ? (
          <>
            <p className="text-xs" style={{ color: C.subtle }}>Next · Siguiente</p>
            <p className="font-bold mb-3" style={{ color: C.light, fontFamily: "Georgia, serif" }}>{next.title}</p>
            <div className="flex gap-2">
              {next.links.map((l) => (
                <a key={l.href} href={l.href} className={`${btn} flex-1`} style={{ background: C.yellow, color: C.charcoal }}>{l.label}</a>
              ))}
            </div>
          </>
        ) : (
          <p className="text-center font-bold" style={{ color: C.yellow }}>All done · ¡Todo listo!</p>
        )}
      </div>

      <div className="grid grid-cols-4 gap-2 max-[359px]:gap-1">
        {s.byCat.map((cat) => {
          const Icon = ICONS[cat.key];
          return (
            <button key={cat.key} type="button" onClick={() => onOpenCategory(cat.key)}
              aria-label={`${cat.label}: ${cat.done} of ${cat.total} passed. Open section.`}
              className={`flex flex-col items-center rounded-xl py-3 px-1 transition-transform duration-150 active:scale-95 ${cat.earned ? "badge-earned" : ""}`}
              style={{ background: C.box }}>
              <ProgressRing value={cat.total ? cat.done / cat.total : 0} size={44} stroke={4}>
                {cat.earned ? <Check size={20} style={{ color: C.yellow }} /> : <Icon size={18} style={{ color: C.light }} />}
              </ProgressRing>
              <span className="mt-1.5 text-[11px] max-[359px]:text-[10px] font-bold leading-tight" style={{ color: C.light }}>{cat.label.split(" ")[0]}</span>
              <span className="text-[11px] max-[359px]:text-[9px] whitespace-nowrap tabular-nums" style={{ color: cat.earned ? C.yellow : C.subtle }}>
                {cat.earned ? "Done · Listo" : `${cat.done}/${cat.total}`}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
