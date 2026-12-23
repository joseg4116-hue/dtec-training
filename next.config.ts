import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The encrypted onboarding forms are read from disk at run time.
  outputFileTracingIncludes: { "/api/managers/docs/*": ["./data/onboarding-docs/*.bin"] },
  // Vercel preview builds have no database keys: read results through the live app instead.
  async rewrites() {
    if (process.env.VERCEL_ENV !== "preview") return [];
    const live = "https://dtec-training.vercel.app";
    return {
      beforeFiles: ["/api/results", "/api/leaderboard"].map((source) => ({ source, destination: live + source })),
      afterFiles: [],
      fallback: [],
    };
  },
  /* config options here */
};

export default nextConfig;
