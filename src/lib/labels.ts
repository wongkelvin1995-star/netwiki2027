// 站内 URL → 链接文字，用于“相关词条 / 相关阅读”。只返回站内真实存在的页面。
import { getCollection } from 'astro:content';
import { NAV } from '../data/site';
import { providers } from './data';

const STATIC: Record<string, string> = {
  '/': '首页',
  '/clients/': '客户端百科',
  '/network/': '网络百科',
  '/ai/': 'AI 工具百科',
  '/articles/': '研究文章',
  '/providers/': '机场品牌资料库',
  '/compatibility/': '客户端兼容性研究表',
  '/ranking/': '2027 编辑推荐 TOP 12',
  '/assessment/': '年度评估方法',
  '/annual/2026/': '2026 年度资料归档',
  '/pricing/': '套餐价格与成本',
  '/selection/': '机场筛选中心',
  '/releases/': '软件更新追踪',
  '/releases/archive/': '版本记录归档',
  '/about/': '关于本站',
  '/author/kelvin/': '作者：凯文',
  '/editorial-policy/': '编辑政策',
  '/disclosure/': '商业关系披露',
  '/methodology/': '研究方法',
  '/sources/': '资料来源',
  '/contact/': '联系方式',
  '/privacy/': '隐私说明',
  '/changelog/': '更新日志',
};

let cache: Map<string, string> | null = null;
export async function labelMap() {
  if (cache) return cache;
  const m = new Map<string, string>();
  for (const g of NAV) for (const i of g.items) m.set(i.href, i.label);
  for (const [u, l] of Object.entries(STATIC)) m.set(u, l);
  for (const p of providers) m.set(`/providers/${p.slug}/`, `${p.name}品牌资料`);
  for (const e of await getCollection('wiki')) m.set(e.data.url, e.data.breadcrumb);
  for (const a of await getCollection('articles')) m.set(`/articles/${a.id}/`, a.data.title);
  cache = m;
  return m;
}
export async function labelsFor(urls: string[]) {
  const m = await labelMap();
  return Object.fromEntries(urls.filter((u) => m.has(u)).map((u) => [u, m.get(u)!]));
}
