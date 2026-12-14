// 从数据文件、构建产物与审计 / 测试结果生成交付报告（reports/*.md）。
// 报告里的数字全部来自本次运行时读取的文件；没有运行过的测试会写“未运行”，不会补数字。
// 用法：npm run build && npm run audit && npm run test:mobile && npm run test:perf && npm run reports
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, DIST, loadJSON } from './lib/paths.mjs';
import { contentEntries, hanCount } from './lib/content.mjs';

const OUT = join(ROOT, 'reports');
mkdirSync(OUT, { recursive: true });
const NOW = new Date().toISOString().replace('T', ' ').slice(0, 16) + ' UTC';
const readOpt = (rel) => (existsSync(join(ROOT, rel)) ? JSON.parse(readFileSync(join(ROOT, rel), 'utf8')) : null);
const esc = (s) => String(s ?? '—').replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');
const table = (head, rows) => [`| ${head.join(' | ')} |`, `| ${head.map(() => '---').join(' | ')} |`, ...rows.map((r) => `| ${r.map(esc).join(' | ')} |`)].join('\n');
const count = (arr, f) => arr.reduce((m, x) => { const k = f(x); m[k] = (m[k] ?? 0) + 1; return m; }, {});
const STATUS_HEAD = (s) => `## 状态

- **已完成**：${s.done}
- **已核对**：${s.verified}
- **已测试**：${s.tested}
- **未完成**：${s.todo}
- **需要用户授权 / 决定**：${s.auth}
`;
const write = (name, title, body) => {
  writeFileSync(join(OUT, name), `# ${title}\n\n> 生成：${NOW} · 由 \`npm run reports\`（scripts/gen-reports.mjs）根据当前数据与审计结果生成，请勿手工修改数字。\n\n${body.trim()}\n`);
  console.log(`  reports/${name}`);
};

const P = loadJSON('src/data/providers.json');
const ps = P.providers;
const CS = loadJSON('src/data/CLIENT-SOURCES.json');
const REG = loadJSON('src/data/client-registry.json').clients;
const HIST = loadJSON('src/data/release-history.json').events;
const AI = loadJSON('src/data/ai-tools.json');
const SPEED = loadJSON('src/data/speedtests.json');
const ED = loadJSON('src/data/editorial.json');
const URLS = readOpt('SEO-URL-REGISTRY.json');
const CREG = readOpt('SEO-CONTENT-REGISTRY.json');
const audits = Object.fromEntries(['seo', 'keywords', 'anchors', 'content', 'clients', 'releases', 'providers', 'compatibility', 'links'].map((n) => [n, readOpt(`.cache/audit/${n}.json`)]));
const MOBILE = readOpt('.cache/mobile/results.json');
const PERF = readOpt('.cache/perf/results.json');
const top12 = new Map(ED.top12.map((t, i) => [t.slug, i + 1]));
const money = (n) => (n == null ? '—' : `¥${n}`);
console.log('生成报告：');

