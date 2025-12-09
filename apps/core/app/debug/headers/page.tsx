import { headers } from "next/headers";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function HeadersPage() {
  const headersList = await headers();
  const headersObject: Record<string, string> = {};
  headersList.forEach((value, key) => {
    headersObject[key] = value;
  });

  const sortedHeaders = Object.entries(headersObject).sort(([a], [b]) =>
    a.localeCompare(b),
  );

  return (
    <main style={{ padding: "2rem", maxWidth: "1000px", margin: "0 auto" }}>
      <Link href="/" style={{ color: "#0070f3", textDecoration: "none" }}>
        &larr; Back
      </Link>
      <h1 style={{ marginTop: "1rem" }}>Request Headers</h1>
      <p style={{ color: "#888" }}>
        Showing {sortedHeaders.length} headers from the incoming request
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
              Header Name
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
          {sortedHeaders.map(([key, value]) => (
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
                  wordBreak: "break-all",
                }}
              >
                {value}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
