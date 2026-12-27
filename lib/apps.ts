import { Lang } from "@/types/module";

/** Crew apps on the home screen. Safety Hub is for managers: app/managers/safety. next.config.ts serves each app's files under /embed/<id>/. */
export const APPS: { id: string; name: Record<Lang, string>; about: Record<Lang, string> }[] = [
  { id: "measure", name: { en: "Measure", es: "Medir" }, about: { en: "Areas and lengths with GPS", es: "Áreas y distancias con GPS" } },
  { id: "gear", name: { en: "Gear Room", es: "Gear Room" }, about: { en: "Gear and inventory", es: "Equipo e inventario" } },
];
