import { type NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const headers: Record<string, string> = {};
  request.headers.forEach((value, key) => {
    headers[key] = value;
  });

  return NextResponse.json({
    timestamp: new Date().toISOString(),
    app: "shield",
    method: request.method,
    url: request.url,
    headers,
    env: {
      NODE_ENV: process.env.NODE_ENV,
      CORE_HOST: process.env.CORE_HOST,
      SHIELD_HOST: process.env.SHIELD_HOST,
    },
  });
}
