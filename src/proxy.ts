import { NextRequest, NextResponse } from "next/server";

export const config = {
  matcher: [
    // Run middleware on all routes except:
    // - /_next (build assets)
    // - /api (API routes)
    // - /favicon.ico and other public files
    "/((?!_next|api|favicon.ico|.*\\..*).*)",
  ],
};

export function proxy(req: NextRequest) {
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host") ?? "";
  const url = req.nextUrl;

  const parts = host.split(".");
  const subdomain = parts.length > 2 ? parts[0] : "";

  if (subdomain && !url.pathname.startsWith(`/${subdomain}`)) {
    url.pathname = `/${subdomain}`;
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}