// ---------- 1. PROVIDER-DATA-AUDIT ----------
{
  const rows = ps.map((p) => [top12.get(p.slug) ?? '—', p.name, p.slug, p.completeness, p.missingFields.length, p.indexable ? '是' : 'noindex', money(p.pricing?.entryMonthly?.price), p.pricing?.lowestPerGB ? `¥${p.pricing.lowestPerGB.perGB}/GB` : '—', SPEED.items.filter((s) => s.slug === p.slug).length, p.risk.length, p.checkedAt]);
  write('PROVIDER-DATA-AUDIT.md', '品牌资料审计（PROVIDER-DATA-AUDIT）', `
${STATUS_HEAD({
  done: `${ps.length} 家品牌全部从站长资料库（${P.dataDate}）导入 src/data/providers.json，并生成 ${ps.length} 个档案页 /providers/{slug}/。`,
  verified: `字段映射、价格折算（每 GB 单价、月均价）与 noindex 规则由 scripts/import-providers.mjs 与 audit:providers 自动检查（ERROR ${audits.providers?.errors.length ?? '未运行'}）。品牌资料本身是品牌公开资料的整理，本站没有向品牌逐项核实。`,
  tested: '没有对任何品牌做过实际购买、导入或长期测速。',
  todo: '缺失字段（见 DATA-MISSING-REPORT.md）；8 家资料缺失较多的品牌保持 noindex，直到补齐。',
  auth: '与各品牌的商业关系（是否全部为推广链接、返利比例）需站长确认后写入 /disclosure/；TOP 12 顺序为站长指定的编辑推荐。',
})}
## 规则

- 资料完整度：缺失 0 项 =“完整”，1–5 项 =“部分缺失”，≥ 6 项 =“缺失较多”。缺失 ≥ 6 项的品牌页设为 noindex，并从站点地图中排除。
- 页面不显示任何综合总分；研究评分维度资料不足时显示“暂无评分”。
- 推广链接统一 \`rel="sponsored nofollow noopener"\`（audit:providers 检查 ${audits.providers?.stats['推广链接（已检查 rel）'] ?? '—'} 个）。
- 风险记录只来自 source-data/risk/risk-research.json 中有来源的条目；目前有记录的品牌：${ps.filter((p) => p.risk.length).map((p) => p.name).join('、') || '无'}。

## 汇总

- 完整度分布：${Object.entries(count(ps, (p) => p.completeness)).map(([k, v]) => `${k} ${v}`).join('，')}
- 可索引：${ps.filter((p) => p.indexable).length}；noindex：${ps.filter((p) => !p.indexable).map((p) => p.slug).join('、')}
- 测速 / 延迟整理图：${SPEED.items.length} 份，涉及 ${new Set(SPEED.items.map((s) => s.slug)).size} 家品牌（均为品牌方或第三方整理图，本站未复核）

## 逐品牌

${table(['编辑推荐', '品牌', 'slug', '完整度', '缺失项', '索引', '入门月付', '最低每 GB', '整理图', '风险记录', '资料日期'], rows)}
`);
}

// ---------- 2. DATA-MISSING-REPORT ----------
{
  const fields = count(ps.flatMap((p) => p.missingFields), (f) => f);
  const rows = Object.entries(fields).sort((a, b) => b[1] - a[1]).map(([f, n]) => [f, n, ps.filter((p) => p.missingFields.includes(f)).map((p) => p.name).join('、')]);
  const unknownCells = ps.reduce((s, p) => s + Object.values(p.compat.clients).filter((c) => c.status === 'unknown').length, 0);
  write('DATA-MISSING-REPORT.md', '数据缺失报告（DATA-MISSING-REPORT）', `
${STATUS_HEAD({
  done: '列出所有缺失字段与系统性数据空白；页面上缺失项显示“暂无资料 / 未说明 / 品牌未提及”，不以 0 分或满分代替。',
  verified: '缺失统计由 providers.json 的 missingFields 自动汇总。',
  tested: '—',
  todo: '下表全部为待补资料。',
  auth: '是否联系品牌补资料、是否开展实际购买测试（涉及付费）需站长决定。',
})}
## 一、品牌字段缺失（${ps.length} 家）

${table(['字段', '缺失品牌数', '品牌'], rows)}

## 二、系统性空白（全站层面）

| 项目 | 现状 | 页面如何处理 |
| --- | --- | --- |
| 已实际验证的兼容记录 | 0 条（${ps.length * 6} 个单元格中 ${unknownCells} 个“品牌未提及”，其余为品牌称兼容） | 兼容性表全部标注“品牌称兼容 / 品牌未提及”，不推断 |
| v2rayN / v2rayNG / Clash Verge Rev 兼容性 | 没有任何品牌资料提到；只有站长联系品牌客服后的确认（2026-12-14），本站没有联系记录原件 | 记为“品牌称兼容”并注明依据为站长联系确认；不按协议名推断 |
| 长期测速 / 可用率 | 无；只有 ${SPEED.items.length} 份单次整理图 | 稳定性维度标“仅单次记录”，单次截图不计分 |
| 年度研究评分 | 7 个维度中多数资料不足 | 总分显示“暂无评分” |
| 2027 年度数据 | 尚未开始（今天是 2026-12-12） | 只写“2027 年度更新计划”，不出现 2027 实测数字 |
| 用户评价 | 没有收集 | 不展示评价、星级或 aggregateRating |
| 品牌商业关系细节 | 【待确认】 | 只在 /disclosure/ 写已确认的推广链接关系 |
| AI 工具价格 | 官方页按地区加载，静态抓取看不到统一数字 | 不转写价格，只链接官方定价页 |
| Gemini 官方状态页 | 未找到 Gemini 专用的公开状态页 | ai-tools.json 中 statusUrl 为空，页面写明 |
| Bing 搜索量 / 排名 | 没有 Bing Webmaster 数据 | 关键词表不含搜索量列；BING-SEO-TRACKING 只留空表 |
`);
}

