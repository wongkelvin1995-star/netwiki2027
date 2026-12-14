// RSS：研究文章与百科词条（按更新时间倒序，最多 50 条）。只包含可索引页面。
import { getCollection } from 'astro:content';
import { SITE } from '../data/site';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export async function GET() {
  const wiki = (await getCollection('wiki')).filter((e) => e.data.indexable).map((e) => ({ title: e.data.h1, url: e.data.url, desc: e.data.description, date: e.data.updated, cat: e.data.section }));
  const arts = (await getCollection('articles')).filter((a) => a.data.indexable).map((a) => ({ title: a.data.h1 ?? a.data.title, url: `/articles/${a.id}/`, desc: a.data.description, date: a.data.updatedDate, cat: a.data.category }));
  const items = [...arts, ...wiki].sort((a, b) => +b.date - +a.date || a.url.localeCompare(b.url)).slice(0, 50);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>${esc(SITE.name)}</title>
<link>${SITE.url}/</link>
<atom:link href="${SITE.url}/rss.xml" rel="self" type="application/rss+xml" />
<description>第三方客户端、订阅兼容性、网络知识与 AI 工具百科的更新</description>
<language>zh-CN</language>
${items
  .map(
    (i) => `<item>
<title>${esc(i.title)}</title>
<link>${SITE.url}${i.url}</link>
<guid isPermaLink="true">${SITE.url}${i.url}</guid>
<description>${esc(i.desc)}</description>
<category>${esc(i.cat)}</category>
<pubDate>${new Date(i.date).toUTCString()}</pubDate>
</item>`,
  )
  .join('\n')}
</channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
