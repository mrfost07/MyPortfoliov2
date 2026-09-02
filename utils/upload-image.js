import { supabase } from './supabase-client';

export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;

const ALLOWED_TYPES = [
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/gif',
    'image/avif',
];

/**
 * Validates and uploads an admin image to the `portfolio` bucket.
 *
 * Storage writes are already restricted to authenticated users by RLS; this
 * adds the client-side checks the forms were missing (type, size) and gives
 * every upload a clean, collision-free name with a long cache lifetime.
 *
 * @param {File} file
 * @param {string} folder e.g. "projects", "certificates"
 * @returns {Promise<string>} public URL
 */
export async function uploadImage(file, folder) {
    if (!file) throw new Error('No file selected.');

    if (!ALLOWED_TYPES.includes(file.type)) {
        throw new Error('Only JPEG, PNG, WebP, GIF or AVIF images are allowed.');
    }

    if (file.size > MAX_UPLOAD_BYTES) {
        const mb = Math.round(MAX_UPLOAD_BYTES / 1024 / 1024);
        throw new Error(`Image is too large — maximum ${mb}MB.`);
    }

    // The old naming used a raw Math.random(), producing paths like
    // "0.7700610912347956.png". Keep it readable and collision-free instead.
    const extension = (file.name.split('.').pop() || 'jpg')
        .toLowerCase()
        .replace(/[^a-z0-9]/g, '')
        .slice(0, 5) || 'jpg';
    const unique = globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    const path = `${folder}/${unique}.${extension}`;

    const { error } = await supabase.storage.from('portfolio').upload(path, file, {
        contentType: file.type,
        cacheControl: '31536000',
        upsert: false,
    });

    if (error) throw error;

    const { data: { publicUrl } } = supabase.storage.from('portfolio').getPublicUrl(path);
    return publicUrl;
}