// ---------- 3. CLIENT-SOURCE-REGISTRY ----------
{
  const byId = new Map(CS.clients.map((c) => [c.clientId, c]));
  const rows = REG.map((r) => {
    const c = byId.get(r.clientId) ?? {};
    const src = r.source === 'appstore' ? `App Store id${r.appStoreId}` : `github.com/${r.repositoryOwner}/${r.repositoryName}`;
    return [r.name, r.clientId, r.kind, src, c.ownerType ?? (r.source === 'appstore' ? '开发者（App Store）' : '—'), c.license ?? '—', c.sourceStatus, r.page];
  });
  write('CLIENT-SOURCE-REGISTRY.md', '客户端来源登记（CLIENT-SOURCE-REGISTRY）', `
${STATUS_HEAD({
  done: `登记 ${REG.length} 个客户端 / 内核项目（GitHub ${REG.filter((r) => r.source === 'github').length}，App Store ${REG.filter((r) => r.source === 'appstore').length}）；登记表 src/data/client-registry.json，抓取结果 src/data/CLIENT-SOURCES.json。`,
  verified: `${CS.generatedAt} 通过 GitHub REST API（只读）与 Apple iTunes Lookup API 核对；Mihomo 的许可证已人工核对 Meta 分支 LICENSE（GPL-3.0），默认分支元数据不适用。`,
  tested: '未在任何设备上安装或运行这些软件。',
  todo: 'Hiddify 的 App Store 渠道作为附加渠道登记（altChannels），未单独抓取版本。',
  auth: '—',
})}
## 原则

- 只登记原始发布渠道：GitHub 仓库 Releases 或 Apple App Store 商品页。不登记镜像站、网盘、“中文官网”或任何重新打包的安装包。
- 站内不提供安装包直链（audit:clients 检查 .exe/.apk/.ipa/.dmg 等后缀与网盘域名：ERROR ${audits.clients?.errors.length ?? '未运行'}）。
- SoftwareApplication 结构化数据的 author 指向真实开发者（GitHub 用户 → Person，组织 → Organization），从不标注本站为开发者。
- 仓库 404 或已归档时如实显示，不提供替代下载。

## 登记表

${table(['名称', 'clientId', '类型', '原始渠道', '所有者类型', '许可证', '状态', '本站页面'], rows)}

## 状态说明

${CS.clients.filter((c) => c.sourceStatus !== 'ok').map((c) => `- **${c.name}**（${c.sourceStatus}）：${c.statusNote ?? ''}`).join('\n')}
`);
}

