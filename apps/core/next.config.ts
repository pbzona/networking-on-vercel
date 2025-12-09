import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    const shieldHost = process.env.SHIELD_HOST || "http://shield.local:3000";
    return [
      // Proxy all /api/* requests to shield
      {
        source: "/api/:path*",
        destination: `${shieldHost}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
