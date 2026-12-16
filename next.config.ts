import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      { source: "/ai-readiness", destination: "/ai-readiness/index.html" },
      { source: "/identity-mystery", destination: "/identity-mystery/index.html" },
    ];
  },
};

export default nextConfig;
