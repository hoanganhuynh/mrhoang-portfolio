import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  experimental: {
    optimizePackageImports: ["framer-motion", "lucide-react"],
  },
  async redirects() {
    return [["myhealth360", "my-health-app"], ["oscar", "source-to-pay"], ["athena", "aircraft-parts"]].map(([from, to]) => ({
      source: `/hoang.nguyen/business/projects/${from}`,
      destination: `/hoang.nguyen/business/projects/${to}`,
      permanent: true,
    }));
  },
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
};

export default nextConfig;
