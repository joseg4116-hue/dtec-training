"use client";
import Link from "next/link";
import { Arrow, btnDark, btnLine, LangButton, TopBar } from "@/components/CrewUI";
import Terrain from "@/components/Terrain";
import { APPS } from "@/lib/apps";
import { listTrainings } from "@/lib/trainings";
import { useCrew } from "@/lib/useCrew";

const at = (i: number) => ({ "--i": i }) as React.CSSProperties;

export default function Home() {
  const { lang, setLang, passed, ready } = useCrew();
  const es = lang === "es";
  const next = ready ? listTrainings(lang, passed).find((t) => !t.passed) : undefined;

  return (
    <div className="crew-ui bg-band flex flex-col">
      <TopBar left={null} right={<LangButton lang={lang} setLang={setLang} />} />
      <main className="hero hero-live bg-band flex flex-1 flex-col">
        <Terrain />
        <div className="mx-auto flex w-full max-w-xl flex-1 flex-col px-6">
          <section className="flex flex-1 flex-col justify-center py-10">
            <h1 className="reveal text-[64px] leading-none font-semibold tracking-[-0.035em] max-[359px]:text-[46px]">{es ? "Capacitación" : "Training"}</h1>
            <p style={at(1)} className="reveal mt-3 mb-9 min-h-[1.4em] text-[21px] text-accent">
              {!ready ? "" : next ? `${es ? "Sigue" : "Up next"}: ${next.name}` : es ? "Todo listo" : "All done"}
            </p>
            <div style={at(2)} className="reveal grid gap-2">
              {next && <a href={next.lesson} className={btnDark}>{es ? "Empezar lección" : "Start lesson"} <Arrow /></a>}
              <Link href="/training" className={btnLine}>{es ? "Ver todas" : "All trainings"} <Arrow /></Link>
            </div>
          </section>

          <nav aria-label={es ? "Herramientas" : "Tools"}>
            <ul className="border-t border-white/20">
              {APPS.map((a, i) => (
                <li key={a.id} style={at(3 + i)} className="reveal border-b border-white/20">
                  <Link href={`/apps/${a.id}`} className="press flex min-h-[84px] items-center justify-between gap-4 py-4">
                    <span>
                      <span className="block text-[26px] leading-none font-semibold tracking-[-0.02em]">{a.name[lang]}</span>
                      <span className="mt-1.5 block text-[15px] text-muted">{a.about[lang]}</span>
                    </span>
                    <Arrow />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="pt-3 pb-[calc(env(safe-area-inset-bottom,0px)+16px)]">
            <Link href="/managers" className="inline-block py-2 text-[15px] font-medium text-muted">{es ? "Para gerentes" : "For managers"}</Link>
          </p>
        </div>
      </main>
    </div>
  );
}
