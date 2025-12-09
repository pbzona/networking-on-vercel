import { headers } from "next/headers";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function ProxyPage() {
  const headersList = await headers();
  const headersObject: Record<string, string> = {};
  headersList.forEach((value, key) => {
    headersObject[key] = value;
  });

  const host = headersList.get("host") || "unknown";
  const forwardedHost = headersList.get("x-forwarded-host");
  const forwardedFor = headersList.get("x-forwarded-for");
  const forwardedProto = headersList.get("x-forwarded-proto");

  return (
    <main style={{ padding: "2rem", maxWidth: "900px", margin: "0 auto" }}>
      <Link href="/" style={{ color: "#0070f3", textDecoration: "none" }}>
        &larr; Back
      </Link>
      <h1 style={{ marginTop: "1rem" }}>Proxy Debug</h1>
      <p style={{ color: "#888" }}>
        Shows how requests flow through the proxy chain: Client → Caddy → Shield → Core
      </p>

      <div
        style={{
          marginTop: "1.5rem",
          padding: "1rem",
          backgroundColor: "#1a1a1a",
          borderRadius: "8px",
        }}
      >
        <h2 style={{ marginTop: 0, fontSize: "1.1rem", color: "#0070f3" }}>
          Request Path
        </h2>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <tbody>
            <tr style={{ borderBottom: "1px solid #333" }}>
              <td style={{ padding: "0.5rem", color: "#888" }}>Host</td>
              <td style={{ padding: "0.5rem" }}>
                <code>{host}</code>
              </td>
            </tr>
            <tr style={{ borderBottom: "1px solid #333" }}>
              <td style={{ padding: "0.5rem", color: "#888" }}>X-Forwarded-Host</td>
              <td style={{ padding: "0.5rem" }}>
                <code>{forwardedHost || "—"}</code>
              </td>
            </tr>
            <tr style={{ borderBottom: "1px solid #333" }}>
              <td style={{ padding: "0.5rem", color: "#888" }}>X-Forwarded-For</td>
              <td style={{ padding: "0.5rem" }}>
                <code>{forwardedFor || "—"}</code>
              </td>
            </tr>
            <tr>
              <td style={{ padding: "0.5rem", color: "#888" }}>X-Forwarded-Proto</td>
              <td style={{ padding: "0.5rem" }}>
                <code>{forwardedProto || "—"}</code>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div
        style={{
          marginTop: "1.5rem",
          padding: "1rem",
          backgroundColor: "#1a1a1a",
          borderRadius: "8px",
        }}
      >
        <h2 style={{ marginTop: 0, fontSize: "1.1rem", color: "#22c55e" }}>
          All Headers
        </h2>
        <pre
          style={{
            margin: 0,
            overflow: "auto",
            fontSize: "0.8rem",
            lineHeight: "1.4",
            maxHeight: "400px",
          }}
        >
          {JSON.stringify(headersObject, null, 2)}
        </pre>
      </div>

      <div
        style={{
          marginTop: "1.5rem",
          padding: "1rem",
          backgroundColor: "#0a1628",
          borderRadius: "8px",
          border: "1px solid #1e3a5f",
        }}
      >
        <h3 style={{ marginTop: 0, color: "#60a5fa" }}>How to Test</h3>
        <p style={{ color: "#94a3b8", fontSize: "0.9rem", margin: "0.5rem 0" }}>
          Access this page via different routes to see how headers change:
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
            <code>https://core.local/debug/proxy</code> — Direct to core
          </li>
          <li>
            <code>https://test.cdn.local/debug/proxy</code> — Via shield (subdomain)
          </li>
          <li>
            <code>https://myapp.here/debug/proxy</code> — Via shield (custom domain)
          </li>
        </ul>
      </div>
    </main>
  );
}
