"use client";
import { useCallback, useEffect, useState } from "react";
import { Lang } from "@/types/module";

const EMAIL_KEY = "dtec_email"; // shared with the quiz, leaderboard and road signs pages
const LANG_KEY = "dtec_lang";

/** Who is using the app on this phone: their language, email and passed trainings. */
export function useCrew() {
  const [lang, setLangState] = useState<Lang>("en");
  const [email, setEmailState] = useState("");
  const [passed, setPassed] = useState<Set<string>>(new Set());
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  const load = useCallback(async (e: string) => {
    setFailed(false);
    if (e) {
      try {
        const res = await fetch(`/api/results?email=${encodeURIComponent(e)}`);
        const json = await res.json();
        if (!res.ok) throw new Error(json.error);
        setPassed(new Set<string>(json.passed ?? []));
      } catch {
        setPassed(new Set());
        setFailed(true);
      }
    } else setPassed(new Set());
    setReady(true);
  }, []);

  const setLang = useCallback((l: Lang) => {
    localStorage.setItem(LANG_KEY, l);
    document.documentElement.lang = l;
    setLangState(l);
  }, []);

  const setEmail = useCallback((raw: string) => {
    const e = raw.trim().toLowerCase();
    if (e) localStorage.setItem(EMAIL_KEY, e);
    setEmailState(e);
    setReady(false);
    load(e);
  }, [load]);

  useEffect(() => {
    const savedLang = localStorage.getItem(LANG_KEY) ?? (navigator.language?.toLowerCase().startsWith("es") ? "es" : "en");
    const l: Lang = savedLang === "es" ? "es" : "en";
    document.documentElement.lang = l;
    setLangState(l);
    const e = localStorage.getItem(EMAIL_KEY) ?? "";
    setEmailState(e);
    load(e);
  }, [load]);

  return { lang, setLang, email, setEmail, passed, ready, failed, retry: () => load(email) };
}
