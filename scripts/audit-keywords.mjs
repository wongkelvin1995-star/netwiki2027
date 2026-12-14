// 关键词审计：候选矩阵结构（500 个、10 个词簇、无搜索量字段）、主要 URL 有效性、
// 主关键词唯一归属、主关键词出现在 Title / H1、正文关键词密度（堆砌检测）。
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, loadJSON } from './lib/paths.mjs';
import { contentEntries, hanCount } from './lib/content.mjs';
import { createAudit, finish, isMain } from './lib/audit.mjs';

const TARGET = { 'Clash 相关': 80, 'v2rayN 及 V2Ray': 65, 'Shadowrocket 及小火箭': 65, '2027 机场推荐': 50, '第三方订阅链接': 50, '其他客户端': 40, '网络知识': 50, 'AI 工具': 40, '品牌兼容性': 40, '安全与常见问题': 20 };

function parseCsv(text) {
  const rows = [];
  let row = [], cell = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (q) {
      if (ch === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (ch === '"') q = false;
      else cell += ch;
    } else if (ch === '"') q = true;
    else if (ch === ',') { row.push(cell); cell = ''; }
    else if (ch === '\n') { row.push(cell.replace(/\r$/, '')); rows.push(row); row = []; cell = ''; }
    else cell += ch;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows;
}

export function run() {
  const a = createAudit('keywords', '关键词与归属');
  const file = join(ROOT, 'SEO-KEYWORD-CLUSTERS.csv');
  if (!existsSync(file)) { a.error('缺少 SEO-KEYWORD-CLUSTERS.csv（运行 node scripts/build-keywords.mjs）'); return finish(a, { exit: false }); }
  const [head, ...rows] = parseCsv(readFileSync(file, 'utf8').replace(/^﻿/, '')).filter((r) => r.length > 1);
  const idx = Object.fromEntries(head.map((h, i) => [h, i]));
  for (const need of ['关键词', '主题', '搜索意图', '主要URL', '辅助词属性', '优先级', '数据来源', '关键词竞争风险（站内）', '页面状态'])
    if (!(need in idx)) a.error(`CSV 缺少字段：${need}`);
  if (head.some((h) => /搜索量|volume|难度|KD|排名/i.test(h))) a.error('CSV 含有搜索量 / 难度 / 排名字段——本站没有这类真实数据');
  a.stat('候选关键词', rows.length);
  if (rows.length !== 500) a.error(`候选关键词数量 ${rows.length}，应为 500`);
  const byCluster = {};
  for (const r of rows) byCluster[r[idx['主题']]] = (byCluster[r[idx['主题']]] ?? 0) + 1;
  for (const [c, n] of Object.entries(TARGET)) if (byCluster[c] !== n) a.error(`词簇「${c}」${byCluster[c] ?? 0} 个，应为 ${n}`);
  a.stat('词簇分布', byCluster);
  const reg = loadJSON('SEO-URL-REGISTRY.json');
  const urls = new Set(reg.urls.map((u) => u.url));
  const seen = new Set();
  for (const r of rows) {
    const kw = r[idx['关键词']];
    if (seen.has(kw.toLowerCase())) a.error(`关键词重复：${kw}`);
    seen.add(kw.toLowerCase());
    if (!urls.has(r[idx['主要URL']])) a.error(`关键词「${kw}」的主要 URL 不存在：${r[idx['主要URL']]}`);
    if (/^高/.test(r[idx['关键词竞争风险（站内）']])) a.error(`站内高竞争风险：${kw} → ${r[idx['关键词竞争风险（站内）']]}`);
  }
  // 内容页主关键词
  const entries = contentEntries().filter((e) => e.data);
  const owner = new Map();
  for (const e of entries) {
    const k = String(e.data.keyword).toLowerCase().replace(/\s+/g, '');
    if (owner.has(k)) a.error(`主关键词「${e.data.keyword}」被两个页面同时使用：${owner.get(k)} 与 ${e.url}`);
    owner.set(k, e.url);
    // 归一化：忽略空格、大小写、虚词与标点（“v2rayN和v2rayNG区别”≈“v2rayN 与 v2rayNG 的区别”）
    const nz = (s) => String(s).toLowerCase().replace(/[\s、，,：:？?（）()·|｜“”"'「」]/g, '').replace(/[的和与及有哪些什么]/g, '');
    const kn = nz(e.data.keyword);
    const inTitle = nz(e.data.title).includes(kn);
    const inH1 = nz(e.data.h1 ?? e.data.title).includes(kn);
    if (!inTitle && !inH1) a.warn(`${e.url} 的主关键词「${e.data.keyword}」没有以完整形式出现在 Title 或 H1`);
    // 密度：主关键词在正文出现次数 / 汉字数
    const body = nz(e.body);
    const n = kn ? body.split(kn).length - 1 : 0;
    const han = hanCount(e.body) || 1;
    const per1000 = (n / han) * 1000;
    if (n === 0) a.warn(`${e.url} 正文没有以完整形式出现主关键词「${e.data.keyword}」`);
    // 纯英文产品名（Clash、Surge、DeepSeek…）是页面主题本身，会自然高频出现；只对含中文的短语型关键词做堆砌判断
    if (per1000 > 8 && /[一-鿿]/.test(kn) && [...kn].length >= 4) a.warn(`${e.url} 主关键词「${e.data.keyword}」每千字 ${per1000.toFixed(1)} 次，检查是否堆砌`);
  }
  a.stat('内容页主关键词', owner.size);
  return finish(a, { exit: false });
}

if (isMain(import.meta.url)) { const r = run(); if (r.errors.length) process.exitCode = 1; }
