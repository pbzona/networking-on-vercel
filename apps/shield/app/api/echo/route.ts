import { type NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const headers: Record<string, string> = {};
  request.headers.forEach((value, key) => {
    headers[key] = value;
  });

  const cookies: Record<string, string> = {};
  request.cookies.getAll().forEach((cookie) => {
    cookies[cookie.name] = cookie.value;
  });

  return NextResponse.json({
    timestamp: new Date().toISOString(),
    app: "shield",
    request: {
      method: request.method,
      url: request.url,
      pathname: url.pathname,
      searchParams: Object.fromEntries(url.searchParams),
      headers,
      cookies,
    },
  });
}

export async function POST(request: NextRequest) {
  const url = new URL(request.url);
  const headers: Record<string, string> = {};
  request.headers.forEach((value, key) => {
    headers[key] = value;
  });

  const cookies: Record<string, string> = {};
  request.cookies.getAll().forEach((cookie) => {
    cookies[cookie.name] = cookie.value;
  });

  let body: unknown = null;
  const contentType = request.headers.get("content-type");
  if (contentType?.includes("application/json")) {
    body = await request.json();
  } else if (contentType?.includes("text/")) {
    body = await request.text();
  }

  return NextResponse.json({
    timestamp: new Date().toISOString(),
    app: "shield",
    request: {
      method: request.method,
      url: request.url,
      pathname: url.pathname,
      searchParams: Object.fromEntries(url.searchParams),
      headers,
      cookies,
      body,
    },
  });
}
