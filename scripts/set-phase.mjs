// 分阶段发布（总指令 §36）：按阶段设置 Markdown 内容页 frontmatter 的 indexable。
// 用法：node scripts/set-phase.mjs --phase=1|2|3 [--write]
//   默认只列出将要改动的文件；加 --write 才写入。改完后运行 npm run build，noindex 页面会自动退出站点地图与 RSS。
// 阶段划分（只作用于 src/content 中的 Markdown；品牌档案按资料完整度自动决定，数据页始终可索引）：
//   1：Clash、v2rayN、Shadowrocket 三个核心中心页
//   2：其余客户端页、订阅知识、网络百科、网络安全
//   3：AI 工具百科、研究文章
// 另外：frontmatter 中 reviewed: false 的页面无论阶段都保持 noindex（供人工审阅流程使用）。
import { readFileSync, writeFileSync } from 'node:fs';
import { contentEntries } from './lib/content.mjs';

const phase = Number(process.argv.find((a) => a.startsWith('--phase='))?.slice(8));
const WRITE = process.argv.includes('--write');
if (![1, 2, 3].includes(phase)) { console.error('用法：node scripts/set-phase.mjs --phase=1|2|3 [--write]'); process.exit(2); }

const HUBS = new Set(['/clients/clash/', '/clients/v2rayn/', '/clients/shadowrocket/']);
const phaseOf = (url) => (HUBS.has(url) ? 1 : url.startsWith('/ai/') || url.startsWith('/articles/') ? 3 : 2);

let changed = 0;
for (const e of contentEntries().filter((x) => x.data)) {
  const want = phaseOf(e.url) <= phase && e.data.reviewed !== false;
  if ((e.data.indexable ?? true) === want) continue;
  changed++;
  console.log(`${want ? '开放索引' : '设为 noindex'}  阶段 ${phaseOf(e.url)}  ${e.url}`);
  if (!WRITE) continue;
  const raw = readFileSync(e.file, 'utf8');
  const m = raw.match(/^(---\r?\n)([\s\S]*?)(\r?\n---)/);
  let fm = m[2];
  fm = /^indexable:.*$/m.test(fm) ? fm.replace(/^indexable:.*$/m, `indexable: ${want}`) : `${fm}\nindexable: ${want}`;
  writeFileSync(e.file, raw.replace(m[0], `${m[1]}${fm}${m[3]}`));
}
console.log(`阶段 ${phase}：${changed} 个文件需要改动${WRITE ? '，已写入' : '（演练，加 --write 写入）'}。`);
