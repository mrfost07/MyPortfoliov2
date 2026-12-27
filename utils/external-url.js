// URLs are typed freehand in the admin. Without a scheme the browser treats
// "example.github.io/app" as a path on this site and lands on our own 404, so
// add https:// when it's missing. Returns null for anything that isn't a web
// address, so callers can render plain text instead of a dead link.
export function externalUrl(value) {
    const raw = String(value ?? '').trim();
    if (!raw) return null;

    const hasScheme = /^[a-z][a-z\d+.-]*:/i.test(raw) && !/^[^/]*:\d+(\/|$)/.test(raw);
    const candidate = hasScheme ? raw : `https://${raw.replace(/^\/+/, '')}`;

    try {
        const url = new URL(candidate);
        const isWeb = url.protocol === 'https:' || url.protocol === 'http:';
        return isWeb && url.hostname.includes('.') ? url.href : null;
    } catch {
        return null;
    }
}
