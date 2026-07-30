import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Resolve the workspace root warning when portfolio is inside a parent project
  turbopack: {
    root: __dirname,
  },
  // Optimize images
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [],
  },
  compress: true,
};

export default nextConfig;
