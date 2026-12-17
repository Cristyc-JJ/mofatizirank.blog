import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(['选购指南', '魔法上网', '客户端教程', '网络原理', '梯子推荐专题', '套餐消费研究', '故障排查']),
    pubDate: z.string(),
    updatedDate: z.string(),
    keywords: z.array(z.string()),
    summary: z.string(),
    faqs: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
  }),
});

const knowledge = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/knowledge' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum([
      '基础概念',
      '网络线路',
      '代理协议',
      '网络性能',
      '网络安全',
      '机场套餐与流量知识',
      '客户端使用',
      '故障诊断',
    ]),
    pubDate: z.string(),
    updatedDate: z.string(),
    keywords: z.array(z.string()),
    summary: z.string(),
    coreAnswer: z.string(),
    recommendedLink: z.object({ label: z.string(), href: z.string() }).optional(),
    faqs: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
  }),
});

export const collections = { guides, knowledge };
