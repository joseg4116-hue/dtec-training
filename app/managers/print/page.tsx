"use client";
import { useEffect, useRef, useState } from "react";
import { Arrow, btnDark, btnLine } from "@/components/CrewUI";
import Gate from "@/components/managers/Gate";
import { Doc, DOC_GROUPS, DOCS } from "@/data/onboarding";

export default function PrintPage() {
  return <Gate back={{ href: "/managers/hires", label: "New hires" }}><PrintDocs /></Gate>;
}

const forLang = (l: "en" | "es") => new Set<string>(DOCS.filter((d) => !d.lang || d.lang === l).map((d) => d.id));

function PrintDocs() {
  const [lang, setLang] = useState<"en" | "es">("en");
  const [picked, setPicked] = useState<Set<string>>(() => forLang("en"));
  const [duplex, setDuplex] = useState(true);
  const [busy, setBusy] = useState(0);            // how many documents are ready so far
  const [pdf, setPdf] = useState("");
  const [error, setError] = useState("");
  const frame = useRef<HTMLIFrameElement>(null);

  useEffect(() => {  // "Print these together" on a step sends its list here
    const want = new URLSearchParams(window.location.search).get("docs")?.split(",");
    const ok = want?.filter((id) => DOCS.some((d) => d.id === id));
    if (ok?.length) setPicked(new Set(ok));
  }, []);
  useEffect(() => () => { if (pdf) URL.revokeObjectURL(pdf); }, [pdf]);

  const change = (s: Set<string>) => { setPicked(s); setPdf(""); setError(""); };
  const toggle = (id: string) => { const s = new Set(picked); if (!s.delete(id)) s.add(id); change(s); };
  const list = DOCS.filter((d) => picked.has(d.id));
  const pages = list.reduce((n, d) => n + d.pages, 0);

  const build = async () => {
    setError(""); setBusy(1);
    try {
      const { PDFDocument } = await import("pdf-lib");
      const out = await PDFDocument.create();
      out.setTitle("DTEC new hire documents");
      for (const [i, d] of list.entries()) {
        setBusy(i + 1);
        const res = await fetch(`/api/managers/docs/${d.id}`);
        if (!res.ok) throw new Error(d.name);
        const src = await PDFDocument.load(await res.arrayBuffer());
        for (const p of await out.copyPages(src, src.getPageIndices())) out.addPage(p);
        // Keep each document on its own sheet when printing on both sides.
        if (duplex && src.getPageCount() % 2 && i < list.length - 1) out.addPage([612, 792]);
      }
      const bytes = await out.save();
      setPdf(URL.createObjectURL(new Blob([new Uint8Array(bytes)], { type: "application/pdf" })));
    } catch (e) { setError(`Couldn’t get the documents ready${e instanceof Error && DOCS.some((d) => d.name === e.message) ? `: ${e.message}` : ""}. Try again.`); }
    setBusy(0);
  };

  return (
    <>
      <div className="hero bg-band">
        <div className="mx-auto max-w-xl px-6 pt-7 pb-6">
          <h1 className="text-[40px] leading-none font-semibold tracking-[-0.025em]">Print the documents</h1>
          <p className="mt-3 mb-6">{list.length} {list.length === 1 ? "document" : "documents"}, {pages} pages. Uncheck what you don’t need.</p>
          {pdf ? (
            <div className="grid gap-2">
              <button type="button" onClick={() => { frame.current?.contentWindow?.focus(); frame.current?.contentWindow?.print(); }} className={btnDark}>Print <Arrow /></button>
              <a href={pdf} target="_blank" className={btnLine}>Open as one PDF <Arrow /></a>
              <p className="text-[15px]">On a phone, open the PDF and print from there.</p>
            </div>
          ) : (
            <button type="button" disabled={!list.length || busy > 0} onClick={build} className={`${btnDark} disabled:opacity-60`}>
              {busy ? `Getting ${busy} of ${list.length} ready` : "Get them ready to print"} {!busy && <Arrow />}
            </button>
          )}
          {error && <p role="alert" className="mt-3 font-medium">{error}</p>}
        </div>
      </div>
      {pdf && <iframe ref={frame} src={pdf} title="Documents to print" className="fixed h-0 w-0 border-0" />}
      <main className="mx-auto max-w-xl px-6 pb-16">
        <fieldset disabled={busy > 0}>
          <div className="mt-7 flex gap-2 text-center font-medium">
            {([["en", "English"], ["es", "Spanish"]] as const).map(([l, name]) => (
              <button key={l} type="button" aria-pressed={lang === l} onClick={() => { setLang(l); change(forLang(l)); }}
                className={`flex-1 px-4 py-3 ${lang === l ? "bg-ink text-paper" : "shadow-[inset_0_0_0_1.5px_var(--ink)]"}`}>{name}</button>
            ))}
          </div>
          {lang === "es" && <p className="mt-3 text-[15px] text-muted">Only the benefits guide and emergency contact form come in Spanish. The rest is in English.</p>}
          <label className="mt-5 flex items-center gap-3 font-medium"><Check on={duplex} onChange={() => { setDuplex(!duplex); setPdf(""); }} /> Printing on both sides: start each document on a new sheet</label>
          {DOC_GROUPS.map((g) => (
            <section key={g}>
              <h2 className="pt-10 pb-4 text-[26px] leading-none font-semibold tracking-[-0.02em]">{g}</h2>
              <ul>{DOCS.filter((d) => d.group === g).map((d) => <Line key={d.id} d={d} on={picked.has(d.id)} toggle={() => toggle(d.id)} />)}</ul>
            </section>
          ))}
        </fieldset>
      </main>
    </>
  );
}

const Check = ({ on, onChange }: { on: boolean; onChange: () => void }) => <input type="checkbox" checked={on} onChange={onChange} className="h-6 w-6 shrink-0 accent-ink" />;

function Line({ d, on, toggle }: { d: Doc; on: boolean; toggle: () => void }) {
  return (
    <li className="flex items-center gap-3 border-t border-line">
      <label className="flex min-h-[56px] flex-1 items-center gap-3 py-2 text-lg leading-tight font-medium"><Check on={on} onChange={toggle} /> {d.name}</label>
      <span className="shrink-0 text-[15px] text-muted">{d.pages} {d.pages === 1 ? "page" : "pages"}</span>
      <a href={`/api/managers/docs/${d.id}`} target="_blank" aria-label={`Open ${d.name}`} className="shrink-0 px-1 py-3 text-[15px] font-medium underline underline-offset-4">Open</a>
    </li>
  );
}
