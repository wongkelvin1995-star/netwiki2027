// 读取 src/content 中的 Markdown（frontmatter + 正文），供内容检查与审计脚本复用。
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import { parse } from 'yaml';
import { ROOT } from './paths.mjs';

export function walk(dir, ext = '.md') {
  if (!existsSync(dir)) return [];
  const out = [];
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) out.push(...walk(p, ext));
    else if (p.endsWith(ext)) out.push(p);
  }
  return out;
}

export function readMd(file) {
  const raw = readFileSync(file, 'utf8').replace(/^﻿/, '');
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) return { file, data: null, body: raw, error: '缺少 frontmatter' };
  try {
    return { file, data: parse(m[1]) ?? {}, body: m[2] };
  } catch (e) {
    return { file, data: null, body: m[2], error: `frontmatter 解析失败：${e.message}` };
  }
}

export function contentEntries() {
  const wiki = walk(join(ROOT, 'src/content/wiki')).map((f) => ({ ...readMd(f), coll: 'wiki' }));
  const articles = walk(join(ROOT, 'src/content/articles')).map((f) => {
    const e = readMd(f);
    const id = f.replace(/\\/g, '/').split('/').pop().replace(/\.md$/, '');
    return { ...e, coll: 'articles', id };
  });
  return [...wiki, ...articles].map((e) => ({
    ...e,
    rel: relative(ROOT, e.file).replace(/\\/g, '/'),
    url: e.coll === 'wiki' ? e.data?.url : `/articles/${e.id}/`,
  }));
}

export const hanCount = (s) => (s.match(/[一-鿿]/g) || []).length;

export function links(body) {
  const out = [];
  const re = /(?<!!)\[([^\]]+)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
  let m;
  while ((m = re.exec(body))) out.push({ text: m[1], href: m[2] });
  return out;
}
