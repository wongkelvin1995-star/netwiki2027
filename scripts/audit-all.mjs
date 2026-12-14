// 运行全部审计并汇总。用法：npm run audit（需先 npm run build）
import { run as seo } from './audit-seo.mjs';
import { run as keywords } from './audit-keywords.mjs';
import { run as anchors } from './audit-anchors.mjs';
import { run as content } from './audit-content.mjs';
import { run as clients } from './audit-clients.mjs';
import { run as releases } from './audit-releases.mjs';
import { run as providers } from './audit-providers.mjs';
import { run as compatibility } from './audit-compatibility.mjs';
import { run as links } from './audit-links.mjs';

const results = [];
for (const fn of [seo, keywords, anchors, content, clients, releases, providers, compatibility, links]) {
  results.push(fn());
  console.log('');
}
const e = results.reduce((s, r) => s + r.errors.length, 0);
const w = results.reduce((s, r) => s + r.warnings.length, 0);
console.log(`全部审计：ERROR ${e}，WARN ${w}`);
for (const r of results) console.log(`  ${r.errors.length ? '✗' : '✓'} ${r.name.padEnd(14)} ERROR ${r.errors.length}  WARN ${r.warnings.length}`);
if (e) process.exitCode = 1;
