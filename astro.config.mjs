// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // Set by the GitHub Pages workflow; the fallback is the live GitHub Pages host.
  site: process.env.SITE_URL ?? 'https://mmsbr2.github.io',
  base: process.env.BASE_PATH ?? '/',
  // The CSS is small: inline it so the first paint waits on no extra request.
  build: { inlineStylesheets: 'always' },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'id'],
    routing: { prefixDefaultLocale: false },
  },
});
