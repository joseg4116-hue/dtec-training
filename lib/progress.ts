import { modules } from "@/data/modules";
import { Category } from "@/types/module";

export const CATEGORIES: { key: Category; label: string; labelEs: string; visible: number[]; comingSoon: number[] }[] = [
  { key: "welcome",    label: "Welcome",              labelEs: "Bienvenida",              visible: [0, 1],             comingSoon: [] },
  { key: "stormwater", label: "Stormwater Training",  labelEs: "Capacitación de Aguas Pluviales", visible: [0, 1, 2, 3, 4, 5], comingSoon: [] },
  { key: "field-ops",  label: "Field Operations",     labelEs: "Operaciones de Campo",    visible: [0],                comingSoon: [] },
  { key: "advanced",   label: "Advanced & Specialty", labelEs: "Avanzado y Especialidad", visible: [0],                comingSoon: [] },
];

/** One trackable training: passing either language version counts. */
export type TrainingItem = { category: Category; title: string; ids: string[] };

export const TRAINING_ITEMS: TrainingItem[] = CATEGORIES.flatMap((cat) => {
  const items: TrainingItem[] = cat.visible.map((num) => {
    const versions = modules.filter((m) => m.moduleNum === num && m.category === cat.key);
    const en = versions.find((m) => m.lang === "en");
    return { category: cat.key, title: en?.title ?? versions[0]?.title ?? "", ids: versions.map((v) => v.id) };
  });
  if (cat.key === "advanced") items.push({ category: "advanced", title: "Driver Training", ids: ["driver-training"] });
  return items;
});

export function isItemPassed(item: TrainingItem, passed: Set<string>) {
  return item.ids.some((id) => passed.has(id));
}

/** First training not passed yet, in home-page order, with a link per language. */
export function nextItem(passed: Set<string>) {
  const item = TRAINING_ITEMS.find((i) => !isItemPassed(i, passed));
  if (!item) return null;
  const links = item.ids.map((id) => {
    const lang = modules.find((m) => m.id === id)?.lang;
    return lang
      ? { href: `/modules/${id}/lesson`, label: lang === "es" ? "Español" : "English" }
      : { href: "/driver-training.html", label: "Open · Abrir" };
  });
  return { title: item.title, links };
}

export function summarize(passed: Set<string>) {
  const byCat = CATEGORIES.map((cat) => {
    const items = TRAINING_ITEMS.filter((i) => i.category === cat.key);
    const done = items.filter((i) => isItemPassed(i, passed)).length;
    return { ...cat, total: items.length, done, earned: items.length > 0 && done === items.length };
  });
  const total = TRAINING_ITEMS.length;
  const done = TRAINING_ITEMS.filter((i) => isItemPassed(i, passed)).length;
  return { byCat, total, done, allDone: total > 0 && done === total };
}
