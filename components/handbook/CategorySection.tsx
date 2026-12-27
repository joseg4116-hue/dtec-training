import { HandbookSection } from "@/data/handbook";
import { PolicyItem } from "./PolicyItem";
import { rowText } from "@/components/CrewUI";

export function CategorySection({
  label,
  sections,
  query,
  open,
  onToggleCategory,
  openPolicies,
  onTogglePolicy,
  forceOpenPolicies,
}: {
  label: string;
  sections: HandbookSection[];
  query: string;
  open: boolean;
  onToggleCategory: () => void;
  openPolicies: Record<string, boolean>;
  onTogglePolicy: (id: string) => void;
  forceOpenPolicies: boolean;
}) {
  return (
    <section data-focus className={open ? "border-t-2 border-ink pb-4" : "border-t border-line"}>
      <button type="button" aria-expanded={open} onClick={onToggleCategory} className={rowText}>
        <span className="focus-title">{label}</span>
        <span className="focus-dim shrink-0 text-[15px] font-normal tracking-normal text-muted">{sections.length}</span>
      </button>
      {open && <div className="focus-dim">{sections.map((s) => (
        <PolicyItem key={s.id} section={s} query={query} open={forceOpenPolicies || !!openPolicies[s.id]} onToggle={() => onTogglePolicy(s.id)} />
      ))}</div>}
    </section>
  );
}