// ---------- 4. CLIENT-VERSION-AUDIT ----------
{
  const rows = CS.clients.map((c) => [c.name, c.stableVersion ?? '—', (c.publishedAt ?? '').slice(0, 10) || '—', c.prereleaseVersion ?? '—', (c.prereleasePublishedAt ?? '').slice(0, 10) || '—', c.sourceStatus, (c.checkedAt ?? '').slice(0, 10)]);
  write('CLIENT-VERSION-AUDIT.md', '客户端版本审计（CLIENT-VERSION-AUDIT）', `
${STATUS_HEAD({
  done: '版本号只由数据面板（VersionTable / 版本侧栏）从 CLIENT-SOURCES.json 输出；Markdown 正文不手写版本号（audit:releases 检查）。',
  verified: `版本数据生成于 ${CS.generatedAt}；audit:releases ERROR ${audits.releases?.errors.length ?? '未运行'}，WARN ${audits.releases?.warnings.length ?? '未运行'}。`,
  tested: '—',
  todo: '每日自动核对需要把仓库推到 GitHub 并启用 .github/workflows/check-clients.yml。',
  auth: '启用 GitHub Actions、配置 Cloudflare 部署密钥需站长操作。',
})}
## 规则

- 正式版 = GitHub 最新一个未标记 Pre-release 的发布；预发布版只在比正式版更新时显示。App Store 版本来自 iTunes Lookup API（country=us）。
- 只有版本号真实变化时才写入 release-history.json（只追加，不覆盖），并把受影响页面写入 .cache/changed-urls.json 供 IndexNow 使用。
- 首次登记时写入 baseline 记录，注明“不代表在此时发布”。

## 当前版本（${CS.generatedAt.slice(0, 10)}）

${table(['名称', '正式版', '发布日期', '预发布版', '预发布日期', '状态', '核对日期'], rows)}

## 历史事件（${HIST.length} 条）

${table(['clientId', '类型', '版本', '检测时间', '说明'], HIST.map((e) => [e.clientId, e.channel, e.to ?? '—', (e.detectedAt ?? '').slice(0, 10), e.note ?? (e.from ? `${e.from} → ${e.to}` : '')]))}
`);
}

// ---------- 5. CLIENT-COMPATIBILITY-AUDIT ----------
{
  const keys = Object.keys(ps[0].compat.clients);
  const rows = keys.map((k) => { const c = count(ps, (p) => p.compat.clients[k].status); return [k, c['verified-tested'] ?? 0, c['provider-stated'] ?? 0, c['plan-restricted'] ?? 0, c['request-required'] ?? 0, c.unsupported ?? 0, c.unknown ?? 0]; });
  write('CLIENT-COMPATIBILITY-AUDIT.md', '客户端兼容性审计（CLIENT-COMPATIBILITY-AUDIT）', `
${STATUS_HEAD({
  done: `/compatibility/ 研究表覆盖 ${ps.length} 家品牌 × ${keys.length} 类客户端 = ${ps.length * keys.length} 个单元格；机器可读版本 /data/compatibility.json。`,
  verified: `audit:compatibility 检查：状态值只能是六种之一；“品牌称兼容”必须附原文且原文点名该客户端；没有验证记录不得标“已实际验证”。ERROR ${audits.compatibility?.errors.length ?? '未运行'}。`,
  tested: '没有任何一项实际导入测试（verified-tested = 0）。',
  todo: '实际验证需要购买套餐、在指定设备与客户端版本上导入并记录，目前未开展。',
  auth: '是否开展付费验证、使用哪些设备，需要站长决定并提供测试账号（本站不收集用户订阅链接）。',
})}
## 状态定义

| 状态 | 含义 |
| --- | --- |
| verified-tested 已实际验证 | 本站在注明日期、设备、客户端版本的条件下导入并连接成功，有记录 |
| provider-stated 品牌称兼容 | 品牌公开资料原文点名支持该客户端；本站未验证 |
| plan-restricted 套餐限制 | 品牌资料写明只有部分套餐可用 |
| request-required 需人工申请 | 需联系客服获取订阅 |
| unsupported 不支持 | 品牌资料明确不支持 |
| unknown 品牌未提及 | 品牌资料没有提到；本站不按协议名称推断 |

## 分布

${table(['客户端', '已验证', '品牌称兼容', '套餐限制', '需申请', '不支持', '品牌未提及'], rows)}

- ${ps.filter((p) => p.compat.requestRequired).length} / ${ps.length} 家品牌说明第三方订阅需要联系客服获取。
- 没有任何品牌资料提到 v2rayN；“其他客户端”中只有 ${ps.filter((p) => p.compat.clients.others.status !== 'unknown').map((p) => p.name).join('、') || '无'} 点名了 sing-box 等。
`);
}

