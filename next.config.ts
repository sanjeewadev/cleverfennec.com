import type { NextConfig } from "next";
import { conceptProjects } from "./src/lib/home-content";

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
    // This small site builds quickly; avoid reusing dev artifacts across large Git updates.
    turbopackFileSystemCacheForDev: false,
  },
  // Industries is parked; preserve its source and use reversible redirects.
  async redirects() {
    return [
      // Legacy case-study bookmarks follow the current project destinations.
      ...conceptProjects.map((project) => ({
        source: `/work/${project.id}`, destination: project.href, permanent: false,
      })),
      { source: "/industries", destination: "/services", permanent: false },
      { source: "/industries/:path*", destination: "/services", permanent: false },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
