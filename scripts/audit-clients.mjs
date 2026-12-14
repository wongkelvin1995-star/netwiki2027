// 客户端来源审计：注册表与 CLIENT-SOURCES.json 一致；所有 GitHub / App Store 外链都指向登记的原始渠道；
// 不出现安装包直链、网盘或第三方下载站；SoftwareApplication 只描述登记软件。
import { loadJSON } from './lib/paths.mjs';
import { distPages } from './lib/html.mjs';
import { createAudit, finish, isMain } from './lib/audit.mjs';

const REQUIRED = ['clientId', 'name', 'sourceUrl', 'repositoryOwner', 'repositoryName', 'stableVersion', 'prereleaseVersion', 'publishedAt', 'checkedAt', 'releaseNotes', 'supportedPlatforms', 'sourceStatus'];

export function run() {
  const a = createAudit('clients', '客户端来源');
  const reg = loadJSON('src/data/client-registry.json').clients;
  const src = loadJSON('src/data/CLIENT-SOURCES.json');
  const byId = new Map(src.clients.map((c) => [c.clientId, c]));
  a.stat('登记客户端', reg.length);
  a.stat('来源状态', src.clients.reduce((m, c) => ((m[c.sourceStatus] = (m[c.sourceStatus] ?? 0) + 1), m), {}));
  for (const r of reg) {
    const c = byId.get(r.clientId);
    if (!c) { a.error(`CLIENT-SOURCES.json 缺少 ${r.clientId}`); continue; }
    for (const f of REQUIRED) if (!(f in c) && !(r.source === 'appstore' && /^repository/.test(f))) a.error(`${r.clientId} 缺少字段 ${f}`);
    if (r.source === 'github') {
      const expect = `https://github.com/${r.repositoryOwner}/${r.repositoryName}`.toLowerCase();
      if (c.sourceStatus !== 'not-found' && c.sourceUrl?.toLowerCase() !== expect) a.warn(`${r.clientId} sourceUrl ${c.sourceUrl} 与注册表 ${expect} 不一致（仓库可能已迁移）`);
    } else if (!/^https:\/\/apps\.apple\.com\//.test(c.sourceUrl ?? '')) a.error(`${r.clientId} 的来源不是 App Store 商品页`);
    if (c.sourceStatus === 'ok' && !c.stableVersion) a.error(`${r.clientId} 状态正常但没有正式版版本号`);
    if (c.prereleaseVersion && c.prereleaseVersion === c.stableVersion) a.error(`${r.clientId} 正式版与预发布版相同`);
  }
  // 成品 HTML 中的外链
  const allowedRepos = new Set(reg.filter((r) => r.source === 'github').flatMap((r) => [`${r.repositoryOwner}/${r.repositoryName}`.toLowerCase(), (r.formerRepository ?? '').toLowerCase()]).filter(Boolean));
  for (const c of src.clients) if (c.repositoryOwner) allowedRepos.add(`${c.repositoryOwner}/${c.repositoryName}`.toLowerCase());
  const appIds = new Set([
    ...reg.filter((r) => r.source === 'appstore').map((r) => r.appStoreId),
    ...reg.flatMap((r) => (r.altChannels ?? []).filter((x) => x.type === 'appstore').map((x) => x.appStoreId)),
  ]);
  const pages = distPages();
  let gh = 0, store = 0;
  const otherRepos = new Map();
  for (const p of pages) {
    for (const l of p.anchors) {
      const h = l.href;
      if (/\.(exe|msi|dmg|apk|ipa|zip|7z|deb|rpm|AppImage)(\?|$)/i.test(h)) a.error(`${p.path} 链接到安装包文件：${h}`);
      if (/pan\.baidu|lanzou|mega\.nz|drive\.google|123pan|aliyundrive|quark\.cn/i.test(h)) a.error(`${p.path} 链接到网盘：${h}`);
      const g = h.match(/^https:\/\/github\.com\/([^/]+)\/([^/#?]+)/i);
      if (g) {
        gh++;
        const repo = `${g[1]}/${g[2]}`.toLowerCase();
        if (!allowedRepos.has(repo)) otherRepos.set(repo, [...(otherRepos.get(repo) ?? []), p.path]);
      }
      const s = h.match(/^https:\/\/apps\.apple\.com\/.*id(\d+)/);
      if (s) {
        store++;
        if (!appIds.has(s[1])) a.warn(`${p.path} 链接到未登记的 App Store 应用 id${s[1]}`);
      }
    }
    for (const n of p.jsonld.filter((j) => j.ok).flatMap((j) => j.data['@graph'] ?? [j.data]))
      if (n['@type'] === 'SoftwareApplication' && !src.clients.some((c) => c.sourceUrl === n.url)) a.error(`${p.path} SoftwareApplication 指向未登记软件 ${n.url}`);
  }
  for (const [repo, list] of otherRepos) a.note(`引用未登记的 GitHub 仓库（资料来源链接，不作为下载渠道）：${repo} ← ${[...new Set(list)].slice(0, 4).join(', ')}`);
  a.stat('GitHub 外链', gh);
  a.stat('App Store 外链', store);
  return finish(a, { exit: false });
}

if (isMain(import.meta.url)) { const r = run(); if (r.errors.length) process.exitCode = 1; }
