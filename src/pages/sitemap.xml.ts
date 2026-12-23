import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

const staticPaths = [
  '/',
  '/about/',
  '/music/',
  '/live/',
  '/gallery/',
  '/booking/',
  '/quant/',
];

export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL('https://gxlenesky.github.io/');
  const releases = (await getCollection('releases')).sort(
    (a, b) => (b.data.releaseDate ?? '').localeCompare(a.data.releaseDate ?? '') || a.id.localeCompare(b.id),
  );
  const paths = [...staticPaths, ...releases.map(r => `/music/${r.id}/`)];
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...paths.map(path => `  <url><loc>${new URL(path, base).href}</loc></url>`),
    '</urlset>',
    '',
  ].join('\n');

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
