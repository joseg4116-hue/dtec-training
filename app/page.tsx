"use client";
import Link from "next/link";
import { Arrow, LangButton, TopBar } from "@/components/CrewUI";
import { APPS } from "@/lib/apps";
import { listTrainings } from "@/lib/trainings";
import { useCrew } from "@/lib/useCrew";

export default function Home() {
  const { lang, setLang, passed, ready } = useCrew();
  const es = lang === "es";
  const next = ready ? listTrainings(lang, passed).find((t) => !t.passed) : undefined;
  const rows = [
    { href: "/training", name: es ? "Capacitación" : "Training", about: next ? `${es ? "Sigue" : "Up next"}: ${next.name}` : es ? "Lecciones y exámenes" : "Lessons and quizzes" },
    ...APPS.map((a) => ({ href: `/apps/${a.id}`, name: a.name[lang], about: a.about[lang] })),
  ];

  return (
    <div className="crew-ui bg-band flex flex-col">
      <TopBar left={null} right={<LangButton lang={lang} setLang={setLang} />} />
      <main className="hero bg-band flex flex-1 flex-col">
        <h1 className="sr-only">DTEC</h1>
        <ul className="mx-auto w-full max-w-xl flex-1 px-6 pt-4">
          {rows.map((r, i) => (
            <li key={r.href} style={{ "--i": i } as React.CSSProperties} className="reveal border-b border-white/20 last:border-0">
              <Link href={r.href} className="press flex min-h-[124px] items-center justify-between gap-4 py-5">
                <span>
                  <span className="block text-[40px] leading-none font-semibold tracking-[-0.025em]">{r.name}</span>
                  <span className={`mt-2.5 block ${i === 0 && next ? "text-accent" : "text-muted"}`}>{r.about}</span>
                </span>
                <Arrow />
              </Link>
            </li>
          ))}
        </ul>
        <p className="mx-auto w-full max-w-xl px-6 pt-4 pb-[calc(env(safe-area-inset-bottom,0px)+20px)]">
          <Link href="/managers" className="inline-block py-2 text-[15px] font-medium text-muted">{es ? "Para gerentes" : "For managers"}</Link>
        </p>
      </main>
    </div>
  );
}
