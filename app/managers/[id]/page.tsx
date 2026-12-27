"use client";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Arrow, btnDark, btnLine } from "@/components/CrewUI";
import FocusArea from "@/components/Focus";
import Gate, { useManager } from "@/components/managers/Gate";
import {
  DOCS, fmtDay, Hire, INFO_FIELDS, InfoKey, isDone, isNeeded, ITEMS, ItemState, keyDates, LOGINS, nextStep, openItems,
  PAPER_SECTIONS, PARTS, progress, Step, STEPS,
} from "@/data/onboarding";

export default function HirePage() {
  return <Gate back={{ href: "/managers/hires", label: "New hires" }}><HireView /></Gate>;
}

type SetItem = (key: string, patch: ItemState) => void;
const quiet = "text-[15px] text-muted";

function HireView() {
  const { id } = useParams<{ id: string }>();
  const { me, call } = useManager();
  const router = useRouter();
  const [hire, setHire] = useState<Hire | null>(null);
  const [tab, setTab] = useState<"steps" | "checklist">("steps");
  const [error, setError] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);
  const saving = useRef(0);   // don't let a refresh undo a box that's still saving
  const url = `/api/managers/hires/${id}`;

  const load = useCallback(async () => {
    if (saving.current) return;
    try {
      const { hire } = await call<{ hire: Hire }>(url);
      if (!saving.current) { setHire(hire); setError(""); }
    } catch (e) { setError((e as Error).message === "not found" ? "This checklist was deleted." : "Not connected. Changes may not save."); }
  }, [call, url]);
  useEffect(() => {
    const first = setTimeout(load, 0);
    const t = setInterval(() => { if (!document.hidden) load(); }, 4000);
    return () => { clearTimeout(first); clearInterval(t); };
  }, [load]);

  const save = async (body: object) => {
    saving.current++;
    try {
      const { hire } = await call<{ hire: Hire }>(url, { method: "PATCH", body: JSON.stringify({ ...body, by: me }) });
      if (saving.current === 1) setHire(hire);
      setError("");
    } catch { setError("That didn’t save. Check your connection and try again."); saving.current--; await load(); return; }
    saving.current--;
  };
  const setItem: SetItem = (key, patch) => {
    setHire((h) => h && { ...h, items: { ...h.items, [key]: { ...h.items[key], ...patch, by: me } } });
    save({ key, ...patch });
  };
  const setInfo = (key: InfoKey, value: string) => {
    if (!hire || (hire.info[key] ?? "") === value.trim() || (key === "name" && !value.trim())) return;
    setHire({ ...hire, info: { ...hire.info, [key]: value.trim() } });
    save({ info: { [key]: value } });
  };
  const remove = async () => {
    try { await call(url, { method: "DELETE" }); router.push("/managers/hires"); } catch { setError("That didn’t delete. Try again."); }
  };

  if (!hire) return <main className="mx-auto max-w-xl px-6 py-10">{error || "Loading"}</main>;

  const { done, total } = progress(hire);
  const next = nextStep(hire);
  const dates = keyDates(hire.info.start);

  return (
    <>
      <div className="hero bg-band print:hidden">
        <div className="mx-auto max-w-xl px-6 pt-7 pb-6">
          <h1 className="text-[40px] leading-none font-semibold tracking-[-0.025em] break-words">{hire.info.name}</h1>
          <p className="mt-2 font-medium">{done} of {total} done{hire.info.position && ` · ${hire.info.position}`}</p>
          <div className="mt-4 h-2 bg-ink/20"><div className="h-full bg-accent transition-[width]" style={{ width: `${(done / total) * 100}%` }} /></div>
          {dates ? (
            <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2 text-[15px]">
              {[["Starts", dates.day1], ["7 day check-in", dates.day7], ["30 day check-in", dates.day30], ["Benefits start", dates.coverage]].map(([k, d]) => (
                <div key={k as string}><dt className="text-muted">{k as string}</dt><dd className="font-semibold">{fmtDay(d as Date)}</dd></div>
              ))}
            </dl>
          ) : (
            <label className="mt-5 block font-medium">Start date
              <input type="date" onChange={(e) => e.target.value && setInfo("start", e.target.value)} className="mt-1 on-light block w-full rounded-none bg-paper px-4 py-3 text-lg text-ink outline-none focus:ring-3 focus:ring-accent" />
            </label>
          )}
        </div>
      </div>

      <div className="sticky top-0 z-10 border-b border-line bg-paper print:hidden">
        <div className="mx-auto flex max-w-xl px-6" role="tablist">
          {([["steps", "Step by step"], ["checklist", "Checklist"]] as const).map(([k, label]) => (
            <button key={k} role="tab" aria-selected={tab === k} type="button" onClick={() => setTab(k)}
              className={`mr-7 border-b-[3px] py-3.5 text-lg font-medium ${tab === k ? "border-ink" : "border-transparent text-muted"}`}>{label}</button>
          ))}
        </div>
      </div>
      {error && <p role="alert" className="mx-auto max-w-xl px-6 pt-5 font-medium text-bad print:hidden">{error}</p>}

      <main className="mx-auto max-w-xl px-6 pb-16 print:max-w-none print:p-0">
        {tab === "steps" ? <Steps hire={hire} next={next} setItem={setItem} /> : <Checklist hire={hire} setItem={setItem} setInfo={setInfo} />}

        <div className="mt-12 grid gap-2 print:hidden">
          {hire.finished_at
            ? <button type="button" onClick={() => save({ finished: false })} className={btnLine}>Move back to in progress</button>
            : <button type="button" onClick={() => save({ finished: true })} className={next ? btnLine : btnDark}>Mark as finished <Arrow /></button>}
          {hire.finished_at && (confirmDelete ? (
            <div className="mt-3">
              <p className="mb-2 font-medium">Delete {hire.info.name}’s checklist for everyone? You can’t undo this.</p>
              <div className="flex gap-2">
                <button type="button" onClick={remove} className="flex-1 bg-bad px-4 py-3.5 font-medium text-paper">Delete</button>
                <button type="button" onClick={() => setConfirmDelete(false)} className="flex-1 px-4 py-3.5 font-medium shadow-[inset_0_0_0_1.5px_var(--ink)]">Keep it</button>
              </div>
            </div>
          ) : <button type="button" onClick={() => setConfirmDelete(true)} className="py-3 text-left font-medium text-bad">Delete this checklist</button>)}
        </div>
      </main>
    </>
  );
}

