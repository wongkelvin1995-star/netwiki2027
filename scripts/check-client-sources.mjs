// 客户端来源检查：从原始发布渠道读取版本资料，写入 src/data/CLIENT-SOURCES.json。
// - GitHub 项目：GitHub Releases API（区分正式版与预发布版，草稿忽略）
// - Apple App Store 应用：iTunes Lookup API（按注册表中的商店地区）
// 规则：
// 1. 只在读取成功时更新记录；读取失败时保留上一次真实记录，并把 sourceStatus 标为 "error-kept-last"。
// 2. 只有版本号真的变化时才写入 release-history.json，并把受影响页面写入 .cache/changed-urls.json（供 IndexNow 使用）。
// 3. 不猜测版本、不补全缺失字段。
// 用法：node scripts/check-client-sources.mjs [--dry-run] [--only=v2rayn,shadowrocket]
// 可选环境变量：GITHUB_TOKEN（提高 GitHub API 速率上限；GitHub Actions 中自动提供）
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const REG = join(ROOT, 'src/data/client-registry.json');
const OUT = join(ROOT, 'src/data/CLIENT-SOURCES.json');
const HIST = join(ROOT, 'src/data/release-history.json');
const CHANGED = join(ROOT, '.cache/changed-urls.json');
const DRY = process.argv.includes('--dry-run');
const onlyArg = process.argv.find((a) => a.startsWith('--only='));
const ONLY = onlyArg ? new Set(onlyArg.slice(7).split(',')) : null;

const readJson = (p, d) => (existsSync(p) ? JSON.parse(readFileSync(p, 'utf8')) : d);
const registry = readJson(REG, { clients: [] }).clients;
const prev = readJson(OUT, { clients: [] });
const prevById = Object.fromEntries((prev.clients || []).map((c) => [c.clientId, c]));
const history = readJson(HIST, { events: [] });
const now = new Date().toISOString();

const GH_HEADERS = {
  'User-Agent': 'netwiki-client-source-check',
  Accept: 'application/vnd.github+json',
  'X-GitHub-Api-Version': '2022-11-28',
  ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
};

async function getJson(url, headers = {}) {
  const res = await fetch(url, { headers, signal: AbortSignal.timeout(30000) });
  if (!res.ok) {
    const err = new Error(`HTTP ${res.status} ${url}`);
    err.status = res.status;
    throw err;
  }
  return res.json();
}

function platformsFromAssets(names) {
  const set = new Set();
  for (const raw of names) {
    const n = raw.toLowerCase();
    if (/(^|[^a-z])win(dows)?|\.exe$|\.msi$|\.msix$/.test(n)) set.add('Windows');
    if (/mac|darwin|osx|\.dmg$|\.pkg$/.test(n)) set.add('macOS');
    if (/linux|\.deb$|\.rpm$|appimage|\.pkg\.tar/.test(n)) set.add('Linux');
    if (/android|\.apk$/.test(n)) set.add('Android');
    if (/freebsd/.test(n)) set.add('FreeBSD');
  }
  return [...set];
}

