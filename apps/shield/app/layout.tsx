import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shield - CDN Cache Layer",
  description: "CDN cache layer that rewrites subdomain requests to core",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
