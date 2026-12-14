// 品牌资料导入：source-data/brands/brands_{a,b,c}.json（站长资料库 2026-12-09）→ src/data/providers.json
// - 只做格式整理与可复算的计算（每月均价、每 GB 单价），不补全任何缺失字段。
// - 第三方客户端兼容性只依据品牌资料中的原文（clientNotes），不根据协议名称推断。
// - 资料完整度不足（缺失字段 ≥ 6 项）的品牌档案输出 noindex，资料补齐后自动进入索引。
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(ROOT, 'source-data');
const DATA_DATE = '2026-12-09';

const raw = ['a', 'b', 'c'].flatMap((x) => JSON.parse(readFileSync(join(SRC, `brands/brands_${x}.json`), 'utf8')));
const editorial = JSON.parse(readFileSync(join(ROOT, 'src/data/editorial.json'), 'utf8'));
const risk = JSON.parse(readFileSync(join(SRC, 'risk/risk-research.json'), 'utf8'));
const records = JSON.parse(readFileSync(join(SRC, 'tests/records.json'), 'utf8'));
const speed = JSON.parse(readFileSync(join(ROOT, 'src/data/speedtests.json'), 'utf8'));

const LOGOS = {
  weifeng: 'breezenet', dalaoyun: 'dalaoyun', feimaoyun: 'feimaoyun', firefly: 'firefly', flyv: 'flyv',
  guangsuyun: 'guangsuyun', kuajieyun: 'kuajie', lingdongyun: 'lingdongyun', lingmao: 'lingmao', muguang: 'muguang-jiasu',
  quanqiuyun: 'quanqiuyun', shanyue: 'shanyue', sogoyun: 'sogoyun', tiziyun: 'tiziyun', u1s1: 'u1s1', langwang: 'wavenet',
  weituyun: 'weituyun', wuyou: 'wuyou', xingdaomeng: 'xingdaomeng', yinxingren: 'yinxingren',
};

const PERIOD = {
  month: { label: '月付', months: 1 }, quarter: { label: '季付', months: 3 }, halfyear: { label: '半年付', months: 6 },
  year: { label: '年付', months: 12 }, twoyear: { label: '两年付', months: 24 }, threeyear: { label: '三年付', months: 36 },
  once: { label: '一次性', months: null }, day: { label: '日付', months: null }, week: { label: '周付', months: null },
};
const UNIT = { month: '每月', '30days': '每 30 天', total: '总量', other: '其他' };
const round = (n, d = 2) => (n == null ? null : Math.round(n * 10 ** d) / 10 ** d);

function planRows(plan) {
  return Object.entries(plan.prices).map(([period, price]) => {
    const months = PERIOD[period]?.months ?? null;
    let perMonth = null;
    let perGB = null;
    if (months && (plan.trafficUnit === 'month' || plan.trafficUnit === '30days')) {
      perMonth = round(price / months);
      if (plan.trafficGB) perGB = round(perMonth / plan.trafficGB, 3);
    } else if (plan.trafficUnit === 'total' && plan.trafficGB) {
      perGB = round(price / plan.trafficGB, 3);
    }
    return { period, periodLabel: PERIOD[period]?.label ?? period, price, perMonth, perGB };
  });
}

function parsePlatforms(s) {
  if (!s) return [];
  const out = [];
  if (/Windows/i.test(s)) out.push('Windows');
  if (/macOS|Mac/i.test(s)) out.push('macOS');
  if (/iOS/i.test(s)) out.push('iOS');
  if (/Android|安卓/i.test(s)) out.push('Android');
  if (/Linux/i.test(s)) out.push('Linux');
  if (/路由器|软路由/.test(s)) out.push('路由器');
  return out;
}

const note = (b, prefix) => (b.clientNotes || []).find((n) => n.startsWith(prefix))?.slice(prefix.length + 1).trim() ?? null;

