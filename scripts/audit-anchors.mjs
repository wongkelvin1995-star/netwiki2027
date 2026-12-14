// 锚文本审计：登记在 SEO-ANCHOR-MAP.json primary 中的锚文本只能指向登记 URL；
// 同一页面正文中精确匹配锚文本的重复链接；内部链接是否可点击（href 非空、不是 javascript:）。
import { loadJSON } from './lib/paths.mjs';
import { distPages } from './lib/html.mjs';
import { createAudit, finish, isMain } from './lib/audit.mjs';

export function run() {
  const a = createAudit('anchors', '内部文字链接与锚文本');
  const map = loadJSON('SEO-ANCHOR-MAP.json');
  const primary = new Map(Object.entries(map.primary).map(([k, v]) => [k.toLowerCase().replace(/\s+/g, ''), { k, v }]));
  const pages = distPages();
  let internal = 0, exact = 0;
  const targetCount = new Map();
  for (const p of pages) {
    const seenPair = new Map();
    for (const l of p.mainAnchors) {
      if (!l.href || /^javascript:/i.test(l.href)) { a.error(`${p.path} 有不可点击的链接「${l.text}」`); continue; }
      if (!l.href.startsWith('/')) continue;
      internal++;
      const target = l.href.split('#')[0];
      targetCount.set(target, (targetCount.get(target) ?? 0) + 1);
      const key = l.text.toLowerCase().replace(/\s+/g, '');
      const reg = primary.get(key);
      if (reg) {
        exact++;
        if (reg.v !== target) a.error(`${p.path} 锚文本「${l.text}」指向 ${target}，登记归属为 ${reg.v}`);
        const pair = `${key}→${target}`;
        seenPair.set(pair, (seenPair.get(pair) ?? 0) + 1);
      }
      if (!l.text) a.warn(`${p.path} 有空锚文本链接 → ${l.href}`);
    }
    for (const [pair, n] of seenPair) if (n > 3) a.warn(`${p.path} 正文中同一锚文本链接重复 ${n} 次：${pair}`);
  }
  a.stat('正文内部链接', internal);
  a.stat('精确匹配登记锚文本的链接', exact);
  a.stat('被正文链接最多的 10 个页面', [...targetCount].sort((x, y) => y[1] - x[1]).slice(0, 10).map(([u, n]) => `${u}(${n})`).join(' '));
  return finish(a, { exit: false });
}

if (isMain(import.meta.url)) { const r = run(); if (r.errors.length) process.exitCode = 1; }
