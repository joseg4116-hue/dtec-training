import { Lang } from "@/types/module";

/** Crew apps that open inside this one. next.config.ts serves each app's files under /embed/<id>/. */
export const APPS: { id: string; name: Record<Lang, string>; about: Record<Lang, string> }[] = [
  { id: "measure", name: { en: "Measure", es: "Medir" }, about: { en: "Areas and lengths with GPS", es: "Áreas y distancias con GPS" } },
  { id: "gear", name: { en: "Gear Room", es: "Gear Room" }, about: { en: "Gear and inventory", es: "Equipo e inventario" } },
  { id: "safety", name: { en: "Safety Hub", es: "Safety Hub" }, about: { en: "Friday safety meetings", es: "Reuniones de seguridad de los viernes" } },
];