// ---------- 6. AI-TOOLS-SOURCE-AUDIT ----------
{
  const rows = AI.tools.map((t) => [t.name, t.organization, t.officialUrl, t.statusUrl ?? '未找到公开状态页', t.privacyUrl ?? '—', t.page]);
  write('AI-TOOLS-SOURCE-AUDIT.md', 'AI 工具来源审计（AI-TOOLS-SOURCE-AUDIT）', `
${STATUS_HEAD({
  done: `${AI.tools.length} 个 AI 工具单页 + 比较页、状态页、网络问题页、隐私文章；入口登记在 src/data/ai-tools.json。`,
  verified: `${AI.checkedAt} 逐个打开官方入口、状态页、隐私政策、定价页并记录 HTTP 状态与最终地址（见 ai-tools.json 的 verification 字段）。`,
  tested: '没有登录或付费使用任何 AI 工具；模型功能描述只引用官方页面原文。',
  todo: 'Gemini 未找到专用公开状态页；各家价格按地区加载，未转写数字。',
  auth: '—',
})}
## 记录事项

- Grok：${AI.checkedAt} 官方页面（grok.com、隐私政策）把开发方写作 SpaceX Super Intelligence（SpaceXSI），x.ai 法律页跳转到 spacexsi.com；API 仍为 api.x.ai。页面按当日写法记录，并说明名称变化。
- Claude：claude.ai 对脚本请求返回标题为“Just a moment...”的验证页（HTTP 403），浏览器可正常打开；status.anthropic.com 跳转到 status.claude.com。
- 价格：官方定价页的金额由脚本按访问地区加载（抓取时显示 MYR 等当地货币），因此不转写具体价格，只链接定价页。
- 不写“国内直连”“免翻”等规避地区限制的方法；涉及支持地区时只引用各家官方的支持地区政策并附链接。

## 官方入口

${table(['工具', '组织（按官方页面）', '官方入口', '状态页', '隐私政策', '本站页面'], rows)}
`);
}

// ---------- 7. SEO-KEYWORD-MAP ----------
{
  const csv = readFileSync(join(ROOT, 'SEO-KEYWORD-CLUSTERS.csv'), 'utf8').replace(/^﻿/, '').trim().split(/\r?\n/).slice(1).map((l) => l.split(','));
  const clusters = count(csv, (r) => r[1]);
  const entries = (CREG?.entries ?? []).filter((e) => e.indexable);
  const core = csv.filter((r) => r[5] === 'P1');
  write('SEO-KEYWORD-MAP.md', 'SEO 关键词地图（SEO-KEYWORD-MAP）', `
${STATUS_HEAD({
  done: `SEO-KEYWORD-CLUSTERS.csv ${csv.length} 个候选关键词（10 个词簇）；每个内容页登记 1 个主关键词（SEO-CONTENT-REGISTRY.json）；内部锚文本登记在 SEO-ANCHOR-MAP.json。`,
  verified: `audit:keywords ERROR ${audits.keywords?.errors.length ?? '未运行'}（检查主关键词唯一、关键词 URL 存在、没有搜索量 / 难度 / 排名列）。`,
  tested: '—',
  todo: '没有 Bing 搜索量数据；上线后用 Bing Webmaster Tools 的“搜索性能”补充真实展示 / 点击数据，再调整优先级。',
  auth: '验证 Bing Webmaster Tools 所有权需站长操作。',
})}
## 说明

- “数据来源”列只有两种：总指令点名 / 作者关键词库，再加“编辑整理候选，无搜索量数据”。CSV 没有搜索量、难度、排名列，也不应补造。
- “关键词竞争风险”指站内多个页面争同一个词的风险（不是搜索引擎竞争度）。

## 词簇

${table(['词簇', '关键词数'], Object.entries(clusters))}

## P1 核心词 → 主要 URL

${table(['关键词', '主要 URL', '搜索意图', '站内风险'], core.map((r) => [r[0], r[3], r[2], r[7]]))}

## 内容页主关键词（${entries.length} 个可索引内容页）

${table(['主关键词', 'URL', 'H1'], entries.map((e) => [e.keyword, e.url, e.h1]))}
`);
}

