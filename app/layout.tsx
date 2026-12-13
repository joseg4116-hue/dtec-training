import type { Metadata } from "next";
import { Geist, Outfit } from "next/font/google";
import VisitTracker from "@/components/VisitTracker";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const outfit = Outfit({ variable: "--font-outfit", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "DTEC Training",
  description: "DTEC Stormwater & Erosion Control Training Platform",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${outfit.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        {/* Logo intro. Plain sync script on purpose: it must cover the page before first paint. */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script src="/dtec-intro.js" data-every="session" />
        <VisitTracker />
        {children}
      </body>
    </html>
  );
}
