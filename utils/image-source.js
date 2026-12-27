import { getImageProps } from 'next/image';
import hosts from './image-hosts.json';

// next/image throws for any host missing from next.config.js, which would take
// the whole page down over one odd URL in the database. Check first.
export function isOptimizable(src) {
    if (typeof src !== 'string' || !src) return false;
    if (src.startsWith('/') && !src.startsWith('//')) return true;
    try {
        const { protocol, hostname } = new URL(src);
        return protocol === 'https:' && hosts.includes(hostname);
    } catch {
        return false;
    }
}

// For CSS backgrounds, where the <Image> component can't be used. `width` is
// the displayed width; the URL returned is the 2x copy.
export function optimizedUrl(src, width) {
    if (!isOptimizable(src)) return src;
    return getImageProps({ src, alt: '', width, height: width }).props.src;
}
