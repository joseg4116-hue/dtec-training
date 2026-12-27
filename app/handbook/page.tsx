"use client";
import FocusArea from "@/components/Focus";
import { handbookDocs, HandbookSection } from "@/data/handbook";
import { handbookCategories } from "@/data/handbookCategories";
import { BackLink, LangButton, TopBar } from "@/components/CrewUI";
import { useLang } from "@/lib/useCrew";
import { useMemo, useState, useEffect } from "react";
import { DisclaimerNotice } from "@/components/handbook/DisclaimerNotice";
import { CategorySection } from "@/components/handbook/CategorySection";

const LABELS = {
  en: {
    heading: "Employee Handbook",
    searchPlaceholder: "Search, e.g. PTO",
    clear: "Clear",
    noResults: (q: string) => `No results for "${q}". Try another word.`,
    resultsCount: (n: number) => `${n} polic${n === 1 ? "y" : "ies"} match`,
    home: "Back",
  },
  es: {
    heading: "Manual del Empleado",
    searchPlaceholder: "Buscar, ej. PTO",
    clear: "Borrar",
    noResults: (q: string) => `Sin resultados para "${q}". Prueba con otra palabra.`,
    resultsCount: (n: number) => `${n} polític${n === 1 ? "a" : "as"} coincide${n === 1 ? "" : "n"}`,
    home: "Atrás",
  },
};

export default function HandbookPage() {
  const { lang, setLang } = useLang();
  const [query, setQuery] = useState("");
  const [categoryOpen, setCategoryOpen] = useState<Record<string, boolean>>({});
  const [policyOpen, setPolicyOpen] = useState<Record<string, boolean>>({});
  const [disclaimerOpen, setDisclaimerOpen] = useState(false);

  useEffect(() => {
    if (window.location.hash === "#es") setLang("es"); // old links
  }, [setLang]);

  const t = LABELS[lang];
  const doc = handbookDocs[lang];
  const categories = handbookCategories[lang];
  const q = query.trim().toLowerCase();
  const searching = q.length > 0;

  const introSections = useMemo(
    () => doc.sections.filter((s) => s.num === null),
    [doc]
  );

  const sectionsByNum = useMemo(() => {
    const map = new Map<string, HandbookSection>();
    for (const s of doc.sections) if (s.num) map.set(s.num, s);
    return map;
  }, [doc]);

  function matches(s: HandbookSection) {
    return (
      s.title.toLowerCase().includes(q) ||
      s.paragraphs.some((p) => p.toLowerCase().includes(q))
    );
  }

  const groupedCategories = useMemo(() => {
    return categories
      .map((cat) => {
        const allSections = cat.nums
          .map((n) => sectionsByNum.get(n))
          .filter((s): s is HandbookSection => !!s);
        const sections = searching ? allSections.filter(matches) : allSections;
        return { ...cat, sections };
      })
      .filter((cat) => !searching || cat.sections.length > 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categories, sectionsByNum, searching, q]);

  const totalMatches = useMemo(
    () => groupedCategories.reduce((n, c) => n + c.sections.length, 0),
    [groupedCategories]
  );

  function toggleCategory(id: string) {
    setCategoryOpen((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function togglePolicy(id: string) {
    setPolicyOpen((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <div className="crew-ui">
      <TopBar left={<BackLink>{t.home}</BackLink>} right={<LangButton lang={lang} setLang={setLang} />} />
      <h1 className="reveal mx-auto max-w-xl px-6 pt-9 pb-5 text-[44px] leading-none font-semibold tracking-[-0.025em]">{t.heading}</h1>

      <div className="sticky top-0 z-10 bg-paper">
        <div className="mx-auto max-w-xl px-6 py-3">
          <div className="flex shadow-[inset_0_0_0_1.5px_var(--ink)] focus-within:shadow-[inset_0_0_0_2.5px_var(--ink)]">
            <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t.searchPlaceholder} aria-label={t.searchPlaceholder}
              className="min-w-0 flex-1 bg-transparent px-5 py-4 text-lg placeholder:text-muted" style={{ outline: "none" }} />
            {query && <button type="button" onClick={() => setQuery("")} className="px-5 text-[15px] font-medium">{t.clear}</button>}
          </div>
          {searching && <p className="pt-2 text-[15px] text-muted" role="status">{totalMatches > 0 ? t.resultsCount(totalMatches) : t.noResults(query.trim())}</p>}
        </div>
      </div>

      <FocusArea off={searching} className="mx-auto max-w-xl px-6 pt-3 pb-16">
        {groupedCategories.map((cat) => (
          <CategorySection
            key={cat.id}
            label={cat.label}
            sections={cat.sections}
            query={query}
            open={searching || !!categoryOpen[cat.id]}
            onToggleCategory={() => toggleCategory(cat.id)}
            openPolicies={policyOpen}
            onTogglePolicy={togglePolicy}
            forceOpenPolicies={searching}
          />
        ))}
        {!searching && (
          <DisclaimerNotice
            lang={lang}
            disclaimer={doc.disclaimer}
            revised={doc.revised}
            introSections={introSections}
            open={disclaimerOpen}
            onToggle={() => setDisclaimerOpen((v) => !v)}
          />
        )}
      </FocusArea>
    </div>
  );
}