function compat(b) {
  const third = note(b, '第三方客户端') || '';
  const sub = note(b, '订阅链接获取') || '';
  const clashImport = note(b, '可导入 Clash');
  const needRequest = /联系客服/.test(sub);
  const allPlans = /所有套餐/.test(sub);
  const base = (statedText) => ({
    status: 'provider-stated',
    requestRequired: needRequest,
    evidence: statedText,
    source: `站长资料库 ${DATA_DATE}（品牌公开资料整理）`,
    checkedAt: DATA_DATE,
  });
  const unknown = { status: 'unknown', requestRequired: null, evidence: '品牌资料未提及该客户端；本站不根据协议名称推断兼容性。', source: null, checkedAt: DATA_DATE };
  const out = {
    clash: clashImport === '支持' || /Clash/.test(third) ? base(`品牌资料：“可导入 Clash：${clashImport ?? '—'}”；“${third}”`) : unknown,
    'clash-verge-rev': unknown,
    v2rayn: unknown,
    shadowrocket: /Shadowrocket|小火箭/.test(third) ? base(`品牌资料：“${third}”`) : unknown,
    v2rayng: unknown,
    others: { ...unknown, evidence: '品牌资料未列出其他第三方客户端。' },
  };
  // 品牌原文点名的其他客户端（例如“可用于 Clash、Clash Verge、Shadowrocket、sing-box 等”）
  const named = sub.match(/可用于(.+?)等/);
  if (named) {
    const list = named[1].split(/[、，,]/).map((s) => s.trim()).filter(Boolean);
    if (list.includes('Clash Verge')) {
      out['clash-verge-rev'] = { ...base(`品牌资料原文写作“Clash Verge”，未区分原版 Clash Verge 与 Clash Verge Rev：“${sub}”`), nameAsStated: 'Clash Verge' };
    }
    const rest = list.filter((x) => !['Clash', 'Clash Verge', 'Shadowrocket'].includes(x));
    if (rest.length) out.others = { ...base(`品牌资料：“${sub}”`), clients: rest };
  }
  return {
    clients: out,
    subscriptionPolicy: sub || null,
    subscriptionScope: allPlans ? '所有套餐（品牌说明）' : needRequest ? '资料未注明套餐限制' : '暂无资料',
    requestRequired: needRequest,
    thirdPartyText: third || null,
    clashImport: clashImport,
  };
}

// 站长联系品牌客服后确认可导入的客户端（source-data/compat/contact-confirmations.json）。
// 这是品牌对站长的说法，记为 provider-stated（品牌称兼容），依据写明“站长联系确认”；不是本站实际验证。
const CONTACT_FILE = join(SRC, 'compat/contact-confirmations.json');
const CONTACT = existsSync(CONTACT_FILE) ? JSON.parse(readFileSync(CONTACT_FILE, 'utf8')).records : [];
const CLIENT_NAME = { clash: 'Clash', 'clash-verge-rev': 'Clash Verge Rev', v2rayn: 'v2rayN', shadowrocket: 'Shadowrocket', v2rayng: 'v2rayNG' };
function applyContact(slug, c) {
  for (const r of CONTACT) {
    if (!r.brands.includes(slug)) continue;
    for (const k of r.clients) {
      const cur = c.clients[k];
      const contact = { id: r.id, date: r.receivedAt, source: r.source };
      // “其他客户端”的确认没有列出具体软件名称：如实写明“未逐一列名”，不替品牌补全名单
      const evidence = k === 'others' && r.clientsUnnamed
        ? '站长联系品牌客服确认：订阅也可导入其他第三方客户端（品牌未逐一列出客户端名称）'
        : `站长联系品牌客服确认：订阅可导入 ${CLIENT_NAME[k]}`;
      c.clients[k] = cur.status === 'unknown'
        ? { status: 'provider-stated', requestRequired: r.requestRequired, evidence, source: r.source, checkedAt: r.receivedAt, via: 'contact', contact, ...(k === 'others' && r.clientsUnnamed ? { clientsUnnamed: true } : {}) }
        : { ...cur, contact };
    }
  }
  return c;
}