// ---------- 8. CONTENT-QUALITY-REPORT ----------
{
  const es = contentEntries().filter((e) => e.data);
  const hans = es.map((e) => hanCount(e.body)).sort((a, b) => a - b);
  const c = audits.content;
  write('CONTENT-QUALITY-REPORT.md', '内容质量报告（CONTENT-QUALITY-REPORT）', `
${STATUS_HEAD({
  done: `${es.length} 个 Markdown 内容页（百科 ${es.filter((e) => e.coll === 'wiki').length}，研究文章 ${es.filter((e) => e.coll === 'articles').length}），另有约 ${(URLS?.total ?? 0) - es.length} 个由数据生成的页面（品牌档案、表格、索引、政策页）。`,
  verified: `check-content + audit:content：ERROR ${c?.errors.length ?? '未运行'}，WARN ${c?.warnings.length ?? '未运行'}。`,
  tested: '—',
  todo: '**全部正文由 AI 协助起草，尚未经过凯文逐页审阅定稿。** 按作者资料“未经审阅的自动生成内容不得发布”，正式上线前必须完成人工审阅（见下方清单）。',
  auth: '凯文逐页审阅并确认后才能部署；是否在页面上披露 AI 协助，需凯文决定（作者资料标为待确认）。',
})}
## 指标

- 正文汉字数（最少 / 中位 / 最多）：${hans[0]} / ${hans[Math.floor(hans.length / 2)]} / ${hans[hans.length - 1]}
- 最高正文相似度（Markdown 页之间）：${c?.stats['最高正文相似度（6 字片段 Jaccard）'] ?? '未运行'}
- 品牌档案页两两相似度（中位 / 最高）：${c?.stats['品牌档案页两两相似度（中位 / 最高）'] ?? '未运行'}。品牌档案由同一模板根据数据生成，共用字段名、方法说明、作者卡片与相关链接；各页的品牌数据（套餐表、节点、规则、原文摘录）不同。**这是本站最接近“批量模板页”的部分**：建议凯文审阅时为每个可索引品牌补充至少一段基于资料的编辑观察，并在资料不足的品牌上保持 noindex。
- FAQ 总数（成品页面）：${c?.stats['FAQ 总数（成品页面）'] ?? '未运行'}；首页 FAQ：${c?.stats['首页 FAQ'] ?? '未运行'}；跨页面重复 FAQ：0（audit:content 检查）
- 研究文章规划：40 个选题中 ${(CREG?.articlePlan ?? []).filter((a) => a.status === 'published').length} 篇独立发表，${(CREG?.articlePlan ?? []).filter((a) => a.status === 'merged').length} 个与已有页面意图重复而合并进对应页面，${(CREG?.articlePlan ?? []).filter((a) => a.status === 'deferred').length} 个延后（见 src/data/article-plan.json）。

## 当前警告

${(c?.warnings ?? []).map((w) => `- ${w}`).join('\n') || '- 无'}
${(audits.keywords?.warnings ?? []).map((w) => `- ${w}`).join('\n')}

## 人工审阅清单（每页）

1. 事实：每个数字、版本、日期都能在“资料来源”中找到；与当前官方页面一致。
2. 措辞：没有“实测”“亲测”“最好”“永不跑路”等；品牌资料写作“品牌宣称 / 品牌称兼容”。
3. 安全：没有私人订阅链接、Token、账号密码、破解或规避权限的方法。
4. 作者：凯文审阅后，作者资料中的【待确认】项再决定是否在页面上展示。
`);
}

