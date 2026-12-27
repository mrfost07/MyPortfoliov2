import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Fail loudly at startup rather than with an opaque error on the first query.
// The anon key is public by design — every table is guarded by the RLS
// policies in supabase-rls-policies.sql (public read, authenticated write).
if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error(
        'Supabase is not configured: set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY (see .env.example).'
    );
}

// Next caches server-side fetches on disk and reuses them across builds, so a
// deploy could publish months-old content. Always read fresh on the server; the
// rendered page is what gets cached (see `revalidate` in app/layout.js).
const freshFetch = (input, init) => fetch(input, { ...init, cache: 'no-store' });

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    ...(typeof window === 'undefined' ? { global: { fetch: freshFetch } } : {}),
    auth: {
        persistSession: true,
        autoRefreshToken: true,
        // Admin session lives in this tab only; nothing is read from the URL.
        detectSessionInUrl: false,
    },
});
