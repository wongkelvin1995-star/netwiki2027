// 审计脚本公共工具：收集 ERROR / WARN / INFO，打印摘要，并把结果写入 .cache/audit/{name}.json 供报告生成使用。
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT } from './paths.mjs';

export function createAudit(name, title) {
  const a = { name, title, errors: [], warnings: [], info: [], stats: {} };
  a.error = (m) => a.errors.push(m);
  a.warn = (m) => a.warnings.push(m);
  a.note = (m) => a.info.push(m);
  a.stat = (k, v) => (a.stats[k] = v);
  return a;
}

export function finish(a, { exit = true } = {}) {
  const dir = join(ROOT, '.cache', 'audit');
  mkdirSync(dir, { recursive: true });
  const out = { name: a.name, title: a.title, ranAt: new Date().toISOString(), errors: a.errors, warnings: a.warnings, info: a.info, stats: a.stats };
  writeFileSync(join(dir, `${a.name}.json`), JSON.stringify(out, null, 2));
  const head = `[${a.name}] ${a.title}：ERROR ${a.errors.length}，WARN ${a.warnings.length}`;
  console.log(head);
  for (const [k, v] of Object.entries(a.stats)) console.log(`  · ${k}: ${typeof v === 'object' ? JSON.stringify(v) : v}`);
  for (const e of a.errors.slice(0, 40)) console.log(`  ERROR ${e}`);
  if (a.errors.length > 40) console.log(`  …另有 ${a.errors.length - 40} 条 ERROR，见 .cache/audit/${a.name}.json`);
  for (const w of a.warnings.slice(0, 25)) console.log(`  WARN  ${w}`);
  if (a.warnings.length > 25) console.log(`  …另有 ${a.warnings.length - 25} 条 WARN，见 .cache/audit/${a.name}.json`);
  for (const i of a.info.slice(0, 10)) console.log(`  INFO  ${i}`);
  if (exit && a.errors.length) process.exitCode = 1;
  return out;
}

// 允许脚本既能单独运行，也能被 audit-all 导入
export const isMain = (metaUrl) => process.argv[1] && pathToFileURL(process.argv[1]).href === metaUrl;
