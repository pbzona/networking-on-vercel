import { cookies, headers } from "next/headers";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function RequestPage() {
  const headersList = await headers();
  const cookieStore = await cookies();

  const headersObject: Record<string, string> = {};
  headersList.forEach((value, key) => {
    headersObject[key] = value;
  });

  const cookiesObject: Record<string, string> = {};
  cookieStore.getAll().forEach((cookie) => {
    cookiesObject[cookie.name] = cookie.value;
  });

  const requestInfo = {
    timestamp: new Date().toISOString(),
    app: "core",
    url: {
      host: headersList.get("host"),
      xForwardedHost: headersList.get("x-forwarded-host"),
      xForwardedProto: headersList.get("x-forwarded-proto"),
      xForwardedFor: headersList.get("x-forwarded-for"),
    },
    userAgent: headersList.get("user-agent"),
    accept: headersList.get("accept"),
    acceptLanguage: headersList.get("accept-language"),
    acceptEncoding: headersList.get("accept-encoding"),
    connection: headersList.get("connection"),
    cacheControl: headersList.get("cache-control"),
    cookies: cookiesObject,
    headerCount: Object.keys(headersObject).length,
    cookieCount: Object.keys(cookiesObject).length,
  };

  return (
    <main style={{ padding: "2rem", maxWidth: "1000px", margin: "0 auto" }}>
      <Link href="/" style={{ color: "#0070f3", textDecoration: "none" }}>
        &larr; Back
      </Link>
      <h1 style={{ marginTop: "1rem" }}>Request Details</h1>
      <p style={{ color: "#888" }}>Full request information summary</p>

      <pre
        style={{
          backgroundColor: "#1a1a1a",
          padding: "1.5rem",
          borderRadius: "8px",
          overflow: "auto",
          fontSize: "0.9rem",
          lineHeight: "1.5",
        }}
      >
        {JSON.stringify(requestInfo, null, 2)}
      </pre>

      <h2 style={{ marginTop: "2rem" }}>All Headers (Raw)</h2>
      <pre
        style={{
          backgroundColor: "#1a1a1a",
          padding: "1.5rem",
          borderRadius: "8px",
          overflow: "auto",
          fontSize: "0.85rem",
          lineHeight: "1.5",
        }}
      >
        {JSON.stringify(headersObject, null, 2)}
      </pre>
    </main>
  );
}
