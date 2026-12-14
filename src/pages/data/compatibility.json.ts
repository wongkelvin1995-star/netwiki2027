import { providers, dataDate } from '../../lib/data';

// 机器可读的兼容性研究数据（与 /compatibility/ 页面同源）
export function GET() {
  const body = {
    source: 'NetWiki 2027 · https://netwiki2027.wiki/compatibility/',
    dataDate,
    statusCodes: ['verified-tested', 'provider-stated', 'plan-restricted', 'request-required', 'unsupported', 'unknown'],
    note: '状态只依据品牌资料原文，不按协议名称推断；provider-stated 不代表本站已验证。',
    providers: providers.map((p) => ({
      slug: p.slug,
      name: p.name,
      clients: p.compat.clients,
      subscriptionPolicy: p.compat.subscriptionPolicy,
      subscriptionScope: p.compat.subscriptionScope,
      requestRequired: p.compat.requestRequired,
      officialClientPlatforms: p.platformsText,
      checkedAt: p.checkedAt,
      profile: `https://netwiki2027.wiki/providers/${p.slug}/`,
    })),
  };
  return new Response(JSON.stringify(body, null, 2), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
