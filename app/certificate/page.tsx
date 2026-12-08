"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Home, Printer, Award, Lock } from "lucide-react";
import { CATEGORIES, summarize } from "@/lib/progress";
import Confetti from "@/components/Confetti";

const EMAIL_KEY = "dtec_email";
const NAME_KEY = "dtec_name";
const C = { charcoal: "#2D2926", yellow: "#C9B10A", olive: "#8A7A08", light: "#FFFFFF", subtle: "#B8B0A8", muted: "#5A5550" };

export default function CertificatePage() {
  const [section, setSection] = useState("all");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [state, setState] = useState<"loading" | "ok" | "locked" | "noemail">("loading");
  const [progress, setProgress] = useState<{ done: number; total: number }>({ done: 0, total: 0 });
  const [date, setDate] = useState("");

  useEffect(() => {
    const sec = new URLSearchParams(window.location.search).get("section") ?? "all";
    setSection(sec);
    const e = localStorage.getItem(EMAIL_KEY) ?? "";
    setEmail(e);
    setName(localStorage.getItem(NAME_KEY) ?? "");
    setDate(new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }));
    if (!e) { setState("noemail"); return; }
    fetch(`/api/results?email=${encodeURIComponent(e)}`)
      .then((r) => r.json())
      .then((j) => {
        const s = summarize(new Set<string>(j.passed ?? []));
        if (sec === "all") {
          setProgress({ done: s.done, total: s.total });
          setState(s.allDone ? "ok" : "locked");
        } else {
          const cat = s.byCat.find((c) => c.key === sec);
          setProgress({ done: cat?.done ?? 0, total: cat?.total ?? 0 });
          setState(cat?.earned ? "ok" : "locked");
        }
      })
      .catch(() => setState("locked"));
  }, []);

  const cat = CATEGORIES.find((c) => c.key === section);
  const titleEn = section === "all" ? "DTEC Training Program" : section === "welcome" ? "New Hire Orientation" : cat?.label ?? "";
  const titleEs = section === "all" ? "Programa de Capacitación DTEC" : section === "welcome" ? "Orientación para Nuevos Empleados" : cat?.labelEs ?? "";

  const saveName = (v: string) => { setName(v); try { localStorage.setItem(NAME_KEY, v); } catch { /* ignore */ } };

  return (
    <main className="min-h-screen flex flex-col" style={{ background: "#1E1B18" }}>
      <style>{`@media print {
        @page { size: landscape; margin: 0.4in; }
        body { background: #fff !important; }
        .no-print { display: none !important; }
        main { background: #fff !important; }
        .cert { box-shadow: none !important; }
      }`}</style>
      {state === "ok" && <Confetti fire />}

      <header className="no-print flex items-center justify-between px-5 py-3" style={{ background: C.charcoal }}>
        <Link href="/" className="flex items-center gap-1 text-sm" style={{ color: C.subtle }}><Home size={15} /> Home</Link>
        {state === "ok" && (
          <button onClick={() => window.print()} disabled={!name.trim()}
            className="flex items-center gap-1.5 text-sm font-bold px-4 py-1.5 rounded-lg disabled:opacity-40 transition-transform duration-150 active:scale-95"
            style={{ background: C.yellow, color: C.charcoal }}>
            <Printer size={15} /> Print / Save PDF
          </button>
        )}
      </header>

      <div className="flex-1 flex flex-col items-center justify-center p-4 gap-4">
        {state === "loading" && <div className="w-6 h-6 rounded-full border-2 animate-spin" style={{ borderColor: C.yellow, borderTopColor: "transparent" }} />}

        {state === "noemail" && (
          <p className="text-sm" style={{ color: C.subtle }}>Enter your email on the home page first. / Primero ingresa tu correo en la página principal.</p>
        )}

        {state === "locked" && (
          <div className="text-center max-w-sm">
            <Lock size={40} className="mx-auto mb-3" style={{ color: C.subtle }} />
            <h1 className="text-xl font-bold" style={{ color: C.light, fontFamily: "Georgia, serif" }}>Not earned yet</h1>
            <p className="text-sm mt-1" style={{ color: C.subtle }}>
              {titleEn}: {progress.done} of {progress.total} passed. Pass them all to unlock this certificate.
            </p>
            <p className="text-xs mt-1" style={{ color: C.subtle }}>{titleEs}: {progress.done} de {progress.total} aprobadas.</p>
          </div>
        )}

        {state === "ok" && (
          <>
            <div className="no-print w-full max-w-md">
              <label className="text-xs" style={{ color: C.subtle }}>Your full name for the certificate · Tu nombre completo</label>
              <input value={name} onChange={(e) => saveName(e.target.value)} placeholder="First and last name"
                className="w-full mt-1 px-4 py-2.5 rounded-xl text-sm outline-none border-2 border-transparent focus:border-[#C9B10A]"
                style={{ background: C.charcoal, color: C.light }} />
            </div>

            <div className="cert pop-in-enter w-full max-w-3xl bg-white shadow-2xl" style={{ aspectRatio: "11 / 8.5" }}>
              <div className="h-full w-full p-[3%]">
                <div className="h-full w-full flex flex-col items-center justify-between text-center py-[4%] px-[6%]"
                  style={{ border: `3px solid ${C.charcoal}`, outline: `1px solid ${C.yellow}`, outlineOffset: "-10px" }}>
                  <Image src="/images/dtec_30_years.png" alt="DTEC" width={150} height={60} className="object-contain" />
                  <div>
                    <p className="text-[clamp(9px,1.6vw,13px)] font-bold tracking-[0.25em]" style={{ color: C.olive }}>CERTIFICATE OF COMPLETION · CERTIFICADO</p>
                    <p className="text-[clamp(10px,1.8vw,15px)] mt-[2%]" style={{ color: C.muted }}>This certifies that · Se certifica que</p>
                    <p className="text-[clamp(22px,5vw,44px)] font-bold mt-[1%] pb-1 px-6 inline-block min-w-[60%]"
                      style={{ color: C.charcoal, fontFamily: "Georgia, serif", borderBottom: `2px solid ${C.yellow}` }}>
                      {name.trim() || " "}
                    </p>
                    <p className="text-[clamp(10px,1.8vw,15px)] mt-[2%]" style={{ color: C.muted }}>has successfully completed · completó exitosamente</p>
                    <p className="text-[clamp(16px,3.2vw,28px)] font-bold mt-[1%]" style={{ color: C.charcoal, fontFamily: "Georgia, serif" }}>{titleEn}</p>
                    <p className="text-[clamp(11px,1.9vw,16px)] italic" style={{ color: C.muted, fontFamily: "Georgia, serif" }}>{titleEs}</p>
                  </div>
                  <div className="w-full flex items-end justify-between text-[clamp(8px,1.4vw,12px)]" style={{ color: C.muted }}>
                    <div className="text-left"><p className="font-bold" style={{ color: C.charcoal }}>{date}</p><p>Date · Fecha</p></div>
                    <Award size={44} style={{ color: C.yellow }} />
                    <div className="text-right"><p className="font-bold" style={{ color: C.charcoal }}>Down to Earth Compliance</p><p>{email}</p></div>
                  </div>
                </div>
              </div>
            </div>
            <p className="no-print text-xs" style={{ color: C.subtle }}>Tip: on a phone, Print → Save as PDF to keep a copy.</p>
          </>
        )}
      </div>
    </main>
  );
}
