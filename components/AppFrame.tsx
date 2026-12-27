"use client";
import { useEffect, useState } from "react";

/** Another DTEC app shown inside this one. next.config.ts serves its files under /embed/<id>/. */
export default function AppFrame({ id, title }: { id: string; title: string }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    // The logo intro already played when this app opened, so the inner app skips it.
    try { localStorage.setItem("dtec-intro", new Date().toDateString()); } catch {}
    setShow(true);
  }, []);
  return show ? (
    <iframe src={`/embed/${id}/index.html`} title={title} allow="geolocation; camera; clipboard-write; fullscreen; web-share" className="w-full flex-1 border-0" />
  ) : null;
}