function Box({ on, onClick, label }: { on: boolean; onClick: () => void; label: string }) {
  return (
    <button type="button" role="checkbox" aria-checked={on} aria-label={label} onClick={onClick} className="grid h-11 w-11 shrink-0 place-items-center">
      <span className={`grid h-7 w-7 place-items-center border-2 border-ink print:h-4 print:w-4 print:border ${on ? "bg-ink print:bg-white" : "bg-paper"}`}>
        {on && <svg viewBox="0 0 20 20" className="h-5 w-5 text-paper print:h-3.5 print:w-3.5 print:text-black" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true"><path d="m4 10.5 4 4 8-9" /></svg>}
      </span>
    </button>
  );
}

function who(s?: ItemState) {
  if (!s?.done || !s.by) return "";
  return s.at ? `${s.by}, ${new Date(s.at).toLocaleDateString("en-US", { month: "short", day: "numeric" })}` : s.by;
}

function Steps({ hire, next, setItem }: { hire: Hire; next?: Step; setItem: SetItem }) {
  const [open, setOpen] = useState<string | null>(null); // null: follow the next step
  const current = open ?? next?.id ?? "";
  const dates = keyDates(hire.info.start);
  return (
    <FocusArea as="div">
      {!next && <p className="pt-9 text-[26px] leading-tight font-semibold">Everything is done.</p>}
      {PARTS.map((part) => (
        <section key={part}>
          <h2 className="pt-10 pb-4 text-[26px] leading-none font-semibold tracking-[-0.02em]">{part}</h2>
          <ol>
            {STEPS.filter((s) => s.part === part).map((s) => {
              const left = openItems(hire, s).length, isOpen = current === s.id, n = STEPS.indexOf(s) + 1;
              const needed = s.items.filter((k) => isNeeded(hire, k)).length;
              return (
                <li key={s.id} data-focus className={isOpen ? "border-t-2 border-ink" : "border-t border-line"}>
                  <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? "none" : s.id)}
                    className={`flex min-h-[62px] w-full items-center gap-4 py-3 text-left focus-row ${!left && !isOpen ? "text-muted" : ""}`}>
                    <span className={`grid h-8 w-8 shrink-0 place-items-center text-[15px] font-semibold ${!left ? "bg-tint" : next?.id === s.id ? "bg-accent" : "shadow-[inset_0_0_0_1.5px_var(--ink)]"}`}>{n}</span>
                    <span className="flex-1 text-[19px] leading-tight font-medium tracking-[-0.01em]">{s.title}</span>
                    <span className={`shrink-0 ${quiet}`}>{!needed ? "Not needed" : !left ? "Done" : next?.id === s.id ? "Next" : `${left} left`}</span>
                  </button>
                  {isOpen && (
                    <div className="focus-dim pb-6">
                      {s.due && dates && <p className="mb-2 font-semibold">{fmtDay(dates[s.due])}</p>}
                      {s.notes?.map((t) => <p key={t} className="mb-1.5">{t}</p>)}
                      <ul className="mt-3 -ml-2">
                        {s.items.map((k) => {
                          const need = isNeeded(hire, k), on = isDone(hire, k), label = ITEMS[k].label;
                          return (
                            <li key={k} className="flex items-center gap-1">
                              {need ? <Box on={on} label={label} onClick={() => setItem(k, { done: !on })} /> : <span className="h-11 w-11 shrink-0" />}
                              <span className={`flex-1 py-2 leading-tight ${need ? "" : "text-muted line-through"}`}>{label}
                                {need && on && who(hire.items[k]) && <span className={`block ${quiet}`}>{who(hire.items[k])}</span>}
                              </span>
                              {!on && <button type="button" onClick={() => setItem(k, { needed: !need })} aria-label={`${label}: ${need ? "not needed" : "needed"}`} className={`px-2 py-3 ${quiet}`}>{need ? "Not needed" : "Add back"}</button>}
                            </li>
                          );
                        })}
                      </ul>
                      {(s.docs || s.links) && (
                        <div className="mt-4 bg-tint px-4 py-3">
                          {s.docs?.map((d) => (
                            <a key={d} href={`/api/managers/docs/${d}`} target="_blank" className="block py-1.5 font-medium underline underline-offset-4">{DOCS.find((x) => x.id === d)!.name}</a>
                          ))}
                          {s.links?.map((l) => <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="block py-1.5 font-medium underline underline-offset-4">{l.name}</a>)}
                          {s.docs && s.docs.length > 1 && <Link href={`/managers/print?docs=${s.docs.join(",")}`} className="mt-2 flex items-center justify-between border-t border-line pt-3 pb-1 font-semibold">Print these together <Arrow /></Link>}
                        </div>
                      )}
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </section>
      ))}
    </FocusArea>
  );
}

function Field({ label, value, type, onSave }: { label: string; value: string; type: string; onSave: (v: string) => void }) {
  const [draft, setDraft] = useState<string | null>(null); // null: show what's saved
  return (
    <label className="block border-t border-line py-2 print:flex print:items-baseline print:gap-2 print:py-0.5">
      <span className={`${quiet} print:shrink-0 print:text-[12px]`}>{label}</span>
      <input type={type} value={draft ?? value} onChange={(e) => setDraft(e.target.value)} onBlur={() => { if (draft !== null) onSave(draft); setDraft(null); }}
        className="block w-full rounded-none bg-transparent py-1 text-lg outline-none focus:bg-tint print:py-0 print:text-sm" />
    </label>
  );
}

function Checklist({ hire, setItem, setInfo }: { hire: Hire; setItem: SetItem; setInfo: (k: InfoKey, v: string) => void }) {
  const [notes, setNotes] = useState<string | null>(null);
  const head = "pt-10 pb-4 text-[26px] leading-none font-semibold tracking-[-0.02em] print:mt-3 print:border print:border-black print:px-4 print:py-0.5 print:text-sm print:leading-normal print:tracking-normal";
  return (
    <div className="print:text-[12px] print:leading-tight">
      <h2 className="hidden text-center text-xl font-semibold print:block">New Hire Checklist</h2>
      <button type="button" onClick={() => window.print()} className={`${btnLine} mt-7 print:hidden`}>Print this checklist <Arrow /></button>
      <h3 className={head}>Employee Information</h3>
      <div className="grid grid-cols-1 gap-x-6 sm:grid-cols-2 print:grid-cols-2">
        {INFO_FIELDS.map((f) => <Field key={f.key} label={f.label} type={f.type} value={hire.info[f.key] ?? ""} onSave={(v) => setInfo(f.key, v)} />)}
      </div>
      {PAPER_SECTIONS.map((sec) => (
        <section key={sec}>
          <h3 className={head}>{sec}</h3>
          <div className={`flex gap-1 pt-2 ${quiet} print:hidden`}><span className="w-14 text-center">Needed</span><span className="w-14 text-center">Done</span></div>
          <ul className="print:columns-2 print:pt-1">
            {Object.entries(ITEMS).filter(([, i]) => i.section === sec).map(([k, i]) => {
              const need = isNeeded(hire, k), on = isDone(hire, k);
              return (
                <li key={k} className="flex break-inside-avoid items-center gap-1 border-b border-line print:border-0 [&_button]:print:h-5 [&_button]:print:w-6">
                  <span className="grid w-14 place-items-center print:w-auto print:grid-flow-col print:gap-1"><Box on={need} label={`${i.label} needed`} onClick={() => setItem(k, { needed: !need })} /><span className="hidden print:inline">Needed</span></span>
                  <span className="grid w-14 place-items-center print:w-auto print:grid-flow-col print:gap-1"><Box on={on} label={`${i.label} done`} onClick={() => setItem(k, { done: !on })} /><span className="hidden print:inline">Done</span></span>
                  <span className={`flex-1 py-2.5 pl-1 leading-tight print:py-0 ${need || on ? "" : "text-muted"}`}>{i.label}{who(hire.items[k]) && <span className={`block ${quiet} print:hidden`}>{who(hire.items[k])}</span>}</span>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
      <h3 className={head}>Usernames</h3>
      <p className={`pt-3 pb-2 ${quiet} print:hidden`}>Usernames only. Give passwords in person.</p>
      <div className="grid grid-cols-1 gap-x-6 sm:grid-cols-2 print:grid-cols-2">
        {LOGINS.map((l) => <Field key={l} label={l} type="text" value={hire.info[`login_${l}`] ?? ""} onSave={(v) => setInfo(`login_${l}`, v)} />)}
      </div>
      <h3 className={head}>Notes</h3>
      <textarea aria-label="Notes" rows={4} value={notes ?? hire.info.notes ?? ""} onChange={(e) => setNotes(e.target.value)}
        onBlur={() => { if (notes !== null) setInfo("notes", notes); setNotes(null); }}
        className="mt-3 block w-full rounded-none p-3 text-lg shadow-[inset_0_0_0_1.5px_var(--line)] outline-none focus:shadow-[inset_0_0_0_1.5px_var(--ink)] print:mt-1 print:resize-none print:p-1 print:text-sm print:shadow-none" />
    </div>
  );
}
