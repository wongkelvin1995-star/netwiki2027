// 根据网站数据生成仓库首页 README.md（网站简介、TOP 12、全部品牌、兼容性、客户端版本、知识目录、文章）。
// 用法：node scripts/build-readme.mjs（或 npm run readme）。需要 Node.js 22.18+（直接读取 src/data/site.ts）。
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT, SITE_URL, loadJSON } from './lib/paths.mjs';
import { contentEntries } from './lib/content.mjs';

const { SITE, NAV } = await import(pathToFileURL(join(ROOT, 'src/data/site.ts')).href);
const providersData = loadJSON('src/data/providers.json');
const P = providersData.providers;
const editorial = loadJSON('src/data/editorial.json');
const sources = loadJSON('src/data/CLIENT-SOURCES.json');
const entries = contentEntries().filter((e) => e.data && !e.error);

const COMPAT_CLIENTS = [
  { key: 'clash', label: 'Clash', href: '/clients/clash/' },
  { key: 'clash-verge-rev', label: 'Clash Verge Rev', href: '/clients/clash-verge-rev/' },
  { key: 'v2rayn', label: 'v2rayN', href: '/clients/v2rayn/' },
  { key: 'shadowrocket', label: 'Shadowrocket', href: '/clients/shadowrocket/' },
  { key: 'v2rayng', label: 'v2rayNG', href: '/clients/v2rayng/' },
  { key: 'others', label: '其他客户端', href: '/clients/' },
];
const MAIN_CLIENTS = [
  { group: 'clash', title: 'Clash 核心知识中心', href: '/clients/clash/', text: '原版 Clash 内核、Clash Meta / Mihomo 与 Clash Verge Rev、Clash Party、FlClash 等图形客户端的关系、官方发布渠道、版本记录、节点与订阅知识。' },
  { group: 'v2rayn', title: 'v2rayN 核心知识中心', href: '/clients/v2rayn/', text: 'v2rayN 图形客户端与 Xray、sing-box 等内核的关系，正式版与预发布版的区别，下载渠道、订阅格式与故障类型。' },
  { group: 'shadowrocket', title: 'Shadowrocket 核心知识中心', href: '/clients/shadowrocket/', text: 'Shadowrocket（小火箭）的软件定位、App Store 原始商品页、版本与价格核查方法，以及 Stash、Surge、Quantumult X、Loon 的资料。' },
];
const KIND = { 'gui-client': '图形客户端', core: '内核', 'ios-app': 'iOS App' };
const SRC_STATUS = { ok: '维护中', archived: '已归档', 'not-found': '仓库不可访问' };

// ---------- 工具 ----------
const url = (href) => `${SITE_URL}${href}`;
const link = (text, href) => `[${text}](${url(href)})`;
const cell = (s) => String(s ?? '—').replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');
const cny = (n) => (n == null ? '—' : `¥${Number.isInteger(n) ? n : n.toFixed(2).replace(/\.?0+$/, '')}`);
const perGB = (n) => (n == null ? '—' : `¥${n.toFixed(3).replace(/0+$/, '').replace(/\.$/, '')}/GB`);
const table = (head, rows) => [`| ${head.join(' | ')} |`, `| ${head.map(() => '---').join(' | ')} |`, ...rows.map((r) => `| ${r.map(cell).join(' | ')} |`)].join('\n');
const day = (s) => (s ? String(s).slice(0, 10) : '—');

const entryText = (p) => {
  const em = p.pricing.entryMonthly;
  return em ? `${cny(em.price)}（${em.plan}，${em.trafficGB} GB${em.trafficUnit === '30days' ? ' / 30 天' : ' / 月'}）` : '暂无资料';
};
const minPayText = (p) => {
  const m = p.pricing.minPayment;
  return m ? `${cny(m.price)}（${m.plan} · ${m.period}）` : '暂无资料';
};
const lowText = (p) => {
  const l = p.pricing.lowestPerGB;
  return l ? `${perGB(l.perGB)}（${l.plan} · ${l.period}）` : '无法折算';
};
const statedClients = (p) =>
  COMPAT_CLIENTS.filter((c) => p.compat.clients[c.key]?.status === 'provider-stated').flatMap((c) => {
    const x = p.compat.clients[c.key];
    if (c.key !== 'others') return [c.label];
    return x.clients?.length ? x.clients : x.clientsUnnamed ? ['其他客户端（品牌未逐一列名）'] : [];
  });
const testsText = (p) => (p.speedtestIds.length ? `${p.speedtestIds.length} 份测速整理图` : p.testRecords.length ? `${p.testRecords.length} 条测速登记` : '暂无');

