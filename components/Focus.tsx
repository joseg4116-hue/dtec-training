"use client";
import { useEffect, useRef } from "react";

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const room = () => document.documentElement.scrollHeight - innerHeight;

/** Brings one [data-focus] item at a time into focus as the page scrolls; the others step back (see globals.css).
    The focus line slides from the top of the screen to the bottom over the length of the page, so the first item always
    has its turn at the top and the last one at the end. A tap picks an item directly. Pages too short to scroll stay fully lit.
    Items are marked with a data-on attribute set here, not in React, so any list can join by adding data-focus. */
export default function FocusArea({ children, className, off = false, as: Tag = "main" }: {
  children: React.ReactNode; className?: string; off?: boolean; as?: "main" | "div";
}) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let frame = 0, picked: Element | null = null, pickedAt = 0;
    const items = () => [...el.querySelectorAll("[data-focus]")];
    const read = () => {
      frame = 0;
      const all = items();
      if (picked && !picked.isConnected) picked = null;
      let on = picked;
      if (!on && !off && room() >= 100) {
        const line = innerHeight * Math.min(1, Math.max(0, scrollY / room()));
        on = all.find((c) => c.getBoundingClientRect().bottom > line) ?? all[all.length - 1] ?? null;
      }
      for (const c of all) c.setAttribute("data-on", String(off || !on || c === on));
    };
    const queue = () => { frame ||= requestAnimationFrame(read); };
    const release = () => { picked = null; queue(); };
    const pick = (item: Element, scroll: boolean) => {
      picked = item; pickedAt = performance.now(); queue();
      if (!scroll) return;
      // Scroll to where the focus line crosses the middle of the item.
      const box = item.getBoundingClientRect(), max = room();
      scrollTo({ top: item === items()[0] ? 0 : ((box.top + scrollY + box.height / 2) * max) / (max + innerHeight), behavior: calm() ? "auto" : "smooth" });
    };
    const onScroll = () => { if (picked && performance.now() - pickedAt > 900) picked = null; queue(); };
    const waiting = (t: EventTarget | null) => (t as Element).closest?.('[data-focus][data-on="false"]');
    // Links and buttons work on the first tap. A tap anywhere else in a dimmed item brings it into focus.
    const onClick = (e: MouseEvent) => {
      const item = waiting(e.target);
      if (item) pick(item, !(e.target as Element).closest("a, button, input, label"));
    };
    const onFocusIn = (e: FocusEvent) => {
      const item = waiting(e.target);
      if (item && (e.target as Element).matches(":focus-visible")) pick(item, false);
    };

    read();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("wheel", release, { passive: true });
    addEventListener("touchmove", release, { passive: true });
    addEventListener("resize", queue);
    el.addEventListener("click", onClick);
    el.addEventListener("focusin", onFocusIn);
    const size = new ResizeObserver(queue), list = new MutationObserver(queue);
    size.observe(el);
    list.observe(el, { childList: true, subtree: true });
    return () => {
      cancelAnimationFrame(frame); size.disconnect(); list.disconnect();
      removeEventListener("scroll", onScroll); removeEventListener("wheel", release);
      removeEventListener("touchmove", release); removeEventListener("resize", queue);
      el.removeEventListener("click", onClick); el.removeEventListener("focusin", onFocusIn);
    };
  }, [off]);

  return <Tag ref={root as React.RefObject<HTMLDivElement>} className={className}>{children}</Tag>;
}

/** A full-width block of color: large title, content, and its buttons at the bottom. */
export function Panel({ look, title, above, height = "min-h-[66vh]", main = false, behind, actions, children }: {
  look: string; title: string; above?: React.ReactNode; height?: string; main?: boolean; behind?: React.ReactNode; actions: React.ReactNode; children?: React.ReactNode;
}) {
  const Title = main ? "h1" : "h2";
  return (
    <section data-focus className={`panel ${look}`}>
      {behind}
      <div className={`mx-auto flex w-full max-w-xl flex-col px-6 py-8 ${height}`}>
        {above && <div className="text-muted">{above}</div>}
        <Title className={`focus-title leading-none font-semibold tracking-[-0.03em] ${main ? "text-[64px] max-[359px]:text-[46px]" : "text-[44px]"}`}>{title}</Title>
        <div className="focus-body flex flex-1 flex-col justify-between gap-8 pt-8">
          <div>{children}</div>
          <div className="grid gap-2">{actions}</div>
        </div>
      </div>
    </section>
  );
}
