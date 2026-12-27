import type { Metadata, Viewport } from "next";
import { Geist, Outfit } from "next/font/google";
import VisitTracker from "@/components/VisitTracker";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const outfit = Outfit({ variable: "--font-outfit", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "DTEC",
  appleWebApp: { title: "DTEC" },
  description: "Training and tools for DTEC crews",
};

export const viewport: Viewport = { themeColor: "#2d2926" };

// Runs before first paint so dark mode never flashes white.
const applyTheme = `try{if(localStorage.getItem("dtec_theme")==="dark")document.documentElement.dataset.theme="dark"}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geistSans.variable} ${outfit.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <script dangerouslySetInnerHTML={{ __html: applyTheme }} />
        {/* Logo intro. Plain sync script on purpose: it must cover the page before first paint. */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script src="/dtec-intro.js" data-every="session" />
        <VisitTracker />
        {children}
      </body>
    </html>
  );
}
