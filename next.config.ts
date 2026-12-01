import type { NextConfig } from "next";
import projects from "./src/data/projects.json";

const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"], deviceSizes: [400, 640, 828, 1080, 1440, 1920, 2880] },
  turbopack: {
    root: __dirname,
  },
  // Every URL of the previous site keeps working.
  async redirects() {
    return [
      ...projects.map((p) => ({ source: `/project/${p.old}`, destination: `/projects/${p.slug}`, permanent: true })),
      { source: "/about", destination: "/studio", permanent: true },
      { source: "/blogs", destination: "/journal", permanent: true },
      { source: "/blogs/:slug", destination: "/journal/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
