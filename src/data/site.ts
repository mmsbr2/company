import type { Lang } from '../i18n/content';
import type { ServiceKey } from '../i18n/services';

// Business facts used by the home page and the sample-site banner.
export const site = {
  name: 'MBC Studio',
  // International format without "+" or spaces, for wa.me links.
  whatsapp: '6281220202204',
  whatsappDisplay: '+62 812 2020 2204',
  email: 'halo@mbcstudio.id',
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

/** The nightclub sample has its own short address; the others sit under /work/. */
export function sampleHref(key: string) {
  return path(key === 'club' ? '/club/' : `/work/${key}/`);
}

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export type Page = 'home' | 'work' | 'careers' | ServiceKey;

// Slugs per language. Indonesian slugs use the words people search for.
const slugs: Record<Page, Record<Lang, string>> = {
  home: { en: '/', id: '/' },
  work: { en: '/work/', id: '/work/' },
  careers: { en: '/careers/', id: '/karir/' },
  design: { en: '/ui-ux-design/', id: '/jasa-desain-ui-ux/' },
  website: { en: '/website-design/', id: '/jasa-pembuatan-website/' },
  webapp: { en: '/web-app-development/', id: '/jasa-pembuatan-aplikasi-web/' },
  mobile: { en: '/mobile-app-development/', id: '/jasa-pembuatan-aplikasi-mobile/' },
};

/** Every page of the studio's own site. */
export const pages = Object.keys(slugs) as Page[];

/** A page's slug without slashes, for dynamic routes. */
export function pageSlug(lang: Lang, page: Page) {
  return slugs[page][lang].replaceAll('/', '');
}

/** URL of one of the studio's own pages in the given language. */
export function pageHref(lang: Lang, page: Page) {
  return path((lang === 'en' ? '' : '/id') + slugs[page][lang]);
}
