// 链接审计：站内链接全部能解析到 dist 中的文件（含锚点 id）；没有 http:// 外链；
// 外部链接列表输出供人工抽查（脚本不访问外网，避免误判与对第三方的批量请求）。
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { DIST } from './lib/paths.mjs';
import { distPages } from './lib/html.mjs';
import { createAudit, finish, isMain } from './lib/audit.mjs';

export function run() {
  const a = createAudit('links', '死链与外链');
  const pages = distPages();
  const ids = new Map(pages.map((p) => [p.path, new Set([...p.html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))]));
  let internal = 0;
  const external = new Map();
  for (const p of pages) {
    for (const l of p.anchors) {
      const h = l.href;
      if (!h || h.startsWith('mailto:')) continue;
      if (h.startsWith('http://')) a.error(`${p.path} 使用 http 外链：${h}`);
      if (/^https?:\/\//.test(h)) {
        if (/^https:\/\/netwiki2027\.wiki/.test(h)) a.warn(`${p.path} 站内链接写成了绝对地址：${h}`);
        else external.set(h, [...(external.get(h) ?? []), p.path]);
        continue;
      }
      if (h.startsWith('#')) {
        if (!ids.get(p.path)?.has(decodeURIComponent(h.slice(1)))) a.error(`${p.path} 页内锚点不存在：${h}`);
        continue;
      }
      internal++;
      const [path, hash] = h.split('#');
      const clean = path.split('?')[0];
      let file;
      if (clean.endsWith('/')) file = join(DIST, clean, 'index.html');
      else file = join(DIST, clean);
      if (!existsSync(file)) { a.error(`${p.path} 死链：${h}`); continue; }
      if (!clean.endsWith('/') && !/\.(xml|json|txt|svg|png|webp|ico)$/.test(clean)) a.warn(`${p.path} 链接缺少结尾斜杠：${h}`);
      if (hash && clean.endsWith('/') && !ids.get(clean)?.has(decodeURIComponent(hash))) a.error(`${p.path} 链接锚点不存在：${h}`);
    }
  }
  a.stat('站内链接', internal);
  a.stat('不同的外部链接', external.size);
  const hosts = {};
  for (const u of external.keys()) { const h = new URL(u).host; hosts[h] = (hosts[h] ?? 0) + 1; }
  a.stat('外链域名（前 15）', Object.entries(hosts).sort((x, y) => y[1] - x[1]).slice(0, 15).map(([h, n]) => `${h}(${n})`).join(' '));
  return finish(a, { exit: false });
}

if (isMain(import.meta.url)) { const r = run(); if (r.errors.length) process.exitCode = 1; }
