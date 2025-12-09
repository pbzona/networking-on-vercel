import Link from "next/link";

export default function Home() {
  return (
    <main style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
      <h1 style={{ marginBottom: "0.5rem" }}>Core Debug Dashboard</h1>
      <p style={{ color: "#888", marginBottom: "2rem" }}>
        This core app proxies API requests to the shield backend. Use the debug pages
        below to inspect request details.
      </p>

      <nav>
        <h2>Debug Pages</h2>
        <ul style={{ listStyle: "none", padding: 0 }}>
          <li style={{ marginBottom: "1rem" }}>
            <Link
              href="/debug/headers"
              style={{ color: "#0070f3", textDecoration: "none" }}
            >
              /debug/headers
            </Link>
            <p style={{ color: "#888", margin: "0.25rem 0 0 0", fontSize: "0.9rem" }}>
              View all incoming request headers
            </p>
          </li>
          <li style={{ marginBottom: "1rem" }}>
            <Link
              href="/debug/cookies"
              style={{ color: "#0070f3", textDecoration: "none" }}
            >
              /debug/cookies
            </Link>
            <p style={{ color: "#888", margin: "0.25rem 0 0 0", fontSize: "0.9rem" }}>
              View all cookies in the request
            </p>
          </li>
          <li style={{ marginBottom: "1rem" }}>
            <Link
              href="/debug/request"
              style={{ color: "#0070f3", textDecoration: "none" }}
            >
              /debug/request
            </Link>
            <p style={{ color: "#888", margin: "0.25rem 0 0 0", fontSize: "0.9rem" }}>
              Full request details (URL, method, etc.)
            </p>
          </li>
          <li style={{ marginBottom: "1rem" }}>
            <Link
              href="/debug/proxy"
              style={{ color: "#0070f3", textDecoration: "none" }}
            >
              /debug/proxy
            </Link>
            <p style={{ color: "#888", margin: "0.25rem 0 0 0", fontSize: "0.9rem" }}>
              Test proxy to shield and compare request details
            </p>
          </li>
          <li style={{ marginBottom: "1rem" }}>
            <Link href="/debug/env" style={{ color: "#0070f3", textDecoration: "none" }}>
              /debug/env
            </Link>
            <p style={{ color: "#888", margin: "0.25rem 0 0 0", fontSize: "0.9rem" }}>
              View environment variables (safe ones)
            </p>
          </li>
        </ul>
      </nav>

      <section style={{ marginTop: "3rem" }}>
        <h2>API Endpoints (proxied to Shield)</h2>
        <ul style={{ listStyle: "none", padding: 0 }}>
          <li style={{ marginBottom: "0.5rem" }}>
            <code
              style={{
                backgroundColor: "#1a1a1a",
                padding: "0.25rem 0.5rem",
                borderRadius: "4px",
              }}
            >
              GET /api/debug
            </code>
          </li>
          <li style={{ marginBottom: "0.5rem" }}>
            <code
              style={{
                backgroundColor: "#1a1a1a",
                padding: "0.25rem 0.5rem",
                borderRadius: "4px",
              }}
            >
              GET /api/echo
            </code>
          </li>
        </ul>
      </section>
    </main>
  );
}
