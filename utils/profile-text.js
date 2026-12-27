// Helpers for turning raw `profile` rows into display text.

// Splits/matches the {name} and {designation} placeholders the admin form
// documents for the hero description.
export const PLACEHOLDER_PATTERN = /(\{name\}|\{designation\})/gi;

// Plain-text version of the hero description — placeholders swapped for their
// real values. Used for <title>/<meta>, where JSX spans aren't an option.
export function fillPlaceholders(text, profile) {
    if (!text) return '';
    return text.replace(PLACEHOLDER_PATTERN, (match) =>
        match.toLowerCase() === '{name}' ? profile?.name || '' : profile?.designation || ''
    );
}

// The theme's hero and about sections expect three distinct pieces of copy:
// a short punchy line, a longer statement, and body paragraphs. The bio is
// usually stored as one block, so break it up.
//   headline   -> hero centre title
//   statement  -> the large about heading
//   paragraphs -> about body copy
export function splitBio(bio) {
    const text = (bio || '').trim();
    if (!text) return { headline: '', statement: '', paragraphs: [] };

    // Respect explicit paragraph breaks when they're written in the admin.
    const explicit = text.split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean);
    if (explicit.length > 2) {
        return { headline: explicit[0], statement: explicit[1], paragraphs: explicit.slice(2) };
    }

    // Otherwise split on sentence ends. The lookahead for a capital keeps
    // "Node.js" and similar from being treated as a sentence boundary.
    const sentences = text.split(/(?<=[.!?])\s+(?=[A-Z])/).map((s) => s.trim()).filter(Boolean);

    return {
        headline: sentences[0] || '',
        statement: sentences[1] || sentences[0] || '',
        paragraphs: sentences.slice(2),
    };
}

// The hero prints ONE huge word across the page (the reference uses
// "developer"). The theme's font ladder runs 397px down to 78px and assumes a
// single word, so take the noun off the end of the designation:
// "AI Software Engineer" -> "Engineer".
export function heroWord(profile) {
    if (profile?.hero_word?.trim()) return profile.hero_word.trim();

    const parts = profile?.designation?.trim().split(/\s+/).filter(Boolean);
    return parts?.length ? parts[parts.length - 1] : '';
}

// Letter widths of the heading font, in ems. Anything not listed is about 0.55.
const LETTER_EMS = {
    C: 0.5, E: 0.44, F: 0.43, G: 0.6, H: 0.59, I: 0.24, J: 0.38, K: 0.52, L: 0.4, M: 0.73,
    N: 0.57, O: 0.64, P: 0.52, Q: 0.64, S: 0.48, T: 0.44, U: 0.57, W: 0.74, Z: 0.5,
};

// Width of one line of heading text, in ems.
export function textEms(text) {
    const width = [...(text || '').toUpperCase()].reduce(
        (sum, letter) => sum + (LETTER_EMS[letter] ?? 0.56), 0
    );
    return Math.max(1, width).toFixed(2);
}

// The hero word is sized from its longest word so it always fits on one line
// instead of breaking mid-word.
export function longestWordEms(text) {
    return Math.max(...(text || '').split(/\s+/).map((word) => Number(textEms(word))));
}

// How much to scale text so any length fills about the same area: four times
// the characters means half the font size. The CSS turns this into pixels.
export function textFit(text) {
    return (1 / Math.sqrt(Math.max(1, (text || '').length))).toFixed(4);
}

// Splits the name for the two-tone logo lockup: first word in one colour,
// everything after it in the other.
export function nameParts(profile) {
    const parts = profile?.name?.trim().split(/\s+/).filter(Boolean) || [];
    if (parts.length === 0) return { lead: '', trail: '' };
    if (parts.length === 1) return { lead: parts[0], trail: '' };
    return { lead: parts.slice(0, -1).join(' '), trail: parts[parts.length - 1] };
}

// Compact label for the navbar logo and intro animation, e.g.
// "Mark Renier Fostanes" -> "Mark F". A `short_name` column on `profile`
// overrides it when you want something specific.
export function shortName(profile) {
    if (profile?.short_name) return profile.short_name;

    const parts = profile?.name?.trim().split(/\s+/).filter(Boolean);
    if (!parts?.length) return '';
    if (parts.length === 1) return parts[0];
    return `${parts[0]} ${parts[parts.length - 1][0]}`;
}
