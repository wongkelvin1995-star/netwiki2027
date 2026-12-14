// 技术 SEO 审计（基于 dist 实际 HTML）：Title / H1 / Description 唯一性与长度、canonical、robots、
// 站点地图与可索引页面一致性、Open Graph、图片 ALT、结构化数据（类型、SoftwareApplication 作者、FAQ 可见性）、孤立页面。
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { DIST, SITE_URL } from './lib/paths.mjs';
import { distPages, isIndexable } from './lib/html.mjs';
import { createAudit, finish, isMain } from './lib/audit.mjs';

export function run() {
  const a = createAudit('seo', '技术 SEO');
  const pages = distPages().filter((p) => p.path !== '/404.html');
  const idx = pages.filter(isIndexable);
  a.stat('HTML 页面', pages.length);
  a.stat('可索引页面', idx.length);
  a.stat('noindex 页面', pages.filter((p) => p.noindex).map((p) => p.path).join(' '));

  const dup = (key, label) => {
    const m = new Map();
    for (const p of idx) {
      const v = key(p);
      if (!v) continue;
      m.set(v, [...(m.get(v) ?? []), p.path]);
    }
    for (const [v, list] of m) if (list.length > 1) a.error(`${label}重复「${v}」：${list.join(', ')}`);
  };
  dup((p) => p.title, 'Title ');
  dup((p) => p.h1s[0], 'H1 ');
  dup((p) => p.description, 'Description ');

  const len = (s) => [...(s ?? '')].length;
  for (const p of pages) {
    if (p.h1s.length !== 1) a.error(`${p.path} H1 数量 ${p.h1s.length}`);
    if (!p.title) a.error(`${p.path} 缺少 Title`);
    else if (len(p.title) > 60) a.warn(`${p.path} Title 偏长（${len(p.title)} 字符）`);
    if (!p.description) a.error(`${p.path} 缺少 Description`);
    else if (len(p.description) < 50 || len(p.description) > 170) a.warn(`${p.path} Description 长度 ${len(p.description)}`);
    if (!p.canonical) a.error(`${p.path} 缺少 canonical`);
    else if (!p.noindex && p.canonical !== p.url) a.error(`${p.path} canonical 指向 ${p.canonical}`);
    if (!p.canonical?.startsWith('https://netwiki2027.wiki/')) a.error(`${p.path} canonical 不是 https 主域名`);
    if (!p.ogTitle || !p.ogImage) a.error(`${p.path} 缺少 Open Graph`);
    if (!p.modified) a.warn(`${p.path} 缺少 dcterms.modified（站点地图 lastmod 来源）`);
    for (const img of p.imgs) {
      if (img.alt === undefined) a.error(`${p.path} 图片缺少 alt：${img.src}`);
      if (!img.width || !img.height) a.warn(`${p.path} 图片未写 width/height：${img.src}`);
    }
    // 结构化数据
    const nodes = p.jsonld.filter((j) => j.ok).flatMap((j) => j.data['@graph'] ?? [j.data]);
    for (const n of nodes) {
      if (n['@type'] === 'SoftwareApplication') {
        const au = JSON.stringify(n.author ?? '');
        if (!n.author) a.warn(`${p.path} SoftwareApplication 缺少 author（真实开发者）`);
        if (/netwiki|凯文|Kevin/i.test(au)) a.error(`${p.path} SoftwareApplication 把本站或作者标为开发者`);
        if (n.aggregateRating || n.review) a.error(`${p.path} SoftwareApplication 含评分 / 评论`);
      }
      if (n['@type'] === 'FAQPage') {
        const visible = (n.mainEntity ?? []).every((q) => p.html.includes(q.name.replace(/&/g, '&amp;').replace(/"/g, '&quot;')) || p.html.includes(q.name));
        if (!visible) a.error(`${p.path} FAQPage 中有问题未在页面可见`);
      }
      if (n.aggregateRating) a.error(`${p.path} 结构化数据含 aggregateRating`);
    }
    if (!p.types.includes('BreadcrumbList') && p.path !== '/') a.warn(`${p.path} 没有 BreadcrumbList`);
  }

  // 站点地图
  const smIndex = join(DIST, 'sitemap-index.xml');
  if (!existsSync(smIndex)) a.error('缺少 sitemap-index.xml（postbuild 未运行？）');
  else {
    const subs = [...readFileSync(smIndex, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(SITE_URL + '/', ''));
    const inMap = new Set();
    for (const s of subs) {
      if (!existsSync(join(DIST, s))) { a.error(`站点地图索引引用不存在的 ${s}`); continue; }
      for (const m of readFileSync(join(DIST, s), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)) inMap.add(m[1]);
    }
    const byUrl = new Map(pages.map((p) => [p.url, p]));
    for (const u of inMap) {
      const p = byUrl.get(u);
      if (!p) a.error(`站点地图中的 URL 不存在：${u}`);
      else if (p.noindex) a.error(`站点地图收录了 noindex 页面：${u}`);
    }
    for (const p of idx) if (!inMap.has(p.url)) a.error(`可索引页面未进入站点地图：${p.path}`);
    a.stat('站点地图 URL', inMap.size);
  }
  const robots = existsSync(join(DIST, 'robots.txt')) ? readFileSync(join(DIST, 'robots.txt'), 'utf8') : '';
  if (!/Sitemap:\s*https:\/\/netwiki2027\.wiki\/sitemap-index\.xml/.test(robots)) a.error('robots.txt 未声明 sitemap-index.xml');

  // 孤立页面：没有任何其他页面链接到它（不计导航之外的自身链接）
  const inbound = new Map(idx.map((p) => [p.path, 0]));
  for (const p of pages) {
    for (const l of p.anchors) {
      const h = l.href.split('#')[0];
      if (h && h !== p.path && inbound.has(h)) inbound.set(h, inbound.get(h) + 1);
    }
  }
  const orphans = [...inbound].filter(([u, n]) => n === 0 && u !== '/');
  for (const [u] of orphans) a.error(`孤立页面（没有站内链接指向）：${u}`);
  const weak = [...inbound].filter(([u, n]) => n > 0 && n < 3 && u !== '/');
  if (weak.length) a.note(`只有 1–2 个页面链接到的可索引页面：${weak.map(([u, n]) => `${u}(${n})`).join(' ')}`);
  return finish(a, { exit: false });
}

if (isMain(import.meta.url)) { const r = run(); if (r.errors.length) process.exitCode = 1; }
