import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The encrypted onboarding forms are read from disk at run time.
  outputFileTracingIncludes: { "/api/managers/docs/*": ["./data/onboarding-docs/*.bin"] },
  // The other crew apps, served under this address so they open inside the DTEC app (see lib/apps.ts).
  // Vercel preview builds have no database keys: read results through the live app instead.
  async rewrites() {
    const crewApps = Object.entries({
      measure: "https://field-measure-seven.vercel.app",
      gear: "https://dtec-gear-room.vercel.app",
      safety: "https://safetymeetinghub.netlify.app",
    }).map(([id, url]) => ({ source: `/embed/${id}/:path*`, destination: `${url}/:path*` }));
    if (process.env.VERCEL_ENV !== "preview") return crewApps;
    const live = "https://dtec-training.vercel.app";
    return {
      beforeFiles: ["/api/results", "/api/leaderboard", "/api/managers/:path*"].map((source) => ({ source, destination: live + source })),
      afterFiles: crewApps,
      fallback: [],
    };
  },
  /* config options here */
};

export default nextConfig;
