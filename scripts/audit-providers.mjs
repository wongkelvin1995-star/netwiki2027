// 品牌资料审计：34 家品牌字段规范、slug 唯一、档案页存在、noindex 规则（缺失 ≥ 6 项）、
// 推广链接 rel、编辑推荐与数据对应、页面上没有虚构总分。
import { loadJSON } from './lib/paths.mjs';
import { distPages } from './lib/html.mjs';
import { createAudit, finish, isMain } from './lib/audit.mjs';

export function run() {
  const a = createAudit('providers', '品牌资料');
  const data = loadJSON('src/data/providers.json');
  const ps = data.providers;
  const ed = loadJSON('src/data/editorial.json');
  a.stat('品牌数', ps.length);
  a.stat('资料日期', data.dataDate);
  a.stat('资料完整度', ps.reduce((m, p) => ((m[p.completeness] = (m[p.completeness] ?? 0) + 1), m), {}));
  const slugs = new Set();
  for (const p of ps) {
    if (slugs.has(p.slug)) a.error(`slug 重复：${p.slug}`);
    slugs.add(p.slug);
    if (!p.name) a.error(`${p.slug} 缺少名称`);
    if (!p.pricing?.entryMonthly) a.warn(`${p.slug} 没有可计算的入门月付`);
    if ((p.missingFields.length >= 6) === p.indexable) a.error(`${p.slug} noindex 规则不一致（缺失 ${p.missingFields.length} 项，indexable=${p.indexable}）`);
    for (const [k, v] of Object.entries(p.compat?.clients ?? {})) {
      if (v.status === 'verified-tested') a.error(`${p.slug}.${k} 标为已实际验证，但资料库没有验证记录`);
    }
  }
  for (const t of ed.top12) if (!slugs.has(t.slug)) a.error(`编辑推荐 TOP12 中的 ${t.slug} 不在品牌资料中`);
  const pages = distPages();
  const byPath = new Map(pages.map((p) => [p.path, p]));
  for (const p of ps) {
    const page = byPath.get(`/providers/${p.slug}/`);
    if (!page) { a.error(`缺少品牌档案页 /providers/${p.slug}/`); continue; }
    if (page.noindex !== !p.indexable) a.error(`/providers/${p.slug}/ 的 robots 与资料完整度规则不一致`);
    if (!/品牌宣称|品牌资料/.test(page.mainText)) a.warn(`/providers/${p.slug}/ 没有标注品牌宣称`);
  }
  // 推广链接
  const affHosts = new Set(ps.map((p) => { try { return new URL(p.affLink).host; } catch { return null; } }).filter(Boolean));
  let aff = 0;
  for (const pg of pages) {
    for (const l of pg.anchors) {
      let host = null;
      try { host = new URL(l.href).host; } catch {}
      if (host && affHosts.has(host)) {
        aff++;
        if (!/sponsored/.test(l.rel) || !/nofollow/.test(l.rel)) a.error(`${pg.path} 推广链接缺少 rel="sponsored nofollow"：${l.href}`);
      }
    }
    if (/综合评分[：:]\s*\d{2}|总分[：:]\s*\d{2}|\d{2}\s*\/\s*100\s*分/.test(pg.mainText)) a.error(`${pg.path} 出现具体总分，资料不足时只能显示“暂无评分”`);
  }
  // 风险标记只能出现在资料库确有风险记录的品牌上
  const riskSlugs = new Set(ps.filter((p) => p.risk?.length).map((p) => p.slug));
  for (const pg of pages) {
    for (const m of pg.html.matchAll(/<a href="\/providers\/([a-z0-9-]+)\/"[^>]*>[^<]*<\/a>\s*<span class="badge badge--warn">有风险记录<\/span>/g))
      if (!riskSlugs.has(m[1])) a.error(`${pg.path} 给没有风险记录的品牌 ${m[1]} 标了“有风险记录”`);
  }
  a.stat('有风险记录的品牌', [...riskSlugs].join(' ') || '无');
  a.stat('推广链接（已检查 rel）', aff);
  a.stat('noindex 品牌', ps.filter((p) => !p.indexable).map((p) => p.slug).join(' '));
  return finish(a, { exit: false });
}

if (isMain(import.meta.url)) { const r = run(); if (r.errors.length) process.exitCode = 1; }