const ord = editorial.top12.map((t) => t.slug);
const providers = raw.map((b) => {
  const plans = b.plans.map((p) => ({
    group: p.group,
    name: p.name,
    trafficGB: p.trafficGB,
    trafficUnit: p.trafficUnit,
    trafficLabel: p.trafficGB ? `${UNIT[p.trafficUnit] ?? ''} ${p.trafficGB} GB`.trim() : '未注明',
    note: p.note,
    rows: planRows(p),
  }));
  // 入门价只看共享套餐：独享 / 定制线路单独列示，不参与“入门月付”比较
  // “每 30 天”刷新的周期套餐与按自然月重置的套餐一并视为月度流量套餐（页面上保留原单位）
  const monthlyPlans = plans.filter((p) => (p.trafficUnit === 'month' || p.trafficUnit === '30days') && !/独享|定制/.test(p.group));
  const monthRows = monthlyPlans.flatMap((p) => p.rows.filter((r) => r.period === 'month').map((r) => ({ ...r, plan: p.name, trafficGB: p.trafficGB, trafficUnit: p.trafficUnit })));
  const entry = monthRows.sort((a, b) => a.price - b.price)[0] ?? null;
  const allRows = plans.flatMap((p) => p.rows.map((r) => ({ ...r, plan: p.name, trafficGB: p.trafficGB, trafficUnit: p.trafficUnit })));
  const minPayment = [...allRows].sort((a, b) => a.price - b.price)[0] ?? null;
  const perGBMonthly = allRows.filter((r) => r.perGB != null && (r.trafficUnit === 'month' || r.trafficUnit === '30days')).sort((a, b) => a.perGB - b.perGB)[0] ?? null;
  const periods = [...new Set(allRows.map((r) => r.period))];
  const brandRecords = records.filter((r) => r.brand === b.nameZh);
  const speedItems = speed.items.filter((s) => s.slug === b.slug);
  const riskRecs = risk.records.filter((r) => (r.aliases || []).concat(r.name).some((a) => a.includes(b.nameZh) || (b.slug && a.toLowerCase() === b.slug)));
  const logo = LOGOS[b.slug] && existsSync(join(SRC, `brand-logos/${LOGOS[b.slug]}.webp`)) ? `/images/logos/${b.slug}.webp` : null;
  const missing = b.missingFields || [];
  const editorialRank = ord.indexOf(b.slug) + 1 || null;
  return {
    slug: b.slug,
    dataOrder: b.order,
    editorialRank,
    name: b.nameZh,
    nameEn: b.nameEn,
    editorialAlias: editorial.top12.find((t) => t.slug === b.slug)?.listedAs ?? null,
    logo,
    affLink: b.affLink,
    founded: b.founded,
    positioning: b.positioning,
    regions: b.regions || [],
    nodeCount: b.nodeCount,
    nodeNote: b.nodeNote,
    lineType: b.lineType,
    protocols: b.protocols || [],
    multiplier: b.multiplier,
    devices: b.devices,
    platformsText: b.platforms,
    platforms: parsePlatforms(b.platforms),
    clientNotes: b.clientNotes || [],
    compat: applyContact(b.slug, compat(b)),
    plans,
    pricing: {
      entryMonthly: entry ? { plan: entry.plan, price: entry.price, trafficGB: entry.trafficGB, trafficUnit: entry.trafficUnit } : null,
      minPayment: minPayment ? { plan: minPayment.plan, price: minPayment.price, period: minPayment.periodLabel } : null,
      lowestPerGB: perGBMonthly ? { plan: perGBMonthly.plan, period: perGBMonthly.periodLabel, perGB: perGBMonthly.perGB, perMonth: perGBMonthly.perMonth } : null,
      periods,
      maxMonthlyTrafficGB: monthlyPlans.length ? Math.max(...monthlyPlans.map((p) => p.trafficGB || 0)) : null,
    },
    discountRules: b.discountRules,
    trafficRules: b.trafficRules || [],
    streaming: b.streaming,
    ai: b.ai,
    unlockCaveat: b.unlockCaveat,
    coupon: b.coupon,
    support: b.support,
    supportHours: b.supportHours,
    refund: b.refund,
    trial: b.trial,
    payment: b.payment,
    strengths: b.strengths || [],
    suitableFor: b.suitableFor || [],
    statedLimitations: b.statedLimitations || [],
    testRecords: (b.testRecords || []).map((t) => ({ ...t, origin: /品牌方/.test(t.label) ? 'brand' : 'database' })),
    recordIds: brandRecords.map((r) => r.test_id),
    speedtestIds: speedItems.map((s) => s.id),
    risk: riskRecs.map((r) => ({ name: r.name, eventDate: r.event_date, eventType: r.event_type, evidenceLevel: r.evidence_level, laterStatus: r.later_status, operatorResponse: r.operator_response, identityRisk: r.identity_risk, notes: r.notes, sources: (r.sources || []).map((s) => ({ url: s.url, type: s.type, date: s.date, title: s.title })) })),
    missingFields: missing,
    completeness: missing.length === 0 ? '完整' : missing.length < 6 ? '部分缺失' : '缺失较多',
    indexable: missing.length < 6,
    checkedAt: DATA_DATE,
  };
});

providers.sort((a, b) => (a.editorialRank ?? 99) - (b.editorialRank ?? 99) || a.dataOrder - b.dataOrder);

const out = {
  note: `由 scripts/import-providers.mjs 生成，请勿手工修改。原始资料：source-data/brands/（站长资料库 ${DATA_DATE}）；站长联系确认：source-data/compat/contact-confirmations.json。`,
  dataDate: DATA_DATE,
  count: providers.length,
  providers,
};
writeFileSync(join(ROOT, 'src/data/providers.json'), JSON.stringify(out, null, 2) + '\n');
console.log(`import-providers：${providers.length} 家品牌；可索引 ${providers.filter((p) => p.indexable).length}；noindex ${providers.filter((p) => !p.indexable).map((p) => p.slug).join(', ')}`);
