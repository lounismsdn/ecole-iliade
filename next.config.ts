import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A stray lockfile in the user folder made Turbopack watch all of C:\Users\msdnl (and run out of memory).
  turbopack: { root: path.resolve(__dirname) },
  // Local QA tools reach the dev server through 127.0.0.1 rather than localhost.
  allowedDevOrigins: ["127.0.0.1"],
  experimental: {
    // Two root layouts (site per language, admin) → one global 404.
    globalNotFound: true,
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "*.supabase.co" },
    ],
  },
};

export default nextConfig;
