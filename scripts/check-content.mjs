// 内容检查：校验 Markdown 的 frontmatter、禁用措辞、正文版本号、内部链接白名单与锚文本归属。
// 用法：node scripts/check-content.mjs [文件或目录 ...]（不带参数时检查全部 src/content）
// 退出码：有 ERROR 时为 1；WARN 不影响退出码。
import { existsSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { contentEntries, walk, readMd, hanCount, links } from './lib/content.mjs';
import { ROOT, loadJSON } from './lib/paths.mjs';

const anchors = loadJSON('SEO-ANCHOR-MAP.json');
const providers = loadJSON('src/data/providers.json').providers;
const registry = loadJSON('src/data/client-registry.json').clients;
const ALLOWED = new Set([
  ...Object.values(anchors.primary),
  ...Object.keys(anchors.variants),
  ...providers.map((p) => `/providers/${p.slug}/`),
  '/annual/2026/', '/articles/', '/about/', '/contact/', '/privacy/', '/changelog/',
]);
const SECTIONS = ['客户端百科', '订阅知识', '网络百科', 'AI工具百科', '网络安全'];
const ART_CATS = ['年度机场研究', 'Clash 知识', 'v2rayN 知识', 'Shadowrocket 知识', '网络技术', 'AI 工具'];
const BANNED = [
  [/亲测|我们测试|本站实测|作者实测|长期使用下来/, '不得使用实测类措辞'],
  [/实测/, '出现“实测”，请确认是否在转述资料原文（需加引号说明出处）'],
  [/最好的|最稳定的|最稳的|第一名|100%\s*安全|永不跑路|绝对安全|官方推荐/, '绝对化或背书措辞'],
  [/破解版|共享\s*Apple\s*ID|免费节点合集|ipa\s*下载/i, '涉及禁止提供的资源'],
];
const DATE_TODAY = '2026-12-12';

const args = process.argv.slice(2).map((a) => resolve(a));
let entries = contentEntries();
if (args.length) {
  const files = new Set(args.flatMap((a) => (existsSync(a) && statSync(a).isDirectory() ? walk(a) : [a])).map((f) => f.toLowerCase()));
  entries = entries.filter((e) => files.has(e.file.toLowerCase()));
}

let errors = 0;
let warns = 0;
const urls = new Map();
const h1s = new Map();
const titles = new Map();
for (const e of contentEntries()) {
  if (e.url) urls.set(e.url, (urls.get(e.url) || 0) + 1);
  const h = e.data?.h1 || e.data?.title;
  if (h) h1s.set(h, (h1s.get(h) || 0) + 1);
  if (e.data?.title) titles.set(e.data.title, (titles.get(e.data.title) || 0) + 1);
}

for (const e of entries) {
  const msgs = [];
  const err = (m) => { msgs.push(`  ERROR ${m}`); errors++; };
  const warn = (m) => { msgs.push(`  WARN  ${m}`); warns++; };
  if (e.error) err(e.error);
  const d = e.data || {};
  const isWiki = e.coll === 'wiki';
  // frontmatter
  if (isWiki) {
    if (!/^\/.*\/$/.test(d.url || '')) err('url 必须以 / 开头并以 / 结尾');
    if (!SECTIONS.includes(d.section)) err(`section 必须是 ${SECTIONS.join(' / ')}`);
    if (!d.breadcrumb || d.breadcrumb.length > 20) err('breadcrumb 必填且 ≤ 20 字');
    if (!d.h1 || d.h1.length < 6 || d.h1.length > 60) err('h1 必填，6–60 字');
    if (d.clientId && !registry.find((c) => c.clientId === d.clientId)) err(`clientId ${d.clientId} 不在 client-registry.json 中`);
    if (String(d.published).slice(0, 10) !== DATE_TODAY && !(d.published instanceof Date)) warn('published 建议为 2026-12-12');
  } else {
    if (!ART_CATS.includes(d.category)) err(`category 必须是 ${ART_CATS.join(' / ')}`);
    if (!d.publishDate || !d.updatedDate) err('publishDate / updatedDate 必填');
  }
  if (!d.title || d.title.length < 6 || d.title.length > 40) err(`title 必填，6–40 字（当前 ${d.title?.length ?? 0}）`);
  if (!d.description || d.description.length < 60 || d.description.length > 160) err(`description 60–160 字（当前 ${d.description?.length ?? 0}）`);
  if (!d.keyword) err('keyword 必填');
  if (d.url && urls.get(d.url) > 1) err(`url 重复：${d.url}`);
  const h = d.h1 || d.title;
  if (h && h1s.get(h) > 1) err(`H1 与其他页面重复：${h}`);
  if (d.title && titles.get(d.title) > 1) err(`title 与其他页面重复：${d.title}`);
  for (const s of d.sources || []) if (s.url && !/^https:\/\//.test(s.url)) warn(`来源链接不是 https：${s.url}`);
  for (const f of d.faq || []) {
    if (!/[？?]$/.test(f.q || '')) warn(`FAQ 问题应以问号结尾：${f.q}`);
    if ((f.a || '').length < 20) err(`FAQ 回答过短：${f.q}`);
  }
  // 正文
  const body = e.body || '';
  if (/^#\s/m.test(body)) err('正文不得包含一级标题（# ）');
  const h2 = (body.match(/^##\s/gm) || []).length;
  if (h2 < 3) warn(`## 小节只有 ${h2} 个`);
  if (!/^##\s*资料来源与局限/m.test(body)) err('缺少“## 资料来源与局限”小节');
  const han = hanCount(body);
  if (han < 700) warn(`正文汉字偏少：${han}`);
  for (const [re, m] of BANNED) {
    const hit = body.match(re);
    if (hit) (m.startsWith('出现') ? warn : err)(`${m}：“${body.slice(Math.max(0, hit.index - 12), hit.index + 16).replace(/\n/g, ' ')}”`);
  }
  const bodyNoCode = body.replace(/```[\s\S]*?```/g, '');
  const ver = bodyNoCode.match(/(?<![\d.])v?\d{1,2}\.\d{1,3}\.\d{1,3}(?![\d.])/);
  if (ver) warn(`正文疑似写了具体版本号：“${ver[0]}”（版本信息应由数据面板显示）`);
  if (/\$\d|¥\s?\d+(\.\d+)?\s*(美元)?.*App Store/.test(bodyNoCode)) warn('正文疑似写了 App 价格');
  // 链接
  const ls = links(body);
  const internal = ls.filter((l) => l.href.startsWith('/'));
  const external = ls.filter((l) => /^https?:\/\//.test(l.href));
  if (isWiki && (internal.length < 4 || internal.length > 14)) warn(`内部链接 ${internal.length} 个（建议 5–10 个）`);
  const seen = new Map();
  for (const l of internal) {
    const path = l.href.split('#')[0];
    if (!ALLOWED.has(path) && !/^\/articles\/[a-z0-9-]+\/$/.test(path)) err(`内部链接不在允许列表：${l.href}`);
    if (path === d.url) err(`链接到了自身：${l.href}`);
    seen.set(path, (seen.get(path) || 0) + 1);
    const owner = anchors.primary[l.text.trim()];
    if (owner && owner !== path) err(`锚文本“${l.text}”已登记给 ${owner}，不能指向 ${path}`);
  }
  for (const [p, n] of seen) if (n > 1) warn(`同一目标链接了 ${n} 次：${p}`);
  if (external.length > 6) warn(`外部链接 ${external.length} 个（建议 ≤ 6）`);
  for (const l of external) if (/aff|code=|ref=|invite|pan\.baidu|lanzou|t\.me\//i.test(l.href)) err(`不允许的外部链接：${l.href}`);
  if (/https?:\/\/(?!example\.com)[^\s)]*token=/i.test(body)) err('正文出现疑似真实订阅 token');

  const label = `${e.rel}  [${e.url ?? '?'}]  汉字 ${han}  内链 ${internal.length}  外链 ${external.length}  FAQ ${(d.faq || []).length}`;
  console.log(msgs.length ? `✗ ${label}\n${msgs.join('\n')}` : `✓ ${label}`);
}
console.log(`\n检查 ${entries.length} 个文件：ERROR ${errors}，WARN ${warns}`);
process.exit(errors ? 1 : 0);
