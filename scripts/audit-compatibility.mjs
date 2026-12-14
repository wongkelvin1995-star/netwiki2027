// 兼容性审计：每个单元格的状态必须在六种状态之内；provider-stated 必须引用品牌原文且原文点名该客户端；
// 不得根据协议名称推断；verified-tested 必须有验证记录；机器可读 JSON 与资料一致。
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { loadJSON, DIST } from './lib/paths.mjs';
import { createAudit, finish, isMain } from './lib/audit.mjs';

const STATUSES = ['verified-tested', 'provider-stated', 'plan-restricted', 'request-required', 'unsupported', 'unknown'];
const NAME_RE = {
  clash: /clash/i,
  'clash-verge-rev': /clash\s*verge/i,
  v2rayn: /v2rayn(?!g)/i,
  shadowrocket: /shadowrocket|小火箭/i,
  v2rayng: /v2rayng/i,
  others: /sing-box|stash|surge|quantumult|loon|hiddify|nekobox|flclash|clash\s*party/i,
};

export function run() {
  const a = createAudit('compatibility', '客户端兼容性');
  const ps = loadJSON('src/data/providers.json').providers;
  const tally = {};
  let cells = 0;
  for (const p of ps) {
    for (const [k, v] of Object.entries(p.compat?.clients ?? {})) {
      cells++;
      tally[v.status] = (tally[v.status] ?? 0) + 1;
      if (!STATUSES.includes(v.status)) a.error(`${p.slug}.${k} 状态不合法：${v.status}`);
      if (!v.checkedAt) a.error(`${p.slug}.${k} 缺少 checkedAt`);
      if (v.status === 'provider-stated') {
        if (!v.evidence || !v.source) a.error(`${p.slug}.${k} 为品牌称兼容，但缺少原文或来源`);
        else if (k === 'others' && v.clientsUnnamed) {
          // 允许“未列名”的其他客户端，但必须是站长联系确认，且证据写明未列名
          if (v.via !== 'contact' || !/未逐一列出/.test(v.evidence)) a.error(`${p.slug}.others 标为未列名，但不是站长联系确认或证据未写明“未逐一列出”`);
        } else if (NAME_RE[k] && !NAME_RE[k].test(v.evidence)) a.error(`${p.slug}.${k} 的证据原文没有点名该客户端（疑似推断）：${v.evidence}`);
        if (v.via === 'contact' && !(v.contact?.date && v.contact?.source)) a.error(`${p.slug}.${k} 依据为站长联系确认，但缺少日期或来源`);
      }
      if (v.via === 'contact') tally['provider-stated（站长联系确认）'] = (tally['provider-stated（站长联系确认）'] ?? 0) + 1;
      if (v.status === 'verified-tested' && !v.record) a.error(`${p.slug}.${k} 标为已实际验证，但没有验证记录`);
      if (v.status === 'unknown' && v.requestRequired) a.warn(`${p.slug}.${k} 状态未知却标了需申请`);
    }
  }
  a.stat('单元格', cells);
  a.stat('状态分布', tally);
  const f = join(DIST, 'data', 'compatibility.json');
  if (!existsSync(f)) a.error('缺少 /data/compatibility.json');
  else {
    const j = JSON.parse(readFileSync(f, 'utf8'));
    const n = (j.providers ?? j.brands ?? []).length;
    if (n !== ps.length) a.error(`/data/compatibility.json 品牌数 ${n}，资料为 ${ps.length}`);
  }
  if (!tally['verified-tested']) a.note('目前没有任何“已实际验证”的兼容记录：所有单元格均为“品牌称兼容”或“品牌未提及”。');
  return finish(a, { exit: false });
}

if (isMain(import.meta.url)) { const r = run(); if (r.errors.length) process.exitCode = 1; }