function excerpt(text, max = 280) {
  if (!text) return null;
  const t = String(text)
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/[#>*`]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (!t) return null;
  return t.length > max ? `${t.slice(0, max)}…` : t;
}

async function checkGithub(c) {
  const base = `https://api.github.com/repos/${c.repositoryOwner}/${c.repositoryName}`;
  let repo;
  try {
    repo = await getJson(base, GH_HEADERS);
  } catch (e) {
    if (e.status === 404) {
      return {
        sourceStatus: 'not-found',
        sourceUrl: `https://github.com/${c.repositoryOwner}/${c.repositoryName}`,
        repositoryOwner: c.repositoryOwner,
        repositoryName: c.repositoryName,
        stableVersion: null,
        prereleaseVersion: null,
        publishedAt: null,
        prereleasePublishedAt: null,
        releaseNotes: null,
        supportedPlatforms: [],
        statusNote: 'GitHub API 对该仓库返回 404：仓库已删除、改为私有或地址变更。本站不提供任何替代下载地址。',
      };
    }
    throw e;
  }
  const releases = await getJson(`${base}/releases?per_page=30`, GH_HEADERS);
  const list = releases.filter((r) => !r.draft);
  const stable = list.find((r) => !r.prerelease) || null;
  const pre = list.find((r) => r.prerelease && (!stable || new Date(r.published_at) > new Date(stable.published_at))) || null;
  return {
    sourceStatus: repo.archived ? 'archived' : 'ok',
    sourceUrl: repo.html_url,
    repositoryOwner: repo.owner?.login ?? c.repositoryOwner,
    ownerType: repo.owner?.type ?? null,
    repositoryName: repo.name ?? c.repositoryName,
    // 默认分支与发布内容无关的仓库（如 MetaCubeX/mihomo 的 main 分支），描述与许可证以注册表人工核对值为准
    repositoryDescription: c.ignoreRepoMeta ? null : repo.description ?? null,
    license: c.licenseOverride?.value ?? (repo.license?.spdx_id && repo.license.spdx_id !== 'NOASSERTION' ? repo.license.spdx_id : null),
    licenseBasis: c.licenseOverride?.basis ?? (repo.license?.spdx_id ? 'GitHub 仓库元数据（默认分支）' : null),
    archived: !!repo.archived,
    pushedAt: repo.pushed_at ?? null,
    releasesUrl: `${repo.html_url}/releases`,
    stableVersion: stable?.tag_name ?? null,
    stableName: stable?.name || null,
    publishedAt: stable?.published_at ?? null,
    stableUrl: stable?.html_url ?? null,
    prereleaseVersion: pre?.tag_name ?? null,
    prereleasePublishedAt: pre?.published_at ?? null,
    prereleaseUrl: pre?.html_url ?? null,
    releaseNotes: excerpt(stable?.body),
    supportedPlatforms: platformsFromAssets((stable?.assets || []).map((a) => a.name)),
    platformsBasis: stable ? `依据 ${stable.tag_name} 正式版发布附件的文件名判断` : null,
    recentReleases: list.slice(0, 8).map((r) => ({ tag: r.tag_name, prerelease: r.prerelease, publishedAt: r.published_at, url: r.html_url })),
    statusNote: repo.archived ? 'GitHub 显示该仓库已归档（只读），不再接受更新。' : null,
  };
}

function devices(list = []) {
  const s = new Set();
  for (const d of list) {
    if (/^iPhone/i.test(d)) s.add('iPhone');
    else if (/^iPad/i.test(d)) s.add('iPad');
    else if (/^iPod/i.test(d)) s.add('iPod touch');
    else if (/AppleTV/i.test(d)) s.add('Apple TV');
    else if (/Vision/i.test(d)) s.add('Apple Vision');
    else if (/Mac/i.test(d)) s.add('Mac');
  }
  return [...s];
}

async function checkAppStore(c) {
  const url = `https://itunes.apple.com/lookup?id=${c.appStoreId}&country=${c.country || 'us'}`;
  const data = await getJson(url, { 'User-Agent': 'netwiki-client-source-check' });
  const r = data.results?.[0];
  if (!r) {
    return {
      sourceStatus: 'not-found',
      sourceUrl: `https://apps.apple.com/${c.country || 'us'}/app/id${c.appStoreId}`,
      stableVersion: null,
      prereleaseVersion: null,
      publishedAt: null,
      releaseNotes: null,
      supportedPlatforms: [],
      statusNote: `iTunes Lookup 在 ${c.country || 'us'} 地区商店没有返回该应用：可能已下架或该地区不可用。`,
    };
  }
  return {
    sourceStatus: 'ok',
    sourceUrl: String(r.trackViewUrl || '').split('?')[0],
    storeCountry: c.country || 'us',
    trackName: r.trackName,
    developer: r.artistName ?? null,
    seller: r.sellerName ?? null,
    stableVersion: r.version ?? null,
    publishedAt: r.currentVersionReleaseDate ?? null,
    firstReleaseDate: r.releaseDate ?? null,
    prereleaseVersion: null,
    price: r.price ?? null,
    currency: r.currency ?? null,
    formattedPrice: r.formattedPrice ?? null,
    minimumOsVersion: r.minimumOsVersion ?? null,
    primaryGenre: r.primaryGenreName ?? null,
    releaseNotes: excerpt(r.releaseNotes),
    supportedPlatforms: devices(r.supportedDevices),
    platformsBasis: 'iTunes Lookup 的 supportedDevices 字段',
    statusNote: null,
  };
}

const results = [];
const changedUrls = new Set();
for (const c of registry) {
  if (ONLY && !ONLY.has(c.clientId)) {
    if (prevById[c.clientId]) results.push(prevById[c.clientId]);
    continue;
  }
  const old = prevById[c.clientId];
  let rec;
  try {
    const data = c.source === 'github' ? await checkGithub(c) : await checkAppStore(c);
    rec = { clientId: c.clientId, name: c.name, kind: c.kind, family: c.family, source: c.source, page: c.page, ...data, checkedAt: now, lastSuccessAt: now, lastError: null };
    if (c.historical) rec.historical = true;
  } catch (e) {
    console.warn(`! ${c.clientId}: ${e.message}`);
    rec = old
      ? { ...old, sourceStatus: 'error-kept-last', checkedAt: now, lastError: e.message }
      : { clientId: c.clientId, name: c.name, kind: c.kind, family: c.family, source: c.source, page: c.page, sourceStatus: 'error-no-data', stableVersion: null, prereleaseVersion: null, publishedAt: null, supportedPlatforms: [], checkedAt: now, lastSuccessAt: null, lastError: e.message };
  }
  const changes = [];
  if (old && rec.sourceStatus !== 'error-kept-last') {
    if (old.stableVersion !== rec.stableVersion) changes.push({ channel: 'stable', from: old.stableVersion ?? null, to: rec.stableVersion ?? null, publishedAt: rec.publishedAt ?? null, url: rec.stableUrl ?? rec.sourceUrl });
    if (old.prereleaseVersion !== rec.prereleaseVersion && rec.prereleaseVersion) changes.push({ channel: 'prerelease', from: old.prereleaseVersion ?? null, to: rec.prereleaseVersion, publishedAt: rec.prereleasePublishedAt ?? null, url: rec.prereleaseUrl ?? rec.sourceUrl });
    if (old.sourceStatus !== rec.sourceStatus) changes.push({ channel: 'status', from: old.sourceStatus, to: rec.sourceStatus });
  }
  const hasBaseline = history.events.some((e) => e.clientId === c.clientId && e.channel === 'baseline');
  if (!hasBaseline && rec.stableVersion && (rec.sourceStatus === 'ok' || rec.sourceStatus === 'archived')) {
    history.events.push({
      clientId: c.clientId, name: c.name, channel: 'baseline', to: rec.stableVersion, prerelease: rec.prereleaseVersion ?? null, publishedAt: rec.publishedAt ?? null, detectedAt: now, url: rec.stableUrl ?? rec.sourceUrl,
      note: rec.sourceStatus === 'archived' ? '首次登记的基线记录；仓库已归档，这是最后一个正式版' : '首次登记的基线记录，不代表在此时发布',
    });
  }
  for (const ch of changes) {
    history.events.push({ clientId: c.clientId, name: c.name, ...ch, detectedAt: now });
    changedUrls.add(c.page);
    if (c.releasesPage) changedUrls.add(c.releasesPage);
    changedUrls.add('/releases/');
    changedUrls.add('/releases/archive/');
  }
  results.push(rec);
  console.log(`${rec.sourceStatus.padEnd(16)} ${c.clientId.padEnd(18)} stable=${rec.stableVersion ?? '-'} (${(rec.publishedAt || '').slice(0, 10)}) pre=${rec.prereleaseVersion ?? '-'} platforms=${(rec.supportedPlatforms || []).join('/')}`);
}

const out = {
  note: '由 scripts/check-client-sources.mjs 自动生成。数据来自 GitHub Releases API 与 Apple iTunes Lookup API；读取失败的条目保留上一次成功记录（sourceStatus=error-kept-last）。请勿手工改动版本字段。',
  generatedAt: now,
  clients: results,
};

if (DRY) {
  console.log('\n[dry-run] 未写入文件。版本变化页面：', [...changedUrls]);
} else {
  writeFileSync(OUT, JSON.stringify(out, null, 2) + '\n');
  writeFileSync(HIST, JSON.stringify(history, null, 2) + '\n');
  mkdirSync(dirname(CHANGED), { recursive: true });
  const prevChanged = readJson(CHANGED, { urls: [] });
  const merged = [...new Set([...(prevChanged.urls || []), ...changedUrls])];
  writeFileSync(CHANGED, JSON.stringify({ updatedAt: now, urls: merged }, null, 2) + '\n');
  console.log(`\n写入 ${OUT}；新增历史事件 ${changedUrls.size ? '有' : '无'}；待通知页面 ${merged.length} 个。`);
}
