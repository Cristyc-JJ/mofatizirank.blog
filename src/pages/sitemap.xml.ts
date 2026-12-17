import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { BRANDS } from '../data/brands';
import { SITE } from '../data/site';

interface UrlEntry {
  loc: string;
  lastmod: string;
  changefreq: string;
  priority: string;
}

export async function GET(context: APIContext) {
  const base = (context.site?.toString() || SITE.domain).replace(/\/$/, '');
  const guides = await getCollection('guides');
  const knowledge = await getCollection('knowledge');

  const urls: UrlEntry[] = [
    { loc: `${base}/`, lastmod: SITE.lastUpdated, changefreq: 'daily', priority: '1.0' },
    { loc: `${base}/2027/`, lastmod: SITE.lastUpdated, changefreq: 'weekly', priority: '0.9' },
    { loc: `${base}/2026/`, lastmod: SITE.lastUpdated, changefreq: 'weekly', priority: '0.9' },
    { loc: `${base}/ranking/`, lastmod: SITE.lastUpdated, changefreq: 'weekly', priority: '0.9' },
    { loc: `${base}/ranking/stable/`, lastmod: SITE.lastUpdated, changefreq: 'weekly', priority: '0.9' },
    { loc: `${base}/ranking/cheap/`, lastmod: SITE.lastUpdated, changefreq: 'weekly', priority: '0.9' },
    { loc: `${base}/ranking/value/`, lastmod: SITE.lastUpdated, changefreq: 'weekly', priority: '0.9' },
    { loc: `${base}/ranking/high-speed/`, lastmod: SITE.lastUpdated, changefreq: 'weekly', priority: '0.9' },
    { loc: `${base}/magic-internet/`, lastmod: SITE.lastUpdated, changefreq: 'weekly', priority: '0.9' },
    { loc: `${base}/magic-ladder/`, lastmod: SITE.lastUpdated, changefreq: 'weekly', priority: '0.9' },
    { loc: `${base}/brands/`, lastmod: SITE.lastUpdated, changefreq: 'weekly', priority: '0.9' },
    { loc: `${base}/compare/`, lastmod: SITE.lastUpdated, changefreq: 'weekly', priority: '0.9' },
    { loc: `${base}/knowledge/`, lastmod: SITE.lastUpdated, changefreq: 'weekly', priority: '0.9' },
    { loc: `${base}/guides/`, lastmod: SITE.lastUpdated, changefreq: 'weekly', priority: '0.8' },
    { loc: `${base}/faq/`, lastmod: SITE.lastUpdated, changefreq: 'weekly', priority: '0.8' },
    { loc: `${base}/sitemap/`, lastmod: SITE.lastUpdated, changefreq: 'weekly', priority: '0.6' },
    { loc: `${base}/about/`, lastmod: SITE.lastUpdated, changefreq: 'monthly', priority: '0.5' },
    { loc: `${base}/privacy/`, lastmod: SITE.lastUpdated, changefreq: 'monthly', priority: '0.4' },
    { loc: `${base}/terms/`, lastmod: SITE.lastUpdated, changefreq: 'monthly', priority: '0.4' },
    { loc: `${base}/disclaimer/`, lastmod: SITE.lastUpdated, changefreq: 'monthly', priority: '0.5' },
    { loc: `${base}/corrections/`, lastmod: SITE.lastUpdated, changefreq: 'monthly', priority: '0.4' },
    { loc: `${base}/changelog/`, lastmod: SITE.lastUpdated, changefreq: 'weekly', priority: '0.5' },
    ...BRANDS.map((b) => ({
      loc: `${base}/brands/${b.slug}/`,
      lastmod: b.lastVerified,
      changefreq: 'weekly',
      priority: b.isFeatured ? '0.95' : '0.85',
    })),
    ...knowledge.map((k) => ({
      loc: `${base}/knowledge/${k.id}/`,
      lastmod: k.data.updatedDate,
      changefreq: 'monthly',
      priority: '0.8',
    })),
    ...guides.map((g) => ({
      loc: `${base}/guides/${g.id}/`,
      lastmod: g.data.updatedDate,
      changefreq: 'monthly',
      priority: '0.8',
    })),
  ];

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map(
      (u) =>
        `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`
    ),
    '</urlset>',
    '',
  ].join('\n');

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
}
