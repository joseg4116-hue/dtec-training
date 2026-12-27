import type { MetadataRoute } from "next";

// The name and icons used when the app is installed.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "DTEC",
    short_name: "DTEC",
    description: "Training and tools for DTEC crews",
    id: "/",
    start_url: "/",
    display: "standalone",
    background_color: "#2d2926",
    theme_color: "#2d2926",
    icons: [
      { src: "/dtec-icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/dtec-icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/dtec-icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
