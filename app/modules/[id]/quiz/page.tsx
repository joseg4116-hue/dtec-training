"use client";
import { useParams } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { getQuizBank, QuizQuestion } from "@/data/quiz";
import { modules } from "@/data/modules";
import Link from "next/link";
import { Volume2, VolumeX } from "lucide-react";
import { feedback, useMuted } from "@/lib/feedback";
import Confetti from "@/components/Confetti";
import { Arrow, BackLink, btnDark, btnLine, CountUp, TopBar } from "@/components/CrewUI";
import { trainingName } from "@/lib/trainings";

const EMAIL_KEY = "dtec_email";

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

type SessionQuestion = {
  original: QuizQuestion;
  shuffledOptions: string[];
  correctShuffledIndex: number;
};

function buildSession(questions: QuizQuestion[], count: number): SessionQuestion[] {
  return shuffle(questions).slice(0, count).map((q) => {
    const indexed = q.options.map((opt, i) => ({ opt, correct: i === q.correctIndex }));
    const shuffled = shuffle(indexed);
    return {
      original: q,
      shuffledOptions: shuffled.map((x) => x.opt),
      correctShuffledIndex: shuffled.findIndex((x) => x.correct),
    };
  });
}

export default function QuizPage() {
  const { id } = useParams<{ id: string }>();
  const bank   = getQuizBank(id);
  const module = modules.find((m) => m.id === id);

  const [email, setEmail]         = useState("");
  const [emailDraft, setEmailDraft] = useState("");
  const [phase, setPhase]         = useState<"loading" | "ready" | "quiz" | "result">("loading");
  const [session, setSession]     = useState<SessionQuestion[]>([]);
  const [current, setCurrent]     = useState(0);
  const [selected, setSelected]   = useState<number | null>(null);
  const [answers, setAnswers]     = useState<boolean[]>([]);
  const [muted, toggleMute]       = useMuted();
  const emailInputRef = useRef<HTMLInputElement>(null);
  const startedAtRef  = useRef<number>(0);
  const missedRef     = useRef<string[]>([]);

  const isES = id.endsWith("-es");
  const name = trainingName(id, isES ? "es" : "en");
  const t = {
    title:      isES ? "Examen" : "Quiz",
    about:      isES ? `${bank?.questionsPerSession} preguntas. Necesitas 80% para aprobar.` : `${bank?.questionsPerSession} questions. You need 80% to pass.`,
    emailLabel: isES ? "Tu correo, para guardar el resultado" : "Your email, to save your result",
    savingAs:   isES ? "Se guarda para" : "Saving for",
    change:     isES ? "Cambiar" : "Change",
    startQuiz:  isES ? "Comenzar examen" : "Start quiz",
    next:       isES ? "Siguiente" : "Next",
    finish:     isES ? "Ver resultado" : "See result",
    passed:     isES ? "Aprobado" : "Passed",
    failed:     isES ? "Todavía no" : "Not yet",
    needed:     isES ? "Necesitas 80% para aprobar." : "You need 80% to pass.",
    retake:     isES ? "Intentar de nuevo" : "Try again",
    backLesson: isES ? "Volver a la lección" : "Back to lesson",
    more:       isES ? "Más capacitaciones" : "More trainings",
    home:       isES ? "Inicio" : "Home",
    noQuiz:     isES ? "No hay examen disponible." : "No quiz available for this module.",
    right:      isES ? "Correcta" : "Correct",
    wrong:      isES ? "Incorrecta" : "Missed",
    mute:       isES ? "Silenciar" : "Mute",
    unmute:     isES ? "Activar sonido" : "Unmute",
  };

  useEffect(() => {
    const saved = localStorage.getItem(EMAIL_KEY) ?? "";
    setEmail(saved);
    setEmailDraft(saved);
    setPhase("ready");
  }, []);

  const startSession = () => {
    if (!bank) return;
    const trimmed = emailDraft.trim().toLowerCase();
    if (!trimmed) {
      emailInputRef.current?.focus();
      return;
    }
    localStorage.setItem(EMAIL_KEY, trimmed);
    setEmail(trimmed);
    setSession(buildSession(bank.questions, bank.questionsPerSession));
    setCurrent(0);
    setSelected(null);
    setAnswers([]);
    startedAtRef.current = Date.now();
    missedRef.current = [];
    setPhase("quiz");
  };

  if (!bank || !module) {
    return (
      <div className="crew-ui">
        <TopBar left={<BackLink>{t.home}</BackLink>} right={null} />
        <p className="mx-auto max-w-xl px-6 pt-12 text-[28px] font-semibold">{t.noQuiz}</p>
      </div>
    );
  }

  const total  = bank.questionsPerSession;
  const score  = answers.filter(Boolean).length;
  const passed = score / total >= bank.passingScore;

  const handleSelect = (i: number) => {
    if (selected !== null) return;
    setSelected(i);
    if (i === session[current].correctShuffledIndex) feedback.correct();
    else feedback.wrong();
  };

  const handleNext = () => {
    if (selected === null) return;
    const q = session[current];
    const correct     = selected === q.correctShuffledIndex;
    const newAnswers  = [...answers, correct];
    if (!correct) missedRef.current.push(q.original.question);
    setAnswers(newAnswers);

    if (current + 1 >= total) {
      const finalScore  = newAnswers.filter(Boolean).length;
      const finalPassed = finalScore / total >= bank.passingScore;
      fetch("/api/results", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          module_id: id,
          lang: isES ? "es" : "en",
          score: finalScore,
          total,
          passed: finalPassed,
          started_at: new Date(startedAtRef.current).toISOString(),
          duration_seconds: Math.round((Date.now() - startedAtRef.current) / 1000),
          missed_questions: missedRef.current,
        }),
      }).catch(() => {});
      if (finalPassed) setTimeout(() => feedback.pass(), 250);
      setPhase("result");
    } else {
      setCurrent((c) => c + 1);
      setSelected(null);
    }
  };

  const muteBtn = (
    <button type="button" onClick={toggleMute} aria-label={muted ? t.unmute : t.mute} className="-mr-3 p-3">
      {muted ? <VolumeX size={20} strokeWidth={1.8} /> : <Volume2 size={20} strokeWidth={1.8} />}
    </button>
  );
  const topBar = <TopBar left={<BackLink>{t.home}</BackLink>} right={muteBtn} />;

  if (phase === "loading") return <div className="crew-ui">{topBar}</div>;

  // ── Ready screen ─────────────────────────────────────────────────────────
  if (phase === "ready") {
    return (
      <div className="crew-ui">
        {topBar}
        <div className="bg-[#d4c304]">
          <form className="mx-auto max-w-xl px-6 pt-7 pb-6" onSubmit={(e) => { e.preventDefault(); startSession(); }}>
            <p className="text-[15px] font-medium">{name}</p>
            <h1 className="reveal mt-1 text-[56px] leading-none font-semibold tracking-[-0.025em]">{t.title}</h1>
            <p className="mt-4 mb-9">{t.about}</p>
            {email ? null : (
              <>
                <label htmlFor="quiz-email" className="mb-2 block text-[15px] font-medium">{t.emailLabel}</label>
                <input id="quiz-email" ref={emailInputRef} type="email" required autoComplete="email" value={emailDraft}
                  onChange={(e) => setEmailDraft(e.target.value)} placeholder={isES ? "tu@correo.com" : "you@email.com"}
                  className="mb-2 w-full rounded-none bg-white px-5 py-4 text-lg outline-none placeholder:text-[#6b6763] focus:ring-2 focus:ring-[#2d2926]" />
              </>
            )}
            <button type="submit" className={btnDark}>{t.startQuiz} <Arrow /></button>
            {email && (
              <p className="mt-3 flex flex-wrap items-center justify-between gap-x-4 text-[15px]">
                <span className="break-all">{t.savingAs} {email}</span>
                <button type="button" onClick={() => { setEmail(""); setEmailDraft(""); }} className="py-2 font-medium underline underline-offset-4">{t.change}</button>
              </p>
            )}
          </form>
        </div>
      </div>
    );
  }

  // ── Result screen ─────────────────────────────────────────────────────────
  if (phase === "result") {
    return (
      <div className="crew-ui">
        <Confetti fire={passed} />
        {topBar}
        <div className={passed ? "bg-[#d4c304]" : "border-t border-[#e4e2df]"}>
          <div className="mx-auto max-w-xl px-6 pt-7 pb-6">
            <p className="text-[15px] font-medium">{name}</p>
            <h1 className="reveal mt-1 text-[56px] leading-none font-semibold tracking-[-0.025em]">{passed ? t.passed : t.failed}</h1>
            <p className="pt-9 text-[104px] leading-[0.9] font-semibold tracking-[-0.05em]">
              <span className="score-pop"><CountUp to={score} ms={700} /></span><span className={passed ? "opacity-50" : "text-[#a8a49f]"}>/{total}</span>
            </p>
            <p className="mt-3 mb-9">{Math.round((score / total) * 100)}%{passed ? "" : `. ${t.needed}`}</p>
            <div className="space-y-2">
              {passed ? (
                <Link href="/" className={btnDark}>{t.more} <Arrow /></Link>
              ) : (
                <>
                  <button type="button" onClick={() => setPhase("ready")} className={btnDark}>{t.retake} <Arrow /></button>
                  <Link href={`/modules/${id}/lesson`} className={btnLine}>{t.backLesson}</Link>
                </>
              )}
            </div>
          </div>
        </div>
        <ul className="mx-auto max-w-xl px-6 pt-6 pb-16">
          {session.map((sq, i) => (
            <li key={i} style={{ "--i": i + 4 } as React.CSSProperties} className={`rise flex items-baseline justify-between gap-5 py-4 ${i ? "border-t border-[#e4e2df]" : ""}`}>
              <span className={answers[i] ? "text-[#6b6763]" : "font-medium"}>{sq.original.question}</span>
              <span className={`shrink-0 text-[15px] ${answers[i] ? "text-[#6b6763]" : "font-medium text-[#b3261e]"}`}>{answers[i] ? t.right : t.wrong}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  // ── Quiz screen ───────────────────────────────────────────────────────────
  const q = session[current];
  if (!q) return null;
  const revealed = selected !== null;

  return (
    <div className="crew-ui flex flex-col">
      {topBar}
      <div className="h-[5px] bg-[#eceae7]">
        <div className="h-full bg-[#d4c304] transition-[width] duration-300" style={{ width: `${((current + (revealed ? 1 : 0)) / total) * 100}%` }} />
      </div>
      <main className="mx-auto w-full max-w-xl flex-1 px-6 pt-7 pb-8">
        <p className="text-[15px] font-medium text-[#6b6763]">{current + 1} / {total}</p>
        <h1 key={current} className="reveal mt-2 mb-7 text-[28px] leading-[1.15] font-semibold tracking-[-0.015em]">{q.original.question}</h1>
        <div key={current} className="space-y-2">
          {q.shuffledOptions.map((opt, i) => {
            const isCorrect = i === q.correctShuffledIndex;
            const isWrong = revealed && selected === i && !isCorrect;
            const look = revealed && isCorrect ? "answer-pop bg-[#e3f1e2] shadow-[inset_0_0_0_2px_#2d6a2d]"
              : isWrong ? "answer-shake bg-[#fbe9e7] shadow-[inset_0_0_0_2px_#b3261e]"
              : revealed ? "text-[#6b6763] shadow-[inset_0_0_0_1px_#e4e2df]"
              : "shadow-[inset_0_0_0_1.5px_#a8a49f] active:bg-[#f1f0ee]";
            return (
              <button key={i} type="button" onClick={() => handleSelect(i)} disabled={revealed}
                style={{ "--i": i + 1 } as React.CSSProperties} className={`press rise flex min-h-[60px] w-full items-center justify-between gap-4 px-5 py-4 text-left text-lg leading-snug ${look}`}>
                <span>{opt}</span>
                {revealed && isCorrect && <span className="shrink-0 text-[15px] font-medium text-[#2d6a2d]">{t.right}</span>}
                {isWrong && <span className="shrink-0 text-[15px] font-medium text-[#b3261e]">{t.wrong}</span>}
              </button>
            );
          })}
        </div>
      </main>
      {revealed && (
        <div className="sheet-up sticky bottom-0 bg-white">
          <div className="mx-auto max-w-xl px-6 pt-3 pb-[calc(env(safe-area-inset-bottom,0px)+20px)]">
            <button type="button" onClick={handleNext} className={btnDark}>{current + 1 === total ? t.finish : t.next} <Arrow /></button>
          </div>
        </div>
      )}
    </div>
  );
}
