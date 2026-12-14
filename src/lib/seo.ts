// 结构化数据（JSON-LD）构建：只描述页面上可见的内容。
import { SITE } from '../data/site';

export const abs = (path: string) => (path.startsWith('http') ? path : `${SITE.url}${path}`);
const ORG_ID = `${SITE.url}/#website`;
export const PERSON_ID = `${SITE.url}/author/kelvin/#person`;

export function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': ORG_ID,
    url: `${SITE.url}/`,
    name: SITE.name,
    alternateName: [SITE.shortName, SITE.nameEn],
    inLanguage: 'zh-CN',
    publisher: { '@id': PERSON_ID },
  };
}

export function personNode(full = false) {
  const base: Record<string, unknown> = {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: SITE.author.name,
    alternateName: SITE.author.alternateName,
    url: abs(SITE.author.url),
  };
  if (full) {
    base.image = abs(SITE.author.avatar);
    base.description = SITE.author.bioShort;
    base.knowsAbout = ['第三方网络客户端', 'Clash', 'v2rayN', 'Shadowrocket', '订阅兼容性', '机场品牌资料', '网络基础知识'];
  }
  return base;
}

export function breadcrumbNode(items: { name: string; url: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: abs(it.url) })),
  };
}

export function articleNode(opts: {
  type: 'Article' | 'TechArticle' | 'BlogPosting';
  url: string;
  headline: string;
  description: string;
  published: string;
  modified: string;
  section?: string;
  keywords?: string[];
}) {
  return {
    '@type': opts.type,
    '@id': `${abs(opts.url)}#article`,
    headline: opts.headline,
    description: opts.description,
    url: abs(opts.url),
    mainEntityOfPage: abs(opts.url),
    inLanguage: 'zh-CN',
    datePublished: opts.published,
    dateModified: opts.modified,
    author: { '@id': PERSON_ID },
    publisher: { '@id': PERSON_ID },
    isPartOf: { '@id': ORG_ID },
    image: abs(SITE.ogImage),
    ...(opts.section ? { articleSection: opts.section } : {}),
    ...(opts.keywords?.length ? { keywords: opts.keywords.join(', ') } : {}),
  };
}

export function webPageNode(opts: { type?: string; url: string; name: string; description: string; modified: string; published?: string }) {
  return {
    '@type': opts.type ?? 'WebPage',
    '@id': `${abs(opts.url)}#webpage`,
    url: abs(opts.url),
    name: opts.name,
    description: opts.description,
    inLanguage: 'zh-CN',
    isPartOf: { '@id': ORG_ID },
    ...(opts.published ? { datePublished: opts.published } : {}),
    dateModified: opts.modified,
  };
}

export function itemListNode(name: string, items: { name: string; url: string }[]) {
  return {
    '@type': 'ItemList',
    name,
    numberOfItems: items.length,
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, url: abs(it.url) })),
  };
}

export function faqNode(faq: { q: string; a: string }[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

// 第三方软件：开发者写软件真实发布者，本站绝不作为 author / publisher。
export function softwareNode(c: Record<string, any>, pageUrl: string) {
  if (!c || c.sourceStatus === 'not-found' || !c.stableVersion) return null;
  const isApp = c.source === 'appstore';
  const node: Record<string, unknown> = {
    '@type': 'SoftwareApplication',
    name: isApp ? c.trackName ?? c.name : c.name,
    applicationCategory: isApp ? 'UtilitiesApplication' : 'NetworkingApplication',
    softwareVersion: c.stableVersion,
    url: c.sourceUrl,
    sameAs: c.sourceUrl,
    subjectOf: { '@id': `${abs(pageUrl)}#article` },
  };
  if (isApp) {
    node.operatingSystem = `iOS ${c.minimumOsVersion ?? ''}`.trim();
    if (c.developer) node.author = { '@type': 'Organization', name: c.developer };
    if (c.price != null && c.currency) node.offers = { '@type': 'Offer', price: String(c.price), priceCurrency: c.currency, url: c.sourceUrl };
    if (c.publishedAt) node.dateModified = c.publishedAt;
  } else {
    node.operatingSystem = (c.supportedPlatforms || []).join(', ') || undefined;
    if (c.repositoryOwner) node.author = { '@type': c.ownerType === 'User' ? 'Person' : 'Organization', name: c.repositoryOwner, url: `https://github.com/${c.repositoryOwner}` };
    node.downloadUrl = c.releasesUrl;
    if (c.license) node.license = `https://spdx.org/licenses/${c.license}.html`;
    if (c.publishedAt) node.dateModified = c.publishedAt;
  }
  return node;
}

export function graph(...nodes: (Record<string, unknown> | null | undefined | false)[]) {
  return { '@context': 'https://schema.org', '@graph': nodes.filter(Boolean) };
}
