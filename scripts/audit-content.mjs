// 内容审计：调用 check-content（frontmatter、禁用措辞、正文版本号、链接白名单），
// 并检查正文相似度、FAQ 重复与总数、薄内容页、成品 HTML 中的禁用措辞。
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { ROOT } from './lib/paths.mjs';
import { contentEntries, hanCount } from './lib/content.mjs';
import { distPages, isIndexable } from './lib/html.mjs';
import { createAudit, finish, isMain } from './lib/audit.mjs';

const shingles = (text, n = 6) => {
  const s = (text.match(/[一-鿿]/g) || []).join('');
  const set = new Set();
  for (let i = 0; i + n <= s.length; i++) set.add(s.slice(i, i + n));
  return set;
};
const jaccard = (x, y) => {
  let inter = 0;
  for (const v of x) if (y.has(v)) inter++;
  return inter / (x.size + y.size - inter || 1);
};

export function run() {
  const a = createAudit('content', '内容质量');
  // 1. check-content
  let out = '';
  try {
    out = execFileSync(process.execPath, [join(ROOT, 'scripts/check-content.mjs')], { encoding: 'utf8' });
  } catch (e) {
    out = (e.stdout ?? '') + (e.stderr ?? '');
  }
  const m = out.match(/检查 (\d+) 个文件：ERROR (\d+)，WARN (\d+)/);
  if (!m) a.error('check-content 未输出汇总');
  else {
    a.stat('Markdown 文件', Number(m[1]));
    if (Number(m[2])) a.error(`check-content 报告 ${m[2]} 个 ERROR`);
    if (Number(m[3])) a.warn(`check-content 报告 ${m[3]} 个 WARN`);
    for (const line of out.split('\n').filter((l) => /^\s+(ERROR|WARN)/.test(l)).slice(0, 30)) (line.includes('ERROR') ? a.error : a.warn)(line.trim());
  }
  // 2. 正文相似度
  const entries = contentEntries().filter((e) => e.data);
  const sh = entries.map((e) => ({ url: e.url, set: shingles(e.body), han: hanCount(e.body) }));
  let maxSim = 0, maxPair = '';
  for (let i = 0; i < sh.length; i++)
    for (let j = i + 1; j < sh.length; j++) {
      const s = jaccard(sh[i].set, sh[j].set);
      if (s > maxSim) { maxSim = s; maxPair = `${sh[i].url} ↔ ${sh[j].url}`; }
      if (s >= 0.3) a.error(`正文高度相似（${(s * 100).toFixed(1)}%）：${sh[i].url} ↔ ${sh[j].url}`);
      else if (s >= 0.15) a.warn(`正文相似度偏高（${(s * 100).toFixed(1)}%）：${sh[i].url} ↔ ${sh[j].url}`);
    }
  a.stat('最高正文相似度（6 字片段 Jaccard）', `${(maxSim * 100).toFixed(1)}%  ${maxPair}`);
  const hans = sh.map((x) => x.han).sort((x, y) => x - y);
  a.stat('Markdown 正文汉字数（最少 / 中位 / 最多）', `${hans[0]} / ${hans[Math.floor(hans.length / 2)]} / ${hans[hans.length - 1]}`);
  const pages = distPages().filter((p) => p.path !== '/404.html');
  // 2b. 品牌档案页（数据模板生成）之间的相似度：模板文字过多会像批量低价值页面
  const brand = pages.filter((p) => /^\/providers\/[a-z0-9-]+\/$/.test(p.path)).map((p) => ({ path: p.path, set: shingles(p.mainText) }));
  const bs = [];
  for (let i = 0; i < brand.length; i++) for (let j = i + 1; j < brand.length; j++) bs.push(jaccard(brand[i].set, brand[j].set));
  bs.sort((x, y) => x - y);
  if (bs.length) {
    const med = bs[Math.floor(bs.length / 2)];
    a.stat('品牌档案页两两相似度（中位 / 最高）', `${(med * 100).toFixed(1)}% / ${(bs[bs.length - 1] * 100).toFixed(1)}%（${brand.length} 页）`);
    if (med > 0.5) a.warn(`品牌档案页模板文字占比偏高：两两相似度中位数 ${(med * 100).toFixed(1)}%`);
  }
  // 3. FAQ：成品 HTML 中的 <summary>
  const faqs = new Map();
  let faqTotal = 0;
  const perPage = {};
  for (const p of pages) {
    const qs = [...p.html.matchAll(/<section class="faq"[\s\S]*?<\/section>/g)].flatMap((s) => [...s[0].matchAll(/<summary>([\s\S]*?)<\/summary>/g)].map((x) => x[1].trim()));
    if (qs.length) perPage[p.path] = qs.length;
    for (const q of qs) {
      faqTotal++;
      faqs.set(q, [...(faqs.get(q) ?? []), p.path]);
    }
  }
  for (const [q, list] of faqs) if (list.length > 1) a.error(`FAQ 在多个页面重复：「${q}」 ${list.join(', ')}`);
  a.stat('FAQ 总数（成品页面）', faqTotal);
  a.stat('首页 FAQ', perPage['/'] ?? 0);
  if (faqTotal < 80) a.warn(`FAQ 总数 ${faqTotal}，少于规划的 80`);
  if ((perPage['/'] ?? 0) < 12 || (perPage['/'] ?? 0) > 15) a.error(`首页 FAQ ${perPage['/'] ?? 0} 个，应为 12–15 个`);
  // 4. 薄内容
  for (const p of pages.filter(isIndexable)) if (p.hanCount < 300) a.warn(`可索引页面正文汉字偏少（${p.hanCount}）：${p.path}`);
  // 5. 成品 HTML 禁用措辞（排除引号内的转述）
  const BAD = [/亲测/, /最好的机场/, /永不跑路/, /100%\s*安全/, /破解版/, /免费下载\s*Shadowrocket/i, /独立评测/];
  for (const p of pages) {
    const t = p.mainText.replace(/“[^”]{0,80}”/g, '').replace(/「[^」]{0,80}」/g, '');
    for (const re of BAD) {
      const g = new RegExp(re.source, re.flags.includes('g') ? re.flags : re.flags + 'g');
      for (const m of t.matchAll(g)) {
        const before = t.slice(Math.max(0, m.index - 24), m.index);
        if (/不|非|没有|禁止|严禁|避免/.test(before)) continue; // 否定语境（例如“不称为独立评测”）
        a.error(`${p.path} 出现禁用措辞「${m[0]}」：…${before}${m[0]}…`);
      }
    }
  }
  return finish(a, { exit: false });
}

if (isMain(import.meta.url)) { const r = run(); if (r.errors.length) process.exitCode = 1; }
