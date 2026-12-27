"use client";
import Gate from "@/components/managers/Gate";
import Results from "@/components/managers/Results";

export default function ResultsPage() {
  return <Gate back={{ href: "/managers", label: "Managers" }}><Results /></Gate>;
}
