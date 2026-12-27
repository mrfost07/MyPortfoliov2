import { cache } from "react";
import { supabase } from "./supabase-client";

const ATTEMPTS = 3;
const RETRY_DELAY_MS = 400;

// Throws when the database can't be reached, instead of returning empty data.
// The homepage is cached and rebuilt in the background: a failed rebuild that
// throws keeps the last good page up, whereas empty results would be cached
// and shown to visitors as a blank or "set up your profile" page.
async function run(table, query) {
    let lastError;
    for (let attempt = 1; attempt <= ATTEMPTS; attempt++) {
        const { data, error } = await query();
        if (!error) return data;

        lastError = error;
        if (attempt < ATTEMPTS) {
            await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS * attempt));
        }
    }
    throw new Error(`Could not load ${table}: ${lastError.message}`);
}

// Null means the table is genuinely empty (nothing set up yet). Cached per
// request because the layout, its metadata and the page all ask for it.
export const getProfile = cache(() =>
    run('profile', () => supabase
        .from('profile')
        .select('*')
        .limit(1)
        .maybeSingle())
);

export function getExperiences() {
    return run('experience', () => supabase
        .from('experience')
        .select('*')
        .order('created_at', { ascending: false }));
}

// Includes disabled skills; components filter on is_enabled.
export function getSkills() {
    return run('skills', () => supabase
        .from('skills')
        .select('*')
        .order('created_at', { ascending: true }));
}

export function getEducations() {
    return run('education', () => supabase
        .from('education')
        .select('*')
        .order('created_at', { ascending: false }));
}

export function getProjects() {
    return run('projects', () => supabase
        .from('projects')
        .select('*')
        .order('created_at', { ascending: false }));
}

export function getAchievements() {
    return run('achievements', () => supabase
        .from('achievements')
        .select('*')
        .order('order_index', { ascending: true }));
}

export function getCertificates() {
    return run('certificates', () => supabase
        .from('certificates')
        .select('*')
        .order('order_index', { ascending: true }));
}
