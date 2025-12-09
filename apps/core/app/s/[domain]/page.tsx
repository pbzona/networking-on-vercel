import Link from "next/link";
import { stringToColor } from "../../../lib/colors";

export const dynamic = "force-static";
export const revalidate = 3600;

export function generateStaticParams() {
  return [{ domain: "test" }, { domain: "demo" }, { domain: "example.here" }];
}

export default async function DomainPage({
  params,
}: {
  params: Promise<{ domain: string }>;
}) {
  const { domain } = await params;
  const deploymentId = process.env.VERCEL_DEPLOYMENT_ID ?? "local";
  const generatedAt = new Date().toISOString();

  const domainColor = await stringToColor(domain);
  const deploymentColor = await stringToColor(deploymentId);
  const timeColor = await stringToColor(generatedAt);

  const pages = ["hello", "about", "contact", "blog", "pricing"];

  return (
    <main
      style={{
        padding: "2rem",
        maxWidth: "800px",
        margin: "0 auto",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      {/* Deployment badges */}
      <div
        style={{
          display: "flex",
          gap: "0.5rem",
          marginBottom: "2rem",
          flexWrap: "wrap",
        }}
      >
        <span
          style={{
            backgroundColor: deploymentColor,
            color: "#fff",
            padding: "0.25rem 0.75rem",
            borderRadius: "9999px",
            fontSize: "0.75rem",
            fontWeight: 500,
          }}
        >
          {deploymentId}
        </span>
        <span
          style={{
            backgroundColor: timeColor,
            color: "#fff",
            padding: "0.25rem 0.75rem",
            borderRadius: "9999px",
            fontSize: "0.75rem",
            fontWeight: 500,
          }}
        >
          {generatedAt}
        </span>
      </div>

      {/* Domain heading */}
      <h1 style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>
        <span
          style={{
            backgroundColor: domainColor,
            color: "#fff",
            padding: "0.25rem 0.75rem",
            borderRadius: "8px",
          }}
        >
          {domain}
        </span>
      </h1>
      <p style={{ color: "#888", marginBottom: "2rem" }}>Domain/subdomain landing page</p>

      {/* Pages list */}
      <div
        style={{
          backgroundColor: "#1a1a1a",
          padding: "1.5rem",
          borderRadius: "8px",
        }}
      >
        <h2 style={{ marginTop: 0, fontSize: "1.1rem", color: "#888" }}>Pages</h2>
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {pages.map((page) => (
            <li
              key={page}
              style={{
                borderBottom: "1px solid #333",
                padding: "0.75rem 0",
              }}
            >
              <Link
                href={`/s/${domain}/${page}`}
                style={{ color: "#0070f3", textDecoration: "none" }}
              >
                /{page}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Info */}
      <div
        style={{
          marginTop: "1.5rem",
          padding: "1rem",
          backgroundColor: "#0a1628",
          borderRadius: "8px",
          border: "1px solid #1e3a5f",
        }}
      >
        <p style={{ color: "#94a3b8", fontSize: "0.9rem", margin: 0 }}>
          This page is statically generated with ISR. Access via:
        </p>
        <ul
          style={{
            margin: "0.5rem 0 0 0",
            paddingLeft: "1.5rem",
            color: "#94a3b8",
            fontSize: "0.9rem",
          }}
        >
          <li>
            <code>https://{domain}.cdn.local/</code> (if subdomain)
          </li>
          <li>
            <code>https://{domain}/</code> (if custom domain)
          </li>
          <li>
            <code>https://core.local/s/{domain}/</code> (direct)
          </li>
        </ul>
      </div>
    </main>
  );
}
