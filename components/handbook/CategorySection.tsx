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
    <section className={open ? "border-t-2 border-[#2d2926] pb-4" : "border-t border-[#e4e2df]"}>
      <button type="button" aria-expanded={open} onClick={onToggleCategory} className={rowText}>
        {label}
        <span className="shrink-0 text-[15px] font-normal tracking-normal text-[#6b6763]">{sections.length}</span>
      </button>
      {open && sections.map((s) => (
        <PolicyItem key={s.id} section={s} query={query} open={forceOpenPolicies || !!openPolicies[s.id]} onToggle={() => onTogglePolicy(s.id)} />
      ))}
    </section>
  );
}
