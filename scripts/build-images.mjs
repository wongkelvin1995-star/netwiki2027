// 生成发布用图片：作者头像、品牌 LOGO、可转载的测速图、社交分享图。
// 原图在 source-data/（不发布），输出到 public/images/。
import { mkdirSync, existsSync, writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';
import { ROOT } from './lib/paths.mjs';

const SRC = join(ROOT, 'source-data');
const OUT = join(ROOT, 'public/images');
const LOGOS = {
  weifeng: 'breezenet', dalaoyun: 'dalaoyun', feimaoyun: 'feimaoyun', firefly: 'firefly', flyv: 'flyv',
  guangsuyun: 'guangsuyun', kuajieyun: 'kuajie', lingdongyun: 'lingdongyun', lingmao: 'lingmao', muguang: 'muguang-jiasu',
  quanqiuyun: 'quanqiuyun', shanyue: 'shanyue', sogoyun: 'sogoyun', tiziyun: 'tiziyun', u1s1: 'u1s1', langwang: 'wavenet',
  weituyun: 'weituyun', wuyou: 'wuyou', xingdaomeng: 'xingdaomeng', yinxingren: 'yinxingren',
};
for (const d of ['author', 'logos', 'speedtests', 'og']) mkdirSync(join(OUT, d), { recursive: true });

const avatar = join(SRC, 'author/kevin-avatar.png');
await sharp(avatar).resize(160, 160).webp({ quality: 82 }).toFile(join(OUT, 'author/kevin-avatar.webp'));
await sharp(avatar).resize(96, 96).webp({ quality: 80 }).toFile(join(OUT, 'author/kevin-avatar-96.webp'));

let n = 0;
for (const [slug, file] of Object.entries(LOGOS)) {
  const src = join(SRC, `brand-logos/${file}.webp`);
  if (!existsSync(src)) continue;
  await sharp(src).resize(112, 112, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 0 } }).webp({ quality: 85 }).toFile(join(OUT, `logos/${slug}.webp`));
  n++;
}

// 只有不带其他网站标识的 4.webp 允许转载（见 src/data/speedtests.json）
await sharp(join(SRC, 'speedtests/user-2026-12-12/4.webp')).resize({ width: 900 }).webp({ quality: 80 }).toFile(join(OUT, 'speedtests/lingdongyun-cloudflare-4nodes.webp'));

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4338CA"/><stop offset="1" stop-color="#0891B2"/></linearGradient></defs>
  <rect width="1200" height="630" fill="#F5F7FB"/>
  <rect x="0" y="0" width="1200" height="14" fill="url(#g)"/>
  <rect x="80" y="120" width="120" height="120" rx="26" fill="url(#g)"/>
  <text x="140" y="200" font-family="Segoe UI, Arial, sans-serif" font-size="54" font-weight="800" fill="#fff" text-anchor="middle">NW</text>
  <text x="240" y="182" font-family="Segoe UI, Arial, sans-serif" font-size="72" font-weight="800" fill="#1E293B">NetWiki 2027</text>
  <text x="242" y="236" font-family="Segoe UI, Arial, sans-serif" font-size="32" fill="#64748B">Network Knowledge Base</text>
  <g font-family="Segoe UI, Arial, sans-serif" font-size="30" fill="#1E293B">
    <rect x="80" y="330" width="1040" height="1" fill="#E2E8F0"/>
    <text x="80" y="400">Clash · v2rayN · Shadowrocket · Client Release Tracker</text>
    <text x="80" y="452">Subscription Compatibility Research · 2026–2027 Annual Data</text>
    <text x="80" y="504">Network &amp; AI Tools Encyclopedia</text>
  </g>
  <text x="80" y="580" font-family="Segoe UI, Arial, sans-serif" font-size="24" fill="#4338CA">netwiki2027.wiki</text>
</svg>`;
await sharp(Buffer.from(og)).png({ compressionLevel: 9 }).toFile(join(OUT, 'og/netwiki-2027.png'));

writeFileSync(
  join(ROOT, 'public/favicon.svg'),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4338CA"/><stop offset="1" stop-color="#0891B2"/></linearGradient></defs><rect width="64" height="64" rx="14" fill="url(#g)"/><text x="32" y="42" font-family="Arial, sans-serif" font-size="28" font-weight="800" fill="#fff" text-anchor="middle">NW</text></svg>\n`,
);
console.log(`build-images：头像 2 张，品牌 LOGO ${n} 张，测速图 1 张，社交分享图 1 张，favicon 1 个`);
