import { transliterate } from './transliterate.js';

export function slugify(text) {
    return transliterate(text)
        .toString()
        .toLowerCase()
        .trim()
        .replace(/[\s\W-]+/g, '-')
        .replace(/^-+|-+$/g, '');
}