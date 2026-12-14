import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const source = z.object({ label: z.string(), url: z.string().url().optional() });
const faq = z.object({ q: z.string().min(6), a: z.string().min(20) });

// 百科词条：客户端、订阅、网络、AI 工具、网络安全。URL 由 frontmatter 的 url 决定，
// 渲染入口为 src/pages/[...wiki].astro。title 不含站点后缀，布局统一追加“ - NetWiki 2027”。
const wiki = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/wiki' }),
  schema: z.object({
    url: z.string().startsWith('/').endsWith('/'),
    title: z.string().min(6).max(40),
    h1: z.string().min(6).max(60),
    description: z.string().min(60).max(160),
    keyword: z.string(),
    secondary: z.array(z.string()).default([]),
    section: z.enum(['客户端百科', '订阅知识', '网络百科', 'AI工具百科', '网络安全']),
    breadcrumb: z.string().max(20),
    parent: z.string().startsWith('/').endsWith('/').optional(),
    published: z.coerce.date(),
    updated: z.coerce.date(),
    dataBlock: z
      .enum([
        'none',
        'client-card',
        'clash-family',
        'clash-download',
        'clash-releases',
        'v2rayn-download',
        'v2rayn-releases',
        'shadowrocket-download',
        'shadowrocket-releases',
        'apple-clients',
        'compat-summary',
        'subscription-policy',
        'speedtests',
        'ai-tools',
      ])
      .default('none'),
    clientId: z.string().optional(),
    schemaType: z.enum(['TechArticle', 'Article']).default('TechArticle'),
    related: z.array(z.string()).default([]),
    sources: z.array(source).default([]),
    faq: z.array(faq).default([]),
    indexable: z.boolean().default(true),
    // 人工审阅标记：false 表示尚未由凯文审阅定稿（scripts/set-phase.mjs 会保持其 noindex）
    reviewed: z.boolean().optional(),
  }),
});

// 原创研究文章：/articles/{id}/
const articles = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string().min(8).max(40),
    h1: z.string().min(8).max(60).optional(),
    description: z.string().min(60).max(160),
    category: z.enum(['年度机场研究', 'Clash 知识', 'v2rayN 知识', 'Shadowrocket 知识', '网络技术', 'AI 工具']),
    keyword: z.string(),
    secondary: z.array(z.string()).default([]),
    publishDate: z.coerce.date(),
    updatedDate: z.coerce.date(),
    related: z.array(z.string()).default([]),
    sources: z.array(source).default([]),
    plan: z.number().int().min(1).max(40).optional(),
    // 分阶段发布：未审阅定稿的文章设为 false，页面仍可访问但 noindex、不进站点地图
    indexable: z.boolean().default(true),
    reviewed: z.boolean().optional(),
  }),
});

export const collections = { wiki, articles };
