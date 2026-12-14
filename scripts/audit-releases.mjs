// 版本审计：CLIENT-SOURCES.json 的新鲜度；页面展示的版本号与数据一致（版本只能由数据面板输出）；
// 发布历史记录完整、不被覆盖；正式版与预发布版分开。
import { loadJSON } from './lib/paths.mjs';
import { distPages } from './lib/html.mjs';
import { contentEntries } from './lib/content.mjs';
import { createAudit, finish, isMain } from './lib/audit.mjs';

export function run() {
  const a = createAudit('releases', '软件版本资讯');
  const src = loadJSON('src/data/CLIENT-SOURCES.json');
  const hist = loadJSON('src/data/release-history.json').events;
  const ageDays = (Date.now() - new Date(src.generatedAt).getTime()) / 86400000;
  a.stat('版本数据生成时间', src.generatedAt);
  if (ageDays > 7) a.warn(`版本数据已 ${ageDays.toFixed(1)} 天未更新，请运行 npm run check:clients`);
  a.stat('历史事件', hist.length);
  const ids = new Set(src.clients.map((c) => c.clientId));
  for (const e of hist) {
    if (!ids.has(e.clientId)) a.error(`历史事件引用未知客户端 ${e.clientId}`);
    if (!e.detectedAt || !e.to) a.error(`历史事件缺少 detectedAt / to：${JSON.stringify(e)}`);
  }
  for (const c of src.clients.filter((c) => c.stableVersion))
    if (!hist.some((e) => e.clientId === c.clientId)) a.warn(`${c.clientId} 没有任何历史记录（基线缺失）`);
  // 版本号只应出现在数据面板中：检查每个版本字符串在 /releases/ 与对应页面是否一致展示
  const pages = distPages();
  const rel = pages.find((p) => p.path === '/releases/');
  if (!rel) a.error('缺少 /releases/ 页面');
  for (const c of src.clients.filter((c) => c.stableVersion && c.sourceStatus === 'ok')) {
    if (rel && !rel.html.includes(`<code>${c.stableVersion}</code>`)) a.error(`/releases/ 没有展示 ${c.clientId} 当前正式版 ${c.stableVersion}`);
    if (c.prereleaseVersion && rel && !rel.html.includes(`<code>${c.prereleaseVersion}</code>`)) a.error(`/releases/ 没有展示 ${c.clientId} 预发布版 ${c.prereleaseVersion}`);
  }
  // Markdown 正文不得手写版本号（版本由数据面板输出）
  const VER = /\bv?\d+\.\d+\.\d+(?:[-+.][0-9A-Za-z.]+)?\b/g;
  const known = new Set(src.clients.flatMap((c) => [c.stableVersion, c.prereleaseVersion, ...(c.recentReleases ?? []).map((r) => r.tag)]).filter(Boolean));
  for (const e of contentEntries().filter((e) => e.data)) {
    const body = e.body.replace(/```[\s\S]*?```/g, '').replace(/\]\([^)]*\)/g, ']');
    for (const m of body.matchAll(VER)) {
      if (/^\d{4}\.\d+\.\d+$/.test(m[0])) continue;
      if (known.has(m[0]) || known.has(`v${m[0]}`)) a.error(`${e.url} 正文手写了客户端版本号 ${m[0]}（应由数据面板显示）`);
    }
  }
  a.stat('正式版 / 预发布版', `${src.clients.filter((c) => c.stableVersion).length} / ${src.clients.filter((c) => c.prereleaseVersion).length}`);
  return finish(a, { exit: false });
}

if (isMain(import.meta.url)) { const r = run(); if (r.errors.length) process.exitCode = 1; }