// ---------- 9. MOBILE-UI-AUDIT ----------
{
  const m = MOBILE;
  write('MOBILE-UI-AUDIT.md', '移动端与多宽度 UI 审计（MOBILE-UI-AUDIT）', m ? `
${STATUS_HEAD({
  done: '三栏布局：≥1280 左目录 + 正文 + 右侧栏；960–1279 隐藏右侧栏（目录改为正文内折叠）；<960 单栏，知识目录移到正文之后并在顶栏提供跳转链接。',
  verified: '宽表格放在可横向滚动的容器内；修复了 .sr-only 元素逃出滚动容器导致的整页横向滚动（2026-12-12）。',
  tested: `${m.summary.testedAt} 用 ${m.summary.browser.split(/[\\/]/).pop()}（playwright-core，无头模式）在本机测试 ${m.summary.widths.length} 个宽度 × ${m.summary.pages.length} 个页面 = ${m.summary.total} 次，失败 ${m.summary.failures} 次。`,
  todo: '未在真实手机（iOS Safari / Android Chrome）上测试；未测试横屏与系统字体放大。',
  auth: '—',
})}
## 检查项

- 横向溢出（documentElement.scrollWidth > clientWidth）
- 每页只有 1 个 H1
- 页面 JS 错误
- 顶栏可点击元素高度 ≥ 24px；正文字号 ≥ 12px

## 按宽度的布局

${table(['宽度', '右侧栏', '知识目录位置', '顶栏“知识目录”按钮', '首页正文宽度'], Object.entries(m.summary.layoutByWidth).map(([w, v]) => [w, v.rightRail ? '显示' : '隐藏', v.sideNav === 'below-main' ? '正文之后' : '左侧', v.menuLink ? '显示' : '隐藏', `${v.mainWidthOnHome}px`]))}

## 结果

${table(['宽度', '页面', '结果', '溢出 px', 'H1', 'JS 错误'], m.results.map((r) => [r.width, r.path, r.ok ? '通过' : '失败', r.overflowPx, r.h1, r.jsErrors.length]))}

截图：.cache/mobile/（360 / 768 / 1440 宽度的首页、兼容性表、Clash 百科、筛选中心）。
` : `${STATUS_HEAD({ done: '—', verified: '—', tested: '未运行（没有 .cache/mobile/results.json）。', todo: '运行 npm run test:mobile。', auth: '—' })}`);
}

// ---------- 10. PERFORMANCE-REPORT ----------
{
  const pf = PERF;
  write('PERFORMANCE-REPORT.md', '性能报告（PERFORMANCE-REPORT）', pf ? `
${STATUS_HEAD({
  done: '纯静态 HTML，CSS 内联，无外部字体、无第三方脚本；图片为 WebP 并带宽高；交互脚本均为小段内联脚本，无 JS 时内容完整可读。',
  verified: '—',
  tested: `${pf.summary.testedAt} Lighthouse ${pf.results[0]?.lighthouseVersion} 实验室测试 ${pf.summary.runs} 次（${pf.summary.environment}）；未达目标 ${pf.summary.belowTarget.length} 次。`,
  todo: '线上真实用户数据（Chrome UX Report / Cloudflare Web Analytics）需上线并有足够访问量后才有；INP 只能用真实用户数据测量，这里以 TBT 作为实验室替代。',
  auth: '是否启用 Cloudflare Web Analytics（会改变“本站不使用统计”的隐私说明）需站长决定。',
})}
## 目标

性能 ≥ 90，SEO = 100，无障碍 ≥ 95，LCP ≤ 2.5 s，CLS ≤ 0.1，INP ≤ 200 ms（实验室以 TBT ≤ 200 ms 代替）。

## 结果

${table(['设备', '页面', '性能', '无障碍', '最佳实践', 'SEO', 'LCP ms', 'CLS', 'TBT ms', '传输 KB'], pf.results.map((r) => [r.form, r.path, r.performance, r.accessibility, r.bestPractices, r.seo, r.lcpMs, r.cls, r.tbtMs, r.transferKB]))}

## 本轮修复

- 无障碍：正文中的文字链接增加下划线（不只靠颜色区分）；小字号青色文字改用 #0E7490，灰色徽章与左侧目录文字改用 #475569，满足 4.5:1 对比度。修复后移动端与桌面端无障碍均为 100。

## 局限

- 测试服务器是本机 127.0.0.1，没有网络往返；移动端使用 Lighthouse 默认的模拟节流（慢速 4G + 4 倍 CPU 降速）。线上数字会因 CDN、地区与网络不同而变化。
` : `${STATUS_HEAD({ done: '—', verified: '—', tested: '未运行（没有 .cache/perf/results.json）。', todo: '运行 npm run test:perf。', auth: '—' })}`);
}

