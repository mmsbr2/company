// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // Set by the GitHub Pages workflow; replace with the real domain once registered.
  site: process.env.SITE_URL ?? 'https://lontarstudio.example',
  base: process.env.BASE_PATH ?? '/',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'id'],
    routing: { prefixDefaultLocale: false },
  },
});
