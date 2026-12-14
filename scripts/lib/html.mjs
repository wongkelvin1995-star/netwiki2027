// 读取 dist 中已构建的 HTML，抽取 SEO 相关字段。供 postbuild 与各审计脚本复用。
import { readFileSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import { DIST, SITE_URL } from './paths.mjs';
import { walk } from './content.mjs';

const decode = (s = '') =>
  s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&#x27;/g, "'");
const strip = (s = '') => decode(s.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();
const meta = (html, attr, name) => {
  const re = new RegExp(`<meta[^>]*${attr}="${name}"[^>]*>`, 'i');
  const tag = html.match(re)?.[0];
  return tag ? decode(tag.match(/content="([^"]*)"/i)?.[1] ?? '') : null;
};

export function pathFromFile(file) {
  const rel = relative(DIST, file).replace(/\\/g, '/');
  if (rel === 'index.html') return '/';
  if (rel === '404.html') return '/404.html';
  return '/' + rel.replace(/index\.html$/, '');
}

export function parsePage(file) {
  const html = readFileSync(file, 'utf8');
  const path = pathFromFile(file);
  const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) => strip(m[1]));
  const canonical = html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]+)"/i)?.[1] ?? null;
  const robots = meta(html, 'name', 'robots') ?? '';
  const jsonld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)].map((m) => {
    try {
      return { ok: true, data: JSON.parse(m[1]) };
    } catch (e) {
      return { ok: false, error: e.message };
    }
  });
  const types = [];
  for (const j of jsonld) if (j.ok) for (const n of j.data['@graph'] ?? [j.data]) types.push(n['@type']);
  const main = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i)?.[1] ?? '';
  const mainText = strip(main.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, ''));
  const anchors = [...html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)].map((m) => ({
    href: decode(m[1].match(/href="([^"]*)"/i)?.[1] ?? ''),
    rel: m[1].match(/rel="([^"]*)"/i)?.[1] ?? '',
    text: strip(m[2]),
    inMain: false,
  }));
  const mainAnchors = [...main.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)].map((m) => ({
    href: decode(m[1].match(/href="([^"]*)"/i)?.[1] ?? ''),
    rel: m[1].match(/rel="([^"]*)"/i)?.[1] ?? '',
    text: strip(m[2]),
  }));
  const imgs = [...html.matchAll(/<img\b([^>]*)>/gi)].map((m) => ({
    src: m[1].match(/src="([^"]*)"/i)?.[1] ?? '',
    alt: m[1].match(/alt="([^"]*)"/i)?.[1],
    width: m[1].match(/width="([^"]*)"/i)?.[1],
    height: m[1].match(/height="([^"]*)"/i)?.[1],
  }));
  return {
    file,
    path,
    url: SITE_URL + path,
    title: strip(html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? ''),
    description: meta(html, 'name', 'description'),
    canonical,
    robots,
    noindex: /noindex/i.test(robots),
    modified: meta(html, 'name', 'dcterms.modified'),
    ogTitle: meta(html, 'property', 'og:title'),
    ogImage: meta(html, 'property', 'og:image'),
    h1s,
    jsonld,
    types: types.flat(),
    mainText,
    hanCount: (mainText.match(/[一-鿿]/g) || []).length,
    anchors,
    mainAnchors,
    imgs,
    bytes: Buffer.byteLength(html),
    html,
  };
}

export function distPages() {
  if (!existsSync(DIST)) throw new Error('dist/ 不存在，请先运行 npm run build');
  return walk(DIST, '.html').map(parsePage).sort((a, b) => a.path.localeCompare(b.path));
}

export const isIndexable = (p) => !p.noindex && p.canonical === p.url && p.path !== '/404.html';
export { DIST };
export const distFile = (...p) => join(DIST, ...p);
