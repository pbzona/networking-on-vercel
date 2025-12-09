import Link from "next/link";

export const dynamic = "force-dynamic";

export default function EnvPage() {
  const safeEnvVars = {
    NODE_ENV: process.env.NODE_ENV,
    CORE_HOST: process.env.CORE_HOST,
    SHIELD_HOST: process.env.SHIELD_HOST,
    VERCEL: process.env.VERCEL,
    VERCEL_ENV: process.env.VERCEL_ENV,
    VERCEL_URL: process.env.VERCEL_URL,
    VERCEL_REGION: process.env.VERCEL_REGION,
  };

  const entries = Object.entries(safeEnvVars).filter(([, value]) => value !== undefined);

  return (
    <main style={{ padding: "2rem", maxWidth: "1000px", margin: "0 auto" }}>
      <Link href="/" style={{ color: "#0070f3", textDecoration: "none" }}>
        &larr; Back
      </Link>
      <h1 style={{ marginTop: "1rem" }}>Environment Variables</h1>
      <p style={{ color: "#888" }}>
        Showing safe environment variables ({entries.length} defined)
      </p>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          marginTop: "1.5rem",
        }}
      >
        <thead>
          <tr>
            <th
              style={{
                textAlign: "left",
                padding: "0.75rem",
                borderBottom: "1px solid #333",
                color: "#888",
              }}
            >
              Variable
            </th>
            <th
              style={{
                textAlign: "left",
                padding: "0.75rem",
                borderBottom: "1px solid #333",
                color: "#888",
              }}
            >
              Value
            </th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(safeEnvVars).map(([key, value]) => (
            <tr key={key}>
              <td
                style={{
                  padding: "0.75rem",
                  borderBottom: "1px solid #222",
                  fontFamily: "monospace",
                  color: "#0070f3",
                }}
              >
                {key}
              </td>
              <td
                style={{
                  padding: "0.75rem",
                  borderBottom: "1px solid #222",
                  fontFamily: "monospace",
                  color: value ? "#ededed" : "#666",
                }}
              >
                {value ?? "(not set)"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
