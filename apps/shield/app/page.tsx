import { readFile } from "fs/promises";
import { join } from "path";

interface RouteCondition {
  type: string;
  value: string;
}

interface Route {
  src: string;
  dest: string;
  has?: RouteCondition[];
  headers?: Record<string, string>;
}

interface VercelConfig {
  routes: Route[];
}

async function getRoutes(): Promise<Route[]> {
  const configPath = join(process.cwd(), "vercel.json");
  const content = await readFile(configPath, "utf-8");
  const config: VercelConfig = JSON.parse(content);
  return config.routes;
}

function formatCondition(has?: RouteCondition[]): string {
  if (!has || has.length === 0) return "—";
  return has
    .map((c) => {
      if (c.type === "host") {
        return `Host matches: ${c.value}`;
      }
      return `${c.type}: ${c.value}`;
    })
    .join(", ");
}

export default async function Home() {
  const routes = await getRoutes();

  return (
    <main style={{ padding: "2rem", fontFamily: "system-ui, sans-serif" }}>
      <h1>Shield - CDN Cache Layer</h1>
      <p>
        Shield acts as a CDN cache layer that rewrites subdomain requests to the core
        application.
      </p>

      <h2>How It Works</h2>
      <p>
        Requests are rewritten to core&apos;s <code>/s/[subdomain]/</code> routes:
      </p>
      <ul>
        <li>
          <strong>Subdomains</strong> (*.cdn.local): subdomain is extracted
          <br />
          <code>test.cdn.local/page</code> → <code>core/s/test/page</code>
        </li>
        <li>
          <strong>Custom domains</strong>: full hostname is used
          <br />
          <code>myapp.here/page</code> → <code>core/s/myapp.here/page</code>
          <br />
          <code>myapp.com/page</code> → <code>core/s/myapp.com/page</code>
        </li>
      </ul>

      <h2>Route Configuration</h2>
      <p>
        The following routes are configured in <code>vercel.json</code>:
      </p>

      <table
        style={{
          borderCollapse: "collapse",
          width: "100%",
          marginTop: "1rem",
        }}
      >
        <thead>
          <tr style={{ borderBottom: "2px solid #333" }}>
            <th style={{ textAlign: "left", padding: "0.5rem" }}>Source</th>
            <th style={{ textAlign: "left", padding: "0.5rem" }}>Condition</th>
            <th style={{ textAlign: "left", padding: "0.5rem" }}>Destination</th>
            <th style={{ textAlign: "left", padding: "0.5rem" }}>Cache Headers</th>
          </tr>
        </thead>
        <tbody>
          {routes.map((route, i) => (
            <tr key={route.src} style={{ borderBottom: "1px solid #ccc" }}>
              <td style={{ padding: "0.5rem" }}>
                <code>{route.src}</code>
              </td>
              <td style={{ padding: "0.5rem", fontSize: "0.85em" }}>
                {formatCondition(route.has)}
              </td>
              <td style={{ padding: "0.5rem" }}>
                <code>{route.dest}</code>
              </td>
              <td style={{ padding: "0.5rem", fontSize: "0.85em" }}>
                {route.headers?.["CDN-Cache-Control"] || "—"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Shield API Endpoints</h2>
      <p>Shield also exposes its own API endpoints:</p>
      <ul>
        <li>
          <code>GET /api/shield/debug</code> - Returns debug information
        </li>
        <li>
          <code>GET /api/shield/echo</code> - Echoes request details
        </li>
      </ul>
      <p>
        <em>
          Note: <code>/api/shield/*</code> routes are handled by shield itself, not
          forwarded to core.
        </em>
      </p>
    </main>
  );
}
