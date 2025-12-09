import type { NextConfig } from "next";

const CORE_HOST = process.env.CORE_HOST || "http://localhost:4000";

const nextConfig: NextConfig = {
  async rewrites() {
    if (process.env.NODE_ENV === "development") {
      console.log(`Shield rewrites configured to forward to: ${CORE_HOST}`);
      return [
        // Shield's own API routes - don't rewrite
        {
          source: "/api/shield/:path*",
          destination: "/api/:path*",
        },
        // Subdomain pattern: extract subdomain from *.cdn.local
        // e.g., test.cdn.local -> /s/test
        {
          source: "/",
          has: [
            {
              type: "host",
              value: "(?<sub>.+)\\.cdn\\.local",
            },
          ],
          destination: `${CORE_HOST}/s/:sub`,
        },
        {
          source: "/:path*",
          has: [
            {
              type: "host",
              value: "(?<sub>.+)\\.cdn\\.local",
            },
          ],
          destination: `${CORE_HOST}/s/:sub/:path*`,
        },
        // Custom domains: use full hostname
        // e.g., myapp.here -> /s/myapp.here
        {
          source: "/",
          has: [
            {
              type: "host",
              value: "(?<domain>.+)",
            },
          ],
          destination: `${CORE_HOST}/s/:domain`,
        },
        {
          source: "/:path*",
          has: [
            {
              type: "host",
              value: "(?<domain>.+)",
            },
          ],
          destination: `${CORE_HOST}/s/:domain/:path*`,
        },
      ];
    }
    return [];
  },
};

export default nextConfig;
