import type { Lang } from '../i18n/content';

// Business facts used by the home page and the sample-site banner.
export const site = {
  name: 'MBC Studio',
  // International format without "+" or spaces, for wa.me links.
  whatsapp: '6289688996068',
  whatsappDisplay: '+62 896 8899 6068',
  email: 'krismahadhika@gmail.com',
};

/** Root-relative path that respects the deploy base (e.g. /company on GitHub Pages). */
export function path(p: string) {
  return import.meta.env.BASE_URL.replace(/\/$/, '') + p;
}

/**
 * srcset for a sample-site screenshot in public/home. Each one also exists at a
 * phone-friendly width (`-640` for desktop shots, `-260` for phone shots).
 */
export function shotSrcset(key: string, kind: 'desktop' | 'phone') {
  const [small, full] = kind === 'desktop' ? [640, 1200] : [260, 520];
  return `${path(`/home/${key}-${kind}-${small}.webp`)} ${small}w, ${path(`/home/${key}-${kind}.webp`)} ${full}w`;
}

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export type Page = 'home' | 'work' | 'careers';

// Slugs per language; the Indonesian careers page lives at /id/karir/.
const slugs: Record<Page, Record<Lang, string>> = {
  home: { en: '/', id: '/' },
  work: { en: '/work/', id: '/work/' },
  careers: { en: '/careers/', id: '/karir/' },
};

/** URL of one of the studio's own pages in the given language. */
export function pageHref(lang: Lang, page: Page) {
  return path((lang === 'en' ? '' : '/id') + slugs[page][lang]);
}
