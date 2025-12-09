import Link from "next/link";
import { stringToColor } from "../../../../lib/colors";

export const dynamic = "force-static";
export const revalidate = 3600;

export function generateStaticParams() {
  const domains = ["test", "demo", "example.here"];
  const slugs = ["hello", "about", "contact", "blog", "pricing"];

  return domains.flatMap((domain) => slugs.map((slug) => ({ domain, slug })));
}

export default async function SlugPage({
  params,
}: {
  params: Promise<{ domain: string; slug: string }>;
}) {
  const { domain, slug } = await params;
  const deploymentId = process.env.VERCEL_DEPLOYMENT_ID ?? "local";
  const generatedAt = new Date().toISOString();

  const domainColor = await stringToColor(domain);
  const slugColor = await stringToColor(slug);
  const deploymentColor = await stringToColor(deploymentId);
  const timeColor = await stringToColor(generatedAt);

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
      <div style={{ marginBottom: "1rem" }}>
        <Link
          href={`/s/${domain}`}
          style={{
            backgroundColor: domainColor,
            color: "#fff",
            padding: "0.25rem 0.75rem",
            borderRadius: "8px",
            textDecoration: "none",
            fontSize: "1.25rem",
          }}
        >
          {domain}
        </Link>
      </div>

      {/* Slug heading */}
      <h1 style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>
        <span
          style={{
            backgroundColor: slugColor,
            color: "#fff",
            padding: "0.25rem 0.75rem",
            borderRadius: "8px",
          }}
        >
          {slug}
        </span>
      </h1>
      <p style={{ color: "#888", marginBottom: "2rem" }}>Page within {domain}</p>

      {/* Page info */}
      <div
        style={{
          backgroundColor: "#1a1a1a",
          padding: "1.5rem",
          borderRadius: "8px",
        }}
      >
        <h2 style={{ marginTop: 0, fontSize: "1rem", color: "#888" }}>Page Info</h2>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <tbody>
            <tr style={{ borderBottom: "1px solid #333" }}>
              <td style={{ padding: "0.5rem 0", color: "#888" }}>Domain</td>
              <td style={{ padding: "0.5rem 0" }}>
                <code>{domain}</code>
              </td>
            </tr>
            <tr style={{ borderBottom: "1px solid #333" }}>
              <td style={{ padding: "0.5rem 0", color: "#888" }}>Slug</td>
              <td style={{ padding: "0.5rem 0" }}>
                <code>{slug}</code>
              </td>
            </tr>
            <tr style={{ borderBottom: "1px solid #333" }}>
              <td style={{ padding: "0.5rem 0", color: "#888" }}>Deployment ID</td>
              <td style={{ padding: "0.5rem 0" }}>
                <code>{deploymentId}</code>
              </td>
            </tr>
            <tr style={{ borderBottom: "1px solid #333" }}>
              <td style={{ padding: "0.5rem 0", color: "#888" }}>Generated</td>
              <td style={{ padding: "0.5rem 0" }}>
                <code>{generatedAt}</code>
              </td>
            </tr>
            <tr>
              <td style={{ padding: "0.5rem 0", color: "#888" }}>Revalidate</td>
              <td style={{ padding: "0.5rem 0" }}>
                <code>3600s (1 hour)</code>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Access info */}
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
          Access this page via:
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
            <code>
              https://{domain}.cdn.local/{slug}
            </code>{" "}
            (if subdomain)
          </li>
          <li>
            <code>
              https://{domain}/{slug}
            </code>{" "}
            (if custom domain)
          </li>
          <li>
            <code>
              https://core.local/s/{domain}/{slug}
            </code>{" "}
            (direct)
          </li>
        </ul>
      </div>
    </main>
  );
}
