import { cookies } from "next/headers";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function CookiesPage() {
  const cookieStore = await cookies();
  const allCookies = cookieStore.getAll();

  return (
    <main style={{ padding: "2rem", maxWidth: "1000px", margin: "0 auto" }}>
      <Link href="/" style={{ color: "#0070f3", textDecoration: "none" }}>
        &larr; Back
      </Link>
      <h1 style={{ marginTop: "1rem" }}>Request Cookies</h1>
      <p style={{ color: "#888" }}>
        {allCookies.length === 0
          ? "No cookies found in the request"
          : `Showing ${allCookies.length} cookie(s)`}
      </p>

      {allCookies.length > 0 && (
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
                Cookie Name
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
            {allCookies.map((cookie) => (
              <tr key={cookie.name}>
                <td
                  style={{
                    padding: "0.75rem",
                    borderBottom: "1px solid #222",
                    fontFamily: "monospace",
                    color: "#0070f3",
                  }}
                >
                  {cookie.name}
                </td>
                <td
                  style={{
                    padding: "0.75rem",
                    borderBottom: "1px solid #222",
                    fontFamily: "monospace",
                    wordBreak: "break-all",
                  }}
                >
                  {cookie.value}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <div
        style={{
          marginTop: "2rem",
          padding: "1rem",
          backgroundColor: "#1a1a1a",
          borderRadius: "8px",
        }}
      >
        <h3 style={{ marginTop: 0 }}>Test Cookies</h3>
        <p style={{ color: "#888", fontSize: "0.9rem" }}>
          Open browser devtools and run:
        </p>
        <code
          style={{
            display: "block",
            padding: "0.5rem",
            backgroundColor: "#0a0a0a",
            borderRadius: "4px",
            marginTop: "0.5rem",
          }}
        >
          document.cookie = &quot;test=hello&quot;; location.reload();
        </code>
      </div>
    </main>
  );
}
