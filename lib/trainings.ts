import { modules } from "@/data/modules";
import { TRAINING_ITEMS, isItemPassed } from "@/lib/progress";
import { Category, Lang } from "@/types/module";

/** Short names for the home list. Keyed by the first module id of each training. */
const NAMES: Record<string, Record<Lang, string>> = {
  "core-values-en": { en: "Core Values", es: "Valores Fundamentales" },
  "dtec-way-en": { en: "The DTEC Way", es: "La Manera DTEC" },
  "00-en": { en: "Introduction", es: "Introducción" },
  "01-en": { en: "Sediment vs. Erosion", es: "Sedimento vs. Erosión" },
  "02-en": { en: "Silt Fence", es: "Silt Fence" },
  "03-en": { en: "Straw Wattle", es: "Straw Wattle" },
  "04-en": { en: "Inlet Protection", es: "Protección de Inlets" },
  "05-en": { en: "Erosion Control Blanket", es: "Manta de Control de Erosión" },
  "field-bmp-en": { en: "Reading BMP Plans", es: "Leer Planos de BMP" },
  "dot-en": { en: "Talking to DOT", es: "Hablando con el DOT" },
  "driver-training": { en: "Road Signs", es: "Señales de Tránsito" },
};

export const SECTIONS: { key: Category; name: Record<Lang, string> }[] = [
  { key: "welcome", name: { en: "Welcome", es: "Bienvenida" } },
  { key: "stormwater", name: { en: "Stormwater", es: "Aguas pluviales" } },
  { key: "field-ops", name: { en: "Field", es: "Campo" } },
  { key: "advanced", name: { en: "Advanced", es: "Avanzado" } },
];

export type Training = { id: string; category: Category; name: string; lesson: string; quiz?: string; passed: boolean };

/** Every training in home-page order, with names and links in the chosen language. */
export function listTrainings(lang: Lang, passed: Set<string>): Training[] {
  return TRAINING_ITEMS.map((item) => {
    const versions = modules.filter((m) => item.ids.includes(m.id));
    const key = versions.find((m) => m.lang === "en")?.id ?? item.ids[0];
    const mod = versions.find((m) => m.lang === lang) ?? versions[0];
    return {
      id: key,
      category: item.category,
      name: NAMES[key]?.[lang] ?? mod?.title ?? item.title,
      lesson: mod ? `/modules/${mod.id}/lesson` : "/driver-training.html",
      quiz: mod ? `/modules/${mod.id}/quiz` : undefined,
      passed: isItemPassed(item, passed),
    };
  });
}

/** Short name of the training a module id belongs to, e.g. "04-es" -> "Protección de Inlets". */
export function trainingName(moduleId: string, lang: Lang) {
  const item = TRAINING_ITEMS.find((i) => i.ids.includes(moduleId));
  const key = item?.ids.find((id) => NAMES[id]);
  return (key && NAMES[key][lang]) ?? item?.title ?? "";
}
