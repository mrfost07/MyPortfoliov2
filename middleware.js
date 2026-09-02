import { NextResponse } from "next/server";

// Security headers for every response, with extra lockdown on /admin and /api.
//
// Scope note: this runs in the app, so it raises the cost of casual scraping,
// framing and header-based attacks. It is NOT DDoS protection — volumetric
// attacks have to be absorbed upstream (Vercel WAF / Cloudflare). See README.
const BASE_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "SAMEORIGIN",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-DNS-Prefetch-Control": "off",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  "Strict-Transport-Security": "max-age=63072000; includeSubDomains; preload",
};

// Keep the admin console out of search indexes and AI crawlers entirely.
const PRIVATE_HEADERS = {
  "X-Robots-Tag": "noindex, nofollow, noarchive, nosnippet, noimageindex",
  "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
};

export function middleware(request) {
  const { pathname } = request.nextUrl;
  const response = NextResponse.next();

  for (const [key, value] of Object.entries(BASE_HEADERS)) {
    response.headers.set(key, value);
  }

  const isPrivate = pathname.startsWith("/admin") || pathname.startsWith("/api");
  if (isPrivate) {
    for (const [key, value] of Object.entries(PRIVATE_HEADERS)) {
      response.headers.set(key, value);
    }
  }

  // The admin console is same-origin only — never framed, never embedded.
  if (pathname.startsWith("/admin")) {
    response.headers.set("X-Frame-Options", "DENY");
    response.headers.set(
      "Content-Security-Policy",
      [
        "frame-ancestors 'none'",
        "base-uri 'self'",
        "form-action 'self'",
      ].join("; ")
    );
  }

  return response;
}

export const config = {
  // Everything except Next's own assets and static files.
  matcher: ["/((?!_next/static|_next/image|favicon.ico|theme/).*)"],
};
