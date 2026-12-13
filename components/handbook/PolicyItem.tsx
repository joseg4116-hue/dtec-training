import { HandbookSection } from "@/data/handbook";
import { Highlighted } from "./Highlighted";

export function PolicyItem({
  section,
  query,
  open,
  onToggle,
}: {
  section: HandbookSection;
  query: string;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-t border-[#e4e2df]">
      <button type="button" aria-expanded={open} onClick={onToggle}
        className={`flex min-h-[52px] w-full items-baseline gap-4 py-3.5 text-left text-lg leading-snug ${open ? "font-medium" : ""}`}>
        {section.num && <span className="w-9 shrink-0 text-[15px] font-normal text-[#6b6763] tabular-nums">{section.num}</span>}
        <span><Highlighted text={section.title} query={query} /></span>
      </button>
      {open && (
        <div className="space-y-4 pb-7 text-[17px] leading-[1.55]">
          {section.paragraphs.map((p, i) => <p key={i}><Highlighted text={p} query={query} /></p>)}
        </div>
      )}
    </div>
  );
}
