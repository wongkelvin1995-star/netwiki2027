// IndexNow 提交脚本（Bing 等搜索引擎）。
// 默认只演练（dry-run）：列出“本应提交”的 URL，不发出任何网络请求。
// 真正提交需要同时满足：1) 网站已部署且 key 文件可访问；2) 显式加 --submit。
//
// 提交哪些 URL —— 只提交真实变化：
//   a. .cache/changed-urls.json：check-client-sources 检测到版本号真实变化时写入的页面；
//   b. SEO-URL-REGISTRY.json 与上次成功提交快照（.cache/indexnow-state.json）相比，lastmod 变化或新出现的可索引 URL。
//   首次运行没有快照时，只在加 --initial 时提交全部可索引 URL（网站首次上线用一次）。
//
// 结果：每次真实提交都把 HTTP 状态码写入 .cache/indexnow-log.json。只有 200 / 202 才视为“已被接收”；
// “已被接收”也不代表已收录或会提升排名。
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, loadJSON } from './lib/paths.mjs';

const args = new Set(process.argv.slice(2));
const SUBMIT = args.has('--submit');
const INITIAL = args.has('--initial');
const cfg = loadJSON('indexnow.config.json');
const CACHE = join(ROOT, '.cache');
mkdirSync(CACHE, { recursive: true });
const STATE = join(CACHE, 'indexnow-state.json');
const LOG = join(CACHE, 'indexnow-log.json');
const CHANGED = join(CACHE, 'changed-urls.json');
const readJSON = (f, d) => (existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : d);

const registry = loadJSON('SEO-URL-REGISTRY.json');
const indexable = (registry.urls ?? registry).filter((u) => u.indexable);
const abs = (p) => (p.startsWith('http') ? p : `https://${cfg.host}${p}`);
const state = readJSON(STATE, null);
const changed = readJSON(CHANGED, { urls: [] });

const reasons = new Map();
const add = (url, why) => reasons.set(abs(url), [...(reasons.get(abs(url)) ?? []), why]);
for (const u of changed.urls ?? []) add(u, '客户端版本数据变化');
if (state) {
  for (const u of indexable) {
    const prev = state.lastmod[u.url];
    if (!prev) add(u.url, '新增可索引页面');
    else if (prev !== u.lastmod) add(u.url, `lastmod ${prev} → ${u.lastmod}`);
  }
} else if (INITIAL) {
  for (const u of indexable) add(u.url, '首次上线（--initial）');
}
// 只提交当前仍可索引的 URL
const allowed = new Set(indexable.map((u) => abs(u.url)));
const urls = [...reasons.keys()].filter((u) => allowed.has(u));
const dropped = [...reasons.keys()].filter((u) => !allowed.has(u));

console.log(`IndexNow：可索引 URL ${indexable.length}；待提交 ${urls.length}${dropped.length ? `；跳过非可索引 ${dropped.length}` : ''}`);
if (!state && !INITIAL) console.log('  没有上次提交快照。网站首次上线后，如需一次性提交全部可索引 URL，请运行：npm run indexnow -- --submit --initial');
for (const u of urls.slice(0, 30)) console.log(`  ${u}  ← ${reasons.get(u).join('；')}`);
if (urls.length > 30) console.log(`  …另有 ${urls.length - 30} 个`);

if (!SUBMIT) {
  console.log('演练模式（dry-run）：没有发出任何请求。加 --submit 才会真正提交。');
  process.exit(0);
}
if (!urls.length) { console.log('没有真实变化的 URL，不提交。'); process.exit(0); }

// 提交前确认 key 文件已上线且内容正确
const keyRes = await fetch(cfg.keyLocation, { redirect: 'follow' }).catch((e) => ({ ok: false, status: String(e) }));
const keyText = keyRes.ok ? (await keyRes.text()).trim() : '';
if (!keyRes.ok || keyText !== cfg.key) {
  console.error(`key 文件不可用（${cfg.keyLocation} → ${keyRes.status}）。请先部署网站，再提交。没有提交任何 URL。`);
  process.exit(1);
}

const log = readJSON(LOG, []);
let accepted = true;
for (let i = 0; i < urls.length; i += cfg.maxUrlsPerSubmit) {
  const batch = urls.slice(i, i + cfg.maxUrlsPerSubmit);
  const res = await fetch(cfg.endpoint, {
    method: 'POST',
    headers: { 'content-type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: cfg.host, key: cfg.key, keyLocation: cfg.keyLocation, urlList: batch }),
  }).catch((e) => ({ status: 0, statusText: String(e) }));
  const ok = res.status === 200 || res.status === 202;
  accepted &&= ok;
  log.push({ at: new Date().toISOString(), endpoint: cfg.endpoint, count: batch.length, status: res.status, statusText: res.statusText ?? '', accepted: ok, urls: batch });
  console.log(`  提交 ${batch.length} 个 URL → HTTP ${res.status}${ok ? '（已被接收，不代表已收录）' : '（未被接收）'}`);
}
writeFileSync(LOG, JSON.stringify(log, null, 2) + '\n');
if (accepted) {
  writeFileSync(STATE, JSON.stringify({ submittedAt: new Date().toISOString(), lastmod: Object.fromEntries(indexable.map((u) => [u.url, u.lastmod])) }, null, 2) + '\n');
  writeFileSync(CHANGED, JSON.stringify({ updatedAt: new Date().toISOString(), urls: [] }, null, 2) + '\n');
} else {
  console.error('有批次未被接收：保留快照与待提交列表，下次重试。');
  process.exitCode = 1;
}
