"use client";
import { useParams } from "next/navigation";
import { useState, useEffect, useCallback, useRef } from "react";
import { modules } from "@/data/modules";
import SlideRenderer from "@/components/slides/SlideRenderer";
import Link from "next/link";
import { Arrow, BackLink, btnDark, btnLine, TopBar } from "@/components/CrewUI";
import { useSpeech } from "@/hooks/useSpeech";
import { getSlideSegments } from "@/lib/getSlideSegments";
import { useActivityTracker } from "@/hooks/useActivityTracker";

export default function LessonPage() {
  const { id } = useParams<{ id: string }>();
  const module = modules.find((m) => m.id === id);

  const [current, setCurrent]     = useState(0);
  const [direction, setDirection] = useState<"forward" | "back">("forward");
  const [autoPlay, setAutoPlay]   = useState(false);

  const { speak, stop, isPlaying, activeIndex, rate, cycleRate } = useSpeech();

  // Time-on-lesson tracking: one session per visit to this page
  const viewedSlides = useRef<Set<number>>(new Set());
  useEffect(() => { viewedSlides.current = new Set(); }, [id]);
  useEffect(() => { viewedSlides.current.add(current); }, [current]);

  useActivityTracker({
    eventType: "lesson",
    moduleId: id,
    lang: module?.lang,
    keepActive: isPlaying || autoPlay,
    getExtra: () => ({ slides_viewed: viewedSlides.current.size, total_slides: module?.slides.length ?? 0 }),
  });

  useEffect(() => {
    const saved = localStorage.getItem(`dtec_lesson_${id}`);
    setCurrent(saved ? parseInt(saved, 10) : 0);
  }, [id]);

  useEffect(() => {
    if (!module) return;
    localStorage.setItem(`dtec_lesson_${id}`, String(current));
  }, [id, current, module]);

  const total = module?.slides.length ?? 0;

  const goTo = useCallback((next: number, dir: "forward" | "back") => {
    stop();
    setDirection(dir);
    setCurrent(next);
  }, [stop]);

  // Arrow keys (laptops)
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.closest?.("input,textarea,select")) return;
      if (e.key === "ArrowRight" && current < total - 1) { e.preventDefault(); goTo(current + 1, "forward"); }
      else if (e.key === "ArrowLeft" && current > 0) { e.preventDefault(); goTo(current - 1, "back"); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [current, total, goTo]);

  // Auto-play: speak the slide, then advance on end
  useEffect(() => {
    if (!autoPlay || !module) return;
    const slide = module.slides[current];
    const { fullText, segments } = getSlideSegments(slide);
    const onEnd = current < total - 1
      ? () => { setDirection("forward"); setCurrent((c) => c + 1); }
      : () => setAutoPlay(false);
    speak(fullText, module.lang, segments, onEnd);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current, autoPlay]);

  if (!module) return (
    <div className="crew-ui">
      <TopBar left={<BackLink>Home</BackLink>} right={null} />
      <p className="mx-auto max-w-xl px-6 pt-12 text-[28px] font-semibold">Lesson not found.</p>
    </div>
  );

  const slide   = module.slides[current];
  const es = module.lang === "es";

  const prev = () => current > 0         && goTo(current - 1, "back");
  const next = () => current < total - 1 && goTo(current + 1, "forward");

  // Swipe left/right on the slide (phones)
  const onTouchStart = (e: React.TouchEvent) => {
    touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    const s0 = touchStart.current; touchStart.current = null;
    if (!s0) return;
    const dx = e.changedTouches[0].clientX - s0.x;
    const dy = e.changedTouches[0].clientY - s0.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) { if (dx < 0) next(); else prev(); }
  };

  function toggleSpeech() {
    if (isPlaying) {
      stop();
    } else {
      const { fullText, segments } = getSlideSegments(slide);
      const onEnd = current < total - 1 ? () => goTo(current + 1, "forward") : undefined;
      speak(fullText, module!.lang, segments, onEnd);
    }
  }

  function toggleAutoPlay() {
    if (autoPlay) {
      stop();
      setAutoPlay(false);
    } else {
      setAutoPlay(true);
    }
  }

  const tool = (on: boolean) => `px-3 py-3 ${on ? "bg-[#d4c304]" : "active:bg-[#f1f0ee]"}`;

  return (
    <div className="crew-ui flex flex-col">
      <TopBar left={<BackLink>{es ? "Inicio" : "Home"}</BackLink>} right={<span className="tabular-nums">{current + 1} / {total}</span>} />

      {/* Progress: one segment per slide, tap to jump */}
      <div className="mx-auto flex w-full max-w-5xl gap-[3px] px-6">
        {module.slides.map((_, i) => (
          <button key={i} type="button" onClick={() => goTo(i, i > current ? "forward" : "back")}
            aria-label={`${es ? "Diapositiva" : "Slide"} ${i + 1}`} aria-current={i === current ? "step" : undefined} className="min-w-0 flex-1 py-2.5">
            <span className={`block h-[5px] ${i <= current ? "bg-[#d4c304]" : "bg-[#e4e2df]"}`} />
          </button>
        ))}
      </div>

      {/* Slide: key forces remount so the CSS animation fires */}
      <div className="flex flex-1 items-center justify-center overflow-x-clip sm:px-6" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} style={{ touchAction: "pan-y" }}>
        <div key={current}
          className={`lesson-slide relative overflow-hidden shadow-[0_0_0_1px_#e4e2df] ${direction === "forward" ? "slide-enter-forward" : "slide-enter-back"}`}>
          <SlideRenderer slide={slide} moduleNum={module.moduleNum} lang={module.lang} activeIndex={activeIndex} />
        </div>
      </div>

      <div className="mx-auto w-full max-w-xl px-6 pt-3 pb-[calc(env(safe-area-inset-bottom,0px)+20px)]">
        <div className="-mx-3 mb-2 flex items-center justify-between text-[15px] font-medium">
          <button type="button" onClick={toggleSpeech} className={tool(isPlaying && !autoPlay)}>
            {isPlaying && !autoPlay ? (es ? "Detener" : "Stop") : (es ? "Escuchar" : "Listen")}
          </button>
          <button type="button" onClick={toggleAutoPlay} aria-pressed={autoPlay} className={tool(autoPlay)}>
            {autoPlay ? (es ? "Detener todo" : "Stop all") : (es ? "Escuchar todo" : "Listen to all")}
          </button>
          <button type="button" onClick={cycleRate} aria-label={`${es ? "Velocidad" : "Speed"} ${rate}×`} className={`${tool(false)} tabular-nums`}>{rate}×</button>
        </div>
        <div className="grid grid-cols-[auto_1fr] gap-2">
          <button type="button" onClick={prev} disabled={current === 0} aria-label={es ? "Anterior" : "Back"}
            className={`${btnLine} disabled:opacity-30`}><Arrow back /></button>
          {current === total - 1 && module.info ? (
            <Link href="/" className="flex items-center justify-between gap-4 bg-[#d4c304] px-5 py-[17px] text-lg font-medium">
              {es ? "Listo" : "Done"} <Arrow />
            </Link>
          ) : current === total - 1 ? (
            <Link href={`/modules/${id}/quiz`} className="flex items-center justify-between gap-4 bg-[#d4c304] px-5 py-[17px] text-lg font-medium">
              {es ? "Tomar el examen" : "Take the quiz"} <Arrow />
            </Link>
          ) : (
            <button type="button" onClick={next} className={btnDark}>{es ? "Siguiente" : "Next"} <Arrow /></button>
          )}
        </div>
      </div>
    </div>
  );
}
