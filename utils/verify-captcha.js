import axios from 'axios';

// Server-only. Shared by /api/google (admin login) and /api/contact.
// The secret goes in the POST body, never the query string, so it can't end up
// in proxy or access logs.
export async function verifyCaptcha(token) {
    const secret = process.env.RECAPTCHA_SECRET_KEY;

    if (!secret) {
        return { ok: false, reason: 'not-configured' };
    }
    if (typeof token !== 'string' || token.length === 0) {
        return { ok: false, reason: 'missing-token' };
    }

    try {
        const params = new URLSearchParams({ secret, response: token });
        const res = await axios.post(
            'https://www.google.com/recaptcha/api/siteverify',
            params,
            {
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                timeout: 8000,
            }
        );

        return res.data?.success
            ? { ok: true }
            : { ok: false, reason: 'rejected', codes: res.data?.['error-codes'] };
    } catch (error) {
        console.error('Captcha verification error:', error.message);
        return { ok: false, reason: 'unreachable' };
    }
}