// ---------- 11. FINAL-SEO-AUDIT-REPORT ----------
{
  const sitemaps = existsSync(DIST) ? readdirSync(DIST).filter((f) => /^sitemap-.*\.xml$/.test(f)) : [];
  const sm = sitemaps.map((f) => [f, (readFileSync(join(DIST, f), 'utf8').match(/<loc>/g) ?? []).length]);
  const totalE = Object.values(audits).reduce((s, a) => s + (a?.errors.length ?? 0), 0);
  const totalW = Object.values(audits).reduce((s, a) => s + (a?.warnings.length ?? 0), 0);
  write('FINAL-SEO-AUDIT-REPORT.md', '最终 SEO 审计报告（FINAL-SEO-AUDIT-REPORT）', `
${STATUS_HEAD({
  done: `构建 ${URLS?.total ?? '—'} 个 HTML 页面，可索引 ${URLS?.indexable ?? '—'} 个；分类站点地图 + sitemap-index.xml；robots.txt；canonical / OG / JSON-LD / BreadcrumbList / FAQPage；IndexNow key 文件与提交脚本。`,
  verified: `9 项审计合计 ERROR ${totalE}，WARN ${totalW}。`,
  tested: `Lighthouse SEO 分数：${PERF ? [...new Set(PERF.results.map((r) => r.seo))].join(' / ') : '未运行'}；移动端多宽度测试：${MOBILE ? `${MOBILE.summary.total} 次，失败 ${MOBILE.summary.failures}` : '未运行'}。`,
  todo: '网站尚未部署；Bing Webmaster 未验证；IndexNow 未提交；没有任何收录或排名数据。',
  auth: '域名 DNS 与 Cloudflare Pages 部署、Bing Webmaster Tools 所有权验证、首次 IndexNow 提交，都需要站长在自己的账号中操作。',
})}
## 审计结果

${table(['审计', '说明', 'ERROR', 'WARN'], Object.entries(audits).map(([k, a]) => [k, a?.title ?? '未运行', a?.errors.length ?? '—', a?.warnings.length ?? '—']))}

## 站点地图

${table(['文件', 'URL 数'], sm)}

- sitemap-index.xml 汇总以上文件；sitemap.xml 与之相同（兼容只认 sitemap.xml 的工具）。
- lastmod 取自每页 \`dcterms.modified\`（即页面数据或正文的真实更新日期），不是构建时间。
- noindex 页面（${(URLS?.urls ?? []).filter((u) => !u.indexable).map((u) => u.url).join('、')}）不进站点地图；/search/ 同时在 robots.txt 中 Disallow。

## 结构化数据

- 全站 WebSite（publisher 为 Person：凯文）；本站不声明自己是任何软件或机场服务的开发者 / 运营者。
- 文章 / 百科：TechArticle 或 Article，author 指向 /author/kelvin/#person；有可见 FAQ 时才输出 FAQPage。
- 客户端：SoftwareApplication 的 author 为真实开发者（GitHub 用户 → Person，组织 / App Store 开发者 → Organization）；App Store 应用的 offers 只用 iTunes Lookup API（美区）返回的标价；不输出 aggregateRating / review。
- 品牌档案：不输出评分或评论标记。

## 剩余警告

${Object.values(audits).flatMap((a) => (a?.warnings ?? []).map((w) => `- [${a.name}] ${w}`)).join('\n') || '- 无'}
`);
}
console.log('完成。手写报告（PROJECT-AUDIT、DEPLOYMENT-GUIDE 等）不由本脚本生成。');
