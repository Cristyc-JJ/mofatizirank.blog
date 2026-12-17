import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://mofatizirank.blog',
  trailingSlash: 'always',
  compressHTML: true,
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404') && !page.includes('/search/'),
      changefreq: 'weekly',
      priority: 0.7,
      serialize(item) {
        item.lastmod = '2026-12-17T09:30:00.000Z';
        return item;
      },
    }),
  ],
  build: {
    format: 'directory',
  },
});
