import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/ai-commercialization-boundary",
  assetPrefix: "/ai-commercialization-boundary/",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