// 页面简介：优先取构建结果 dist 中的 meta description；没有构建时取 frontmatter 或页面源码
const wikiByUrl = new Map(entries.filter((e) => e.coll === 'wiki').map((e) => [e.url, e]));
const decode = (s) => s.replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
function pageDesc(href) {
  const html = join(ROOT, 'dist', href, 'index.html');
  if (existsSync(html)) {
    const m = readFileSync(html, 'utf8').match(/<meta name="description" content="([^"]*)"/);
    if (m) return decode(m[1]);
  }
  const w = wikiByUrl.get(href);
  if (w) return w.data.description ?? '';
  const file = href === '/' ? join(ROOT, 'src/pages/index.astro') : join(ROOT, 'src/pages', href, 'index.astro');
  if (!existsSync(file)) return '';
  const m = readFileSync(file, 'utf8').match(/const description\s*=\s*(['"])((?:(?!\1).)*)\1/);
  return m ? m[2] : '';
}
const navTable = (items) => table(['页面', '简介'], items.map((i) => [link(i.label, i.href), pageDesc(i.href) || '—']));

// ---------- 数据 ----------
const byslug = new Map(P.map((p) => [p.slug, p]));
const top12 = editorial.top12.map((t) => ({ ...t, p: byslug.get(t.slug) }));
const cells = P.flatMap((p) => COMPAT_CLIENTS.map((c) => ({ c, x: p.compat.clients[c.key] })));
const statedCount = cells.filter((x) => x.x?.status === 'provider-stated').length;
const contactDates = cells.map((x) => x.x?.contact?.date).filter(Boolean).sort();
const contactDate = contactDates.at(-1) ?? '—';
const dataDate = providersData.dataDate;
const checkedClients = day(sources.generatedAt);
const nav = Object.fromEntries(NAV.map((g) => [g.id, g]));
const articles = entries.filter((e) => e.coll === 'articles').sort((a, b) => a.url.localeCompare(b.url));
const wikiCount = entries.filter((e) => e.coll === 'wiki').length;

// ---------- 正文 ----------
const out = [];
const add = (...s) => out.push(...s);

add(
  '<!-- 本文件由 scripts/build-readme.mjs 根据网站数据生成；修改请改数据或脚本后重新生成。 -->',
  '',
  `# ${SITE.name}`,
  '',
  `**网站：** ${SITE_URL}/  `,
  `**作者 / 编辑：** ${link(SITE.author.name, SITE.author.url)}  `,
  `**资料日期：** 品牌资料 ${dataDate} · 兼容性确认 ${contactDate} · 客户端版本核对 ${checkedClients}`,
  '',
  `NetWiki 2027 是面向中文用户的网络百科，整理 **2027 年度机场推荐**，**Clash、v2rayN、Shadowrocket（小火箭）** 等第三方客户端的官方渠道、版本与订阅兼容性，以及网络技术与 AI 工具知识。网站收录 ${P.length} 家机场品牌的公开资料、${sources.clients.length} 款客户端与内核的版本记录、${wikiCount} 篇百科词条和 ${articles.length} 篇研究文章。`,
  '',
  '编写原则：资料注明来源与日期；不虚构测速、评分或兼容性；推广链接明确标注；本站不公开、不收集任何订阅链接。',
  '',
  '**主打关键词：** 2027机场推荐 · 机场推荐 · Clash · v2rayN · Shadowrocket',
  '',
  '## 目录',
  '',
  '- [网站栏目](#网站栏目)',
  '- [2027 机场推荐 TOP 12](#2027-机场推荐-top-12)',
  `- [全部品牌资料（${P.length} 家）](#全部品牌资料${P.length}-家)`,
  '- [第三方客户端兼容性](#第三方客户端兼容性)',
  '- [客户端知识中心](#客户端知识中心)',
  '- [客户端版本资讯](#客户端版本资讯)',
  '- [知识目录](#知识目录)',
  '- [研究文章](#研究文章)',
  '- [关于作者](#关于作者)',
  '- [说明与披露](#说明与披露)',
  '',
);

// 网站栏目
add('## 网站栏目', '', navTable([
  { label: '2027 机场推荐（首页）', href: '/' },
  { label: '客户端兼容性表', href: '/compatibility/' },
  { label: 'Clash 百科', href: '/clients/clash/' },
  { label: 'v2rayN 百科', href: '/clients/v2rayn/' },
  { label: 'Shadowrocket 百科', href: '/clients/shadowrocket/' },
  { label: '客户端更新资讯', href: '/releases/' },
  { label: '网络百科', href: '/network/' },
  { label: 'AI 工具百科', href: '/ai/' },
]), '');

// TOP 12
add(
  '## 2027 机场推荐 TOP 12',
  '',
  `编辑推荐顺序，由${editorial.decidedBy}（${editorial.decidedAt}）。这是推荐顺序，不是测试成绩或评分。价格来自站长资料库（${dataDate}），实付以官网结算页为准。`,
  '',
  table(
    ['排名', '品牌', '入门月付', '最低起付', '最低每 GB', '品牌称兼容的客户端', '官网（推广链接）'],
    top12.map(({ rank, p }) => [rank, link(p.name, `/providers/${p.slug}/`), entryText(p), minPayText(p), lowText(p), statedClients(p).join('、'), `[访问${p.name}官网](${p.affLink})`]),
  ),
  '',
);
for (const { rank, listedAs, p } of top12) {
  add(`### ${rank}. ${p.name}${p.nameEn ? `（${p.nameEn}）` : ''}`, '');
  if (p.positioning) add(`${p.positioning.replace(/[。.]$/, '')}。`, '');
  const bullets = [
    `- **官网：** [访问${p.name}官网（推广链接）](${p.affLink})`,
    `- **品牌档案：** ${link(`${p.name}资料`, `/providers/${p.slug}/`)}`,
    listedAs !== p.name ? `- **榜单写作：** ${listedAs}` : '',
    `- **入门月付：** ${entryText(p)}`,
    `- **最低起付：** ${minPayText(p)}`,
    `- **最低每 GB：** ${lowText(p)}（按最划算的长周期套餐折算）`,
    p.coupon?.code ? `- **优惠码（品牌资料）：** \`${p.coupon.code}\`${p.coupon.discount ? `，${p.coupon.discount}` : ''}${p.coupon.appliesTo ? `；适用：${p.coupon.appliesTo}` : ''}${p.coupon.excludes ? `；不适用：${p.coupon.excludes}` : ''}` : '',
    p.lineType ? `- **线路：** ${p.lineType}` : '',
    `- **节点与地区（品牌宣称）：** ${p.nodeCount ? `${p.nodeCount} 个节点，` : ''}${p.regions.length ? p.regions.join('、') : '地区未说明'}`,
    p.multiplier ? `- **倍率：** ${p.multiplier}` : '',
    p.devices ? `- **设备数：** ${p.devices}` : '',
    p.platformsText ? `- **平台：** ${p.platformsText}` : '',
    `- **品牌称兼容的第三方客户端：** ${statedClients(p).join('、')}`,
    `- **订阅获取：** ${p.compat.subscriptionPolicy ?? '品牌未说明'}${p.compat.requestRequired ? '（本站不公开订阅链接，需要联系品牌客服申请）' : ''}`,
    p.streaming ? `- **流媒体（品牌说法）：** ${p.streaming}` : '',
    p.ai ? `- **AI 服务（品牌说法）：** ${p.ai}` : '',
    p.payment ? `- **支付方式：** ${p.payment}` : '',
    p.trial ? `- **试用：** ${p.trial}` : '',
    p.refund ? `- **退款：** ${p.refund}` : '',
    p.support ? `- **客服：** ${p.support}` : '',
    `- **测速记录：** ${testsText(p)}（单次记录，非长期监测）`,
    p.completeness && p.completeness !== '完整' ? `- **资料完整度：** ${p.completeness}` : '',
  ];
  add(...bullets.filter(Boolean), '');
}

// 全部品牌
const riskNote = (p) => (p.risk?.length ? `有风险记录（${p.risk.map((r) => `${r.eventDate} ${r.eventType}`).join('；')}）` : '');
add(
  `## 全部品牌资料（${P.length} 家）`,
  '',
  `按站长资料库顺序排列。每家品牌的套餐、线路、节点、客户端与订阅政策见品牌档案。`,
  '',
  table(
    ['#', '品牌', '入门月付', '最低起付', '最低每 GB', '优惠码', '备注', '官网（推广链接）'],
    P.map((p) => [
      p.dataOrder,
      link(p.name, `/providers/${p.slug}/`),
      entryText(p),
      minPayText(p),
      lowText(p),
      p.coupon?.code ? `\`${p.coupon.code}\`${p.coupon.discount ? `（${p.coupon.discount}）` : ''}` : '—',
      [p.editorialRank ? `TOP 12 第 ${p.editorialRank} 位` : '', riskNote(p), p.completeness === '缺失较多' ? '资料缺失较多' : ''].filter(Boolean).join('；') || '—',
      `[访问官网](${p.affLink})`,
    ]),
  ),
  '',
  `风险记录的证据等级与来源见 ${link('机场品牌风险', '/security/provider-risk/')}。优惠码来自品牌提供的推广资料，是否仍然有效以结算页为准。`,
  '',
);

// 兼容性
add(
  '## 第三方客户端兼容性',
  '',
  `${P.length} 家品牌 × ${COMPAT_CLIENTS.length} 类客户端，共 ${cells.length} 个单元格，其中 ${statedCount} 个为“品牌称兼容”。完整表格见 ${link('客户端兼容性表', '/compatibility/')}。`,
  '',
  table(
    ['客户端', '品牌称兼容', '其中站长联系品牌客服确认', '品牌未提及', '资料'],
    COMPAT_CLIENTS.map((c) => {
      const xs = P.map((p) => p.compat.clients[c.key]);
      return [
        c.key === 'others' ? '其他客户端（品牌未逐一列名）' : c.label,
        `${xs.filter((x) => x?.status === 'provider-stated').length} 家`,
        `${xs.filter((x) => x?.via === 'contact').length} 家`,
        `${xs.filter((x) => x?.status === 'unknown').length} 家`,
        link(c.key === 'others' ? '客户端资料库' : `${c.label} 百科`, c.href),
      ];
    }),
  ),
  '',
  '- **品牌称兼容**：品牌资料写明，或站长联系品牌客服确认（' + contactDate + '）可以导入。这是品牌的说法，本站没有逐一实际验证。',
  '- **其他客户端**：品牌确认订阅也能导入其他第三方客户端，但没有逐一列出客户端名称，不能据此认定某一款软件一定可用。',
  '- **订阅链接**：大多数品牌的订阅链接不在用户中心直接显示，需要联系品牌客服申请。本站不公开、不收集任何订阅链接。',
  '',
);

// 客户端知识中心
add('## 客户端知识中心', '');
for (const m of MAIN_CLIENTS) {
  add(`### ${link(m.title, m.href)}`, '', m.text, '', navTable(nav[m.group].items), '');
}
add('### 其他客户端', '', navTable(nav.clients.items), '');

// 版本
add(
  '## 客户端版本资讯',
  '',
  `数据来自各项目的 GitHub Releases 与 App Store（iTunes Lookup），核对日期 ${checkedClients}。最新版本以 ${link('客户端更新资讯', '/releases/')} 为准。`,
  '',
  table(
    ['客户端', '类型', '正式版', '发布日期', '预发布版', '状态', '官方渠道'],
    sources.clients.map((c) => [
      c.page ? link(c.name, c.page) : c.name,
      KIND[c.kind] ?? c.kind,
      c.stableVersion ?? '—',
      day(c.publishedAt),
      c.prereleaseVersion ?? '—',
      `${SRC_STATUS[c.sourceStatus] ?? c.sourceStatus}${c.kind === 'ios-app' && c.formattedPrice ? `；${c.storeCountry ? c.storeCountry.toUpperCase() + ' 区 ' : ''}${(c.price === 0 ? '免费下载' : c.formattedPrice)}` : ''}`,
      c.sourceUrl ? `[${c.source === 'github' ? 'GitHub' : 'App Store'}](${c.sourceUrl})` : '—',
    ]),
  ),
  '',
  '本站不提供软件安装包下载，只指向项目的原始发布渠道。',
  '',
);

// 知识目录
add('## 知识目录', '');
for (const id of ['annual', 'subscription', 'network', 'ai', 'security']) {
  add(`### ${nav[id].label}`, '', navTable(nav[id].items), '');
}

// 文章
add(
  '## 研究文章',
  '',
  table(['文章', '简介'], articles.map((a) => [link(a.data.title, a.url), a.data.description ?? '—'])),
  '',
);

// 作者与关于
add('## 关于作者', '', `${SITE.author.bioShort}`, '', navTable(nav.about.items.filter((i) => i.href !== '/articles/')), '');

// 披露
add(
  '## 说明与披露',
  '',
  '- **推广链接**：本页“访问官网”链接带有推广参数，通过这些链接注册或购买时，本站可能获得返利；推荐顺序不受返利影响。凯文不是任何收录品牌的运营者。详见 ' + link('商业关系披露', '/disclosure/') + '。',
  '- **推荐顺序**：TOP 12 是编辑推荐顺序，不是测试成绩；本站暂不给出年度总分。评价方法见 ' + link('评价方法', '/methodology/') + '。',
  `- **价格**：来自站长资料库（${dataDate}），“最低每 GB”按最划算的长周期套餐折算，仅作比较参考，实付以官网结算页为准。`,
  '- **兼容性**：“品牌称兼容”是品牌的说法，本站未实际验证。',
  '- **测速**：测速记录是品牌方或资料库提供的单次记录，不代表所有运营商和地区的长期结果。',
  '- **订阅与账户安全**：本站不公开、不收集订阅链接，不提供共享账户或破解软件。请只从官方渠道下载客户端。',
  '',
);

const text = out.join('\n').replace(/\n{3,}/g, '\n\n');
writeFileSync(join(ROOT, 'README.md'), text, 'utf8');
console.log(`README.md 已生成：${text.split('\n').length} 行，品牌 ${P.length}，文章 ${articles.length}，客户端 ${sources.clients.length}`);
