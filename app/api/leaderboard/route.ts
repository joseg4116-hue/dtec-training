import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";
import { TRAINING_ITEMS } from "@/lib/progress";

// Module id -> training item index (EN and ES of the same training count once)
const ITEM_OF = new Map<string, number>();
TRAINING_ITEMS.forEach((item, i) => item.ids.forEach((id) => ITEM_OF.set(id, i)));

// Leaderboard counts results from this date on (older test/demo results are left
// out here but stay in the database and the admin dashboard).
const LEADERBOARD_START = "2026-12-07T07:00:00.000Z"; // Dec 7, 2026, midnight Denver

export async function GET(req: NextRequest) {
  const period = req.nextUrl.searchParams.get("period") === "all" ? "all" : "month";
  const me = (req.nextUrl.searchParams.get("email") ?? "").trim().toLowerCase();

  let since = LEADERBOARD_START;
  if (period === "month") {
    const now = new Date();
    const monthStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1, 7)).toISOString(); // ~midnight Denver
    if (monthStart > since) since = monthStart;
  }
  // The database sends a display name, not the email.
  type Score = { person: number; display: string; me: boolean; module_id: string; score: number; total: number; passed: boolean; taken_at: string };
  const { data, error } = await getSupabaseAdmin().rpc("crew_scores", { p_since: since, p_me: me });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  const people = new Map<number, { name: string; me: boolean; items: Set<number>; best: Map<string, number>; last: string }>();
  for (const r of (data ?? []) as Score[]) {
    let p = people.get(r.person);
    if (!p) { p = { name: r.display || "Crew member", me: r.me, items: new Set(), best: new Map(), last: r.taken_at }; people.set(r.person, p); }
    const pct = r.total ? r.score / r.total : 0;
    p.best.set(r.module_id, Math.max(p.best.get(r.module_id) ?? 0, pct));
    if (r.passed && ITEM_OF.has(r.module_id)) p.items.add(ITEM_OF.get(r.module_id)!);
    if (r.taken_at > p.last) p.last = r.taken_at;
  }

  const rows = [...people.values()].map((p) => {
    const scores = [...p.best.values()];
    const avg = scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : 0;
    return { name: p.name, me: p.me, passed: p.items.size, avg: Math.round(avg * 100), last: p.last };
  });
  rows.sort((a, b) => b.passed - a.passed || b.avg - a.avg || a.last.localeCompare(b.last));

  const ranked = rows.map((r, i) => ({ rank: i + 1, name: r.name, passed: r.passed, avg: r.avg, me: r.me }));
  const top = ranked.slice(0, 20);
  const mine = ranked.find((r) => r.me);
  if (mine && !top.includes(mine)) top.push(mine);

  return NextResponse.json({ period, total: TRAINING_ITEMS.length, people: rows.length, rows: top });
}
