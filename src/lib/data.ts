// 数据读取与格式化工具（构建时运行）
import providersData from '../data/providers.json';
import clientSources from '../data/CLIENT-SOURCES.json';
import clientRegistry from '../data/client-registry.json';
import releaseHistory from '../data/release-history.json';
import editorial from '../data/editorial.json';
import speedtests from '../data/speedtests.json';

export type Provider = (typeof providersData.providers)[number];
export type ClientSource = (typeof clientSources.clients)[number] & Record<string, any>;

export const providers: Provider[] = providersData.providers;
export const dataDate = providersData.dataDate;
// 站长联系品牌客服确认的最近日期（source-data/compat/contact-confirmations.json）；没有则为 null
export const compatContactDate: string | null =
  providers.flatMap((p) => Object.values(p.compat.clients as Record<string, any>).map((e) => e.contact?.date as string | undefined)).filter((d): d is string => !!d).sort().pop() ?? null;
export const clients: ClientSource[] = clientSources.clients as ClientSource[];
export const clientsCheckedAt: string = clientSources.generatedAt;
export const registry = clientRegistry.clients;
export const history = releaseHistory.events as any[];
export { editorial, speedtests };

export const getProvider = (slug: string) => providers.find((p) => p.slug === slug);
export const getClient = (id: string) => clients.find((c) => c.clientId === id);
export const top12 = editorial.top12.map((t) => ({ ...t, provider: getProvider(t.slug)! }));

export const COMPAT_LABEL: Record<string, string> = {
  'verified-tested': '已实际验证',
  'provider-stated': '品牌称兼容',
  'plan-restricted': '指定套餐支持',
  'request-required': '需人工申请',
  unsupported: '有证据不支持',
  unknown: '品牌未提及',
};
export const COMPAT_CLIENTS: { key: string; label: string; href: string }[] = [
  { key: 'clash', label: 'Clash', href: '/clients/clash/' },
  { key: 'clash-verge-rev', label: 'Clash Verge Rev', href: '/clients/clash-verge-rev/' },
  { key: 'v2rayn', label: 'v2rayN', href: '/clients/v2rayn/' },
  { key: 'shadowrocket', label: 'Shadowrocket', href: '/clients/shadowrocket/' },
  { key: 'v2rayng', label: 'v2rayNG', href: '/clients/v2rayng/' },
  { key: 'others', label: '其他客户端', href: '/clients/' },
];

export const STATUS_LABEL: Record<string, string> = {
  ok: '维护中',
  archived: '已归档',
  'not-found': '仓库不可访问',
  'error-kept-last': '读取失败，保留上次记录',
  'error-no-data': '暂无记录',
};
export const KIND_LABEL: Record<string, string> = { 'gui-client': '图形客户端', core: '网络内核', 'ios-app': 'App Store 应用' };

export function ymd(iso?: string | null) {
  if (!iso) return '—';
  return String(iso).slice(0, 10);
}
export function cny(n?: number | null) {
  if (n == null) return '—';
  return `¥${Number.isInteger(n) ? n : n.toFixed(2).replace(/\.?0+$/, '')}`;
}
export function perGB(n?: number | null) {
  if (n == null) return '—';
  return `¥${n.toFixed(3).replace(/0+$/, '').replace(/\.$/, '')}/GB`;
}
export const toISODate = (d: Date | string) => (typeof d === 'string' ? d.slice(0, 10) : d.toISOString().slice(0, 10));

// 品牌资料完整度、测试记录数等派生指标
export function evidenceCount(p: Provider) {
  return (p.testRecords?.length ?? 0) + (p.speedtestIds?.length ?? 0);
}
