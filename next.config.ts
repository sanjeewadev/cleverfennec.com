import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "sanjeewa.dev",
        pathname: "/_astro/**",
      },
    ],
  },
  experimental: {
    agentFeedback: true,
    // This small site builds quickly; avoid reusing dev artifacts across large Git updates.
    turbopackFileSystemCacheForDev: false,
  },
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
