import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { BRANDS } from '../data/brands';
import { SITE } from '../data/site';

export async function GET(context: APIContext) {
  const guides = await getCollection('guides');

  const items = [
    ...guides.map((g) => ({
      title: g.data.title,
      description: g.data.description,
      pubDate: new Date(g.data.updatedDate),
      link: `/guides/${g.id}/`,
    })),
    ...BRANDS.map((b) => ({
      title: `${b.name}档案与套餐资料（#${String(b.rank).padStart(2, '0')}）`,
      description: b.summary,
      pubDate: new Date(b.lastVerified),
      link: `/brands/${b.slug}/`,
    })),
  ];

  return rss({
    title: SITE.name,
    description: SITE.description,
    site: context.site ?? SITE.domain,
    items,
    customData: '<language>zh-cn</language>',
  });
}
