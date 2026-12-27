"use client";
import AppFrame from "@/components/AppFrame";
import Gate from "@/components/managers/Gate";

export default function SafetyPage() {
  return <Gate fill back={{ href: "/managers", label: "Managers" }}><AppFrame id="safety" title="Safety Hub" /></Gate>;
}
