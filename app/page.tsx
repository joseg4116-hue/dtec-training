"use client";
import Link from "next/link";
import AppArt from "@/components/AppArt";
import { Arrow, btnDark, btnLine, LangButton, TopBar } from "@/components/CrewUI";
import FocusArea, { Panel } from "@/components/Focus";
import Terrain from "@/components/Terrain";
import { APPS } from "@/lib/apps";
import { listTrainings } from "@/lib/trainings";
import { useCrew } from "@/lib/useCrew";

const LOOKS = ["bg-paper", "bg-accent"];

export default function Home() {
  const { lang, setLang, passed, ready } = useCrew();
  const es = lang === "es";
  const next = ready ? listTrainings(lang, passed).find((t) => !t.passed) : undefined;

  return (
    <div className="crew-ui">
      <TopBar left={null} right={<LangButton lang={lang} setLang={setLang} />} />
      <FocusArea>
        <Panel main look="hero hero-live bg-band" height="min-h-[70vh]" behind={<Terrain />} title={es ? "Capacitación" : "Training"}
          actions={<>
            {next && <a href={next.lesson} className={btnDark}>{es ? "Empezar lección" : "Start lesson"} <Arrow /></a>}
            <Link href="/training" className={btnLine}>{es ? "Ver todas" : "All trainings"} <Arrow /></Link>
          </>}>
          <p className="-mt-4 min-h-[1.4em] text-[21px] text-accent">
            {!ready ? "" : next ? `${es ? "Sigue" : "Up next"}: ${next.name}` : es ? "Todo listo" : "All done"}
          </p>
        </Panel>
        {APPS.map((a, i) => (
          <Panel key={a.id} look={LOOKS[i % LOOKS.length]} height="min-h-[56vh]" title={a.name[lang]}
            actions={<Link href={`/apps/${a.id}`} className={btnDark}>{es ? "Abrir" : "Open"} {a.name[lang]} <Arrow /></Link>}>
            <p className="-mt-4 mb-8 text-lg">{a.about[lang]}</p>
            <AppArt id={a.id} />
          </Panel>
        ))}
      </FocusArea>
      <footer className="bg-band">
        <div className="mx-auto max-w-xl px-6 pt-4 pb-[calc(env(safe-area-inset-bottom,0px)+18px)]">
          <Link href="/managers" className="inline-flex items-center gap-3 py-2.5 font-medium">{es ? "Para gerentes" : "For managers"} <Arrow /></Link>
        </div>
      </footer>
    </div>
  );
}
