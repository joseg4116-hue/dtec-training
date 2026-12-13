import { Lang } from "@/types/module";
import { HandbookSection } from "@/data/handbook";
import { rowText } from "@/components/CrewUI";

const LABELS = {
  en: { toggle: "About this handbook", revised: "Revised" },
  es: { toggle: "Sobre este manual", revised: "Revisado el" },
};

export function DisclaimerNotice({
  lang,
  disclaimer,
  revised,
  introSections,
  open,
  onToggle,
}: {
  lang: Lang;
  disclaimer: string;
  revised: string;
  introSections: HandbookSection[];
  open: boolean;
  onToggle: () => void;
}) {
  const t = LABELS[lang];
  return (
    <section className={open ? "border-y-2 border-[#2d2926] pb-6" : "border-y border-[#e4e2df]"}>
      <button type="button" aria-expanded={open} onClick={onToggle} className={rowText}>{t.toggle}</button>
      {open && (
        <div className="space-y-7 leading-[1.55]">
          <div>
            <p>{disclaimer}</p>
            <p className="mt-3 text-[15px] text-[#6b6763]">{t.revised} {revised}</p>
          </div>
          {introSections.map((s) => (
            <div key={s.id} className="space-y-4">
              <h3 className="text-lg font-medium">{s.title}</h3>
              {s.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
