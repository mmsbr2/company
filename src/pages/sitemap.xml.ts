import type { APIRoute } from 'astro';
import { pageHref, pages } from '../data/site';

// The studio's own pages in both languages. The sample sites under /work/<name>/ are noindex, so they are left out.
export const GET: APIRoute = ({ site }) => {
  const urls = pages.flatMap((page) => [pageHref('en', page), pageHref('id', page)]);
  const body = urls.map((u) => `  <url><loc>${new URL(u, site).href}</loc></url>`).join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
