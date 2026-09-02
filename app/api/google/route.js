import { NextResponse } from "next/server";
import { clientKey, rateLimit } from "@/utils/rate-limit";
import { verifyCaptcha } from "@/utils/verify-captcha";

// Server-side reCAPTCHA verification for the admin login.
export async function POST(request) {
  // Login attempts: 10 per IP per 10 minutes.
  const limit = rateLimit(`captcha:${clientKey(request)}`, { limit: 10, windowMs: 600_000 });
  if (!limit.ok) {
    return NextResponse.json(
      { success: false, error: "Too many attempts. Please try again later." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } }
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ success: false, error: "Invalid request body." }, { status: 400 });
  }

  const result = await verifyCaptcha(body?.token);

  if (result.ok) {
    return NextResponse.json({ success: true, message: "Captcha verification success!" });
  }

  if (result.reason === "not-configured") {
    console.error("RECAPTCHA_SECRET_KEY is not set — admin login cannot verify captchas.");
    return NextResponse.json(
      { success: false, error: "Captcha is not configured." },
      { status: 503 }
    );
  }

  return NextResponse.json(
    { success: false, error: "Captcha verification failed!" },
    { status: result.reason === "unreachable" ? 502 : 400 }
  );
}
