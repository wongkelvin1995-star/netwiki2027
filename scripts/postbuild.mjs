// 构建后处理：
// 1) 基础闸门检查（缺 Title/H1、JSON-LD 解析失败、资料文件泄露到 dist）——发现即让构建失败；
// 2) 按栏目拆分生成站点地图（只收录可索引、自我规范的 200 页面，lastmod 取页面 dcterms.modified）；
// 3) 生成 SEO-URL-REGISTRY.json 与 SEO-CONTENT-REGISTRY.json。
import { writeFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, DIST, SITE_URL, loadJSON } from './lib/paths.mjs';
import { distPages, isIndexable } from './lib/html.mjs';
import { contentEntries, hanCount, walk } from './lib/content.mjs';

const pages = distPages().filter((p) => p.path !== '/404.html' || true);
const errors = [];

// ---------- 1. 闸门检查 ----------
for (const p of pages) {
  if (p.path === '/404.html') continue;
  if (!p.title) errors.push(`${p.path} 缺少 <title>`);
  if (p.h1s.length !== 1) errors.push(`${p.path} H1 数量为 ${p.h1s.length}`);
  if (!p.description) errors.push(`${p.path} 缺少 meta description`);
  if (!p.canonical) errors.push(`${p.path} 缺少 canonical`);
  for (const j of p.jsonld) if (!j.ok) errors.push(`${p.path} JSON-LD 解析失败：${j.error}`);
}
const leaked = walk(DIST, '').filter((f) => /AUTHOR_KEVIN|EEAT_KEVIN|source-data|机场资料库|\.md$/i.test(f));
for (const f of leaked) errors.push(`资料文件出现在 dist：${f}`);

// ---------- 2. 站点地图 ----------
const GROUPS = [
  ['clients', (u) => u.startsWith('/clients/')],
  ['providers', (u) => u.startsWith('/providers/')],
  ['network', (u) => u.startsWith('/network/')],
  ['ai', (u) => u.startsWith('/ai/')],
  ['articles', (u) => u.startsWith('/articles/')],
  ['releases', (u) => u.startsWith('/releases/')],
  ['core', () => true],
];
const indexable = pages.filter(isIndexable);
const buckets = Object.fromEntries(GROUPS.map(([k]) => [k, []]));
for (const p of indexable) {
  const g = GROUPS.find(([, fn]) => fn(p.path))[0];
  buckets[g].push(p);
}
const esc = (s) => s.replace(/&/g, '&amp;');
const today = new Date().toISOString().slice(0, 10);
const indexEntries = [];
for (const [g, list] of Object.entries(buckets)) {
  if (!list.length) continue;
  const name = `sitemap-${g}.xml`;
  const body = list
    .map((p) => `  <url>\n    <loc>${esc(p.url)}</loc>${p.modified ? `\n    <lastmod>${p.modified}</lastmod>` : ''}\n  </url>`)
    .join('\n');
  writeFileSync(join(DIST, name), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`);
  const last = list.map((p) => p.modified).filter(Boolean).sort().pop() ?? today;
  indexEntries.push({ name, last, count: list.length });
}
writeFileSync(
  join(DIST, 'sitemap-index.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexEntries
    .map((e) => `  <sitemap>\n    <loc>${SITE_URL}/${e.name}</loc>\n    <lastmod>${e.last}</lastmod>\n  </sitemap>`)
    .join('\n')}\n</sitemapindex>\n`,
);
// 兼容只认 sitemap.xml 的工具：与 sitemap-index.xml 内容相同
writeFileSync(join(DIST, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexEntries
  .map((e) => `  <sitemap>\n    <loc>${SITE_URL}/${e.name}</loc>\n    <lastmod>${e.last}</lastmod>\n  </sitemap>`)
  .join('\n')}\n</sitemapindex>\n`);

// ---------- 3. 注册表 ----------
const anchorMap = loadJSON('SEO-ANCHOR-MAP.json');
const ownerOf = {};
for (const [kw, url] of Object.entries(anchorMap.primary)) (ownerOf[url] ??= []).push(kw);
const entries = contentEntries();
const byUrl = new Map(entries.filter((e) => e.data).map((e) => [e.url, e]));

const urlRegistry = {
  generatedAt: new Date().toISOString(),
  note: '由 scripts/postbuild.mjs 根据 dist 实际页面生成。inSitemap = 可索引且 canonical 指向自身。',
  total: pages.length,
  indexable: indexable.length,
  noindex: pages.filter((p) => p.noindex).length,
  urls: pages
    .filter((p) => p.path !== '/404.html')
    .map((p) => {
      const e = byUrl.get(p.path);
      return {
        url: p.path,
        title: p.title,
        h1: p.h1s[0] ?? null,
        description: p.description,
        canonical: p.canonical,
        indexable: !p.noindex,
        inSitemap: isIndexable(p),
        lastmod: p.modified,
        schemaTypes: [...new Set(p.types)],
        source: e ? e.rel : 'src/pages',
        primaryKeyword: e?.data?.keyword ?? null,
        anchorKeywords: ownerOf[p.path] ?? [],
        mainHanCount: p.hanCount,
      };
    }),
};
writeFileSync(join(ROOT, 'SEO-URL-REGISTRY.json'), JSON.stringify(urlRegistry, null, 2) + '\n');

const plan = loadJSON('src/data/article-plan.json');
const contentRegistry = {
  generatedAt: new Date().toISOString(),
  note: '内容登记：每个 Markdown 词条 / 文章的主关键词、辅助词、篇幅与资料来源数量；articlePlan 记录总指令 40 个选题的发布、合并或暂缓情况。',
  entries: entries
    .filter((e) => e.data)
    .map((e) => ({
      url: e.url,
      file: e.rel,
      collection: e.coll,
      title: e.data.title,
      h1: e.data.h1 ?? e.data.title,
      keyword: e.data.keyword,
      secondary: e.data.secondary ?? [],
      section: e.data.section ?? e.data.category,
      hanCount: hanCount(e.body),
      faqCount: (e.data.faq ?? []).length,
      sourcesCount: (e.data.sources ?? []).length,
      indexable: e.data.indexable !== false,
      published: String(e.data.published ?? e.data.publishDate ?? '').slice(0, 10),
      updated: String(e.data.updated ?? e.data.updatedDate ?? '').slice(0, 10),
      builtInDist: pages.some((p) => p.path === e.url),
    })),
  articlePlan: plan.items.map((i) => ({ ...i, exists: i.url ? pages.some((p) => p.path === i.url) : false })),
};
writeFileSync(join(ROOT, 'SEO-CONTENT-REGISTRY.json'), JSON.stringify(contentRegistry, null, 2) + '\n');

const missingPlan = contentRegistry.articlePlan.filter((i) => i.url && !i.exists);
console.log(`postbuild：${pages.length} 个 HTML；可索引 ${indexable.length}；站点地图 ${indexEntries.map((e) => `${e.name}(${e.count})`).join(' ')}`);
if (missingPlan.length) console.log(`  提示：文章计划指向的 ${missingPlan.length} 个 URL 尚未生成：${missingPlan.map((i) => i.url).join(', ')}`);
if (errors.length) {
  console.error(`postbuild 发现 ${errors.length} 个错误：\n- ` + errors.join('\n- '));
  process.exit(1);
}
