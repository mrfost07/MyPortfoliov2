// Fixed-window rate limiter for the public API routes.
//
// Deliberately small: it stops a single client hammering the contact form or
// burning the reCAPTCHA quota. It is per-instance in-memory, so on serverless
// each cold instance keeps its own counter — treat it as abuse friction, not
// as DDoS protection. Real volumetric defence belongs at the edge
// (Vercel WAF / Cloudflare rate limiting).

const buckets = new Map();
const MAX_TRACKED_CLIENTS = 5000;

export function clientKey(request) {
    const forwarded = request.headers.get("x-forwarded-for");
    const ip = forwarded?.split(",")[0]?.trim()
        || request.headers.get("x-real-ip")
        || "unknown";
    return ip;
}

/**
 * @returns {{ ok: boolean, remaining: number, retryAfter: number }}
 */
export function rateLimit(key, { limit = 5, windowMs = 60_000 } = {}) {
    const now = Date.now();
    const bucket = buckets.get(key);

    if (!bucket || now >= bucket.resetAt) {
        // Cheap eviction so a flood of unique IPs can't grow the map forever.
        if (buckets.size >= MAX_TRACKED_CLIENTS) {
            for (const [k, v] of buckets) {
                if (now >= v.resetAt) buckets.delete(k);
            }
            if (buckets.size >= MAX_TRACKED_CLIENTS) buckets.clear();
        }

        buckets.set(key, { count: 1, resetAt: now + windowMs });
        return { ok: true, remaining: limit - 1, retryAfter: 0 };
    }

    bucket.count += 1;

    if (bucket.count > limit) {
        return {
            ok: false,
            remaining: 0,
            retryAfter: Math.ceil((bucket.resetAt - now) / 1000),
        };
    }

    return { ok: true, remaining: limit - bucket.count, retryAfter: 0 };
}
