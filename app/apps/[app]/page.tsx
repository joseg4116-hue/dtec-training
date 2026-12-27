"use client";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { BackLink, TopBar } from "@/components/CrewUI";
import { APPS } from "@/lib/apps";
import { useCrew } from "@/lib/useCrew";

/** A crew app shown under the DTEC bar, so there is always a way back home. */
export default function CrewApp() {
  const { app: id } = useParams<{ app: string }>();
  const { lang } = useCrew();
  const [show, setShow] = useState(false);
  const app = APPS.find((a) => a.id === id);
  const es = lang === "es";

  useEffect(() => {
    // The logo intro already played when this app opened, so the inner app skips it.
    try { localStorage.setItem("dtec-intro", new Date().toDateString()); } catch {}
    setShow(true);
  }, []);

  return (
    <div className="crew-ui flex h-dvh flex-col" style={{ minHeight: 0 }}>
      <TopBar left={<BackLink href="/">{es ? "Inicio" : "Home"}</BackLink>} right={null} />
      {!app ? (
        <p className="mx-auto w-full max-w-xl px-6 pt-12 text-[28px] font-semibold">{es ? "No encontramos esa app." : "We couldn’t find that app."}</p>
      ) : show && (
        <iframe src={`/embed/${app.id}/index.html`} title={app.name[lang]} allow="geolocation; camera; clipboard-write; fullscreen; web-share" className="w-full flex-1 border-0" />
      )}
    </div>
  );
}
