// 移动端与多宽度测试：在 9 个视口宽度下打开代表性页面，检查横向溢出、导航与侧栏行为、
// 触控目标、文字大小，并截图到 .cache/mobile/。结果写入 .cache/mobile/results.json。
// 依赖本机已安装的 Chrome / Edge（或设置 CHROME_PATH）。需先 npm run build。
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { chromium } from 'playwright-core';
import { ROOT } from './lib/paths.mjs';
import { serveDist, findBrowser } from './lib/serve.mjs';

const WIDTHS = [360, 375, 390, 430, 768, 1024, 1280, 1440, 1920];
const PAGES = ['/', '/compatibility/', '/providers/lingdongyun/', '/clients/clash/', '/clients/v2rayn/', '/clients/shadowrocket/', '/selection/', '/pricing/', '/releases/', '/network/', '/ai/', '/articles/', '/author/kelvin/', '/search/?q=clash'];
const SHOT_PAGES = new Set(['/', '/compatibility/', '/clients/clash/', '/selection/']);
const OUT = join(ROOT, '.cache', 'mobile');
mkdirSync(OUT, { recursive: true });

const exe = await findBrowser();
if (!exe) { console.error('找不到 Chrome / Edge，可设置 CHROME_PATH。没有运行任何测试。'); process.exit(2); }
const { server, origin } = await serveDist();
const browser = await chromium.launch({ executablePath: exe, headless: true });
const results = [];
let failures = 0;
try {
  for (const w of WIDTHS) {
    const mobile = w < 768;
    const ctx = await browser.newContext({ viewport: { width: w, height: mobile ? 800 : 900 }, deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile });
    const page = await ctx.newPage();
    for (const path of PAGES) {
      const errors = [];
      page.removeAllListeners('pageerror');
      page.on('pageerror', (e) => errors.push(String(e)));
      await page.goto(origin + path, { waitUntil: 'load' });
      const m = await page.evaluate(() => {
        const de = document.documentElement;
        const W = de.clientWidth;
        const vis = (el) => !!el && getComputedStyle(el).display !== 'none' && getComputedStyle(el).visibility !== 'hidden' && el.getBoundingClientRect().width > 0;
        const main = document.querySelector('main');
        const nav = document.querySelector('.sitenav');
        const smallText = [...document.querySelectorAll('main p, main li, main td')].filter((e) => e.offsetParent && parseFloat(getComputedStyle(e).fontSize) < 12).length;
        const taps = [...document.querySelectorAll('.topbar a, .topbar button, .topbar input')].filter(vis).map((e) => e.getBoundingClientRect()).filter((r) => r.height < 24).length;
        return {
          clientWidth: W,
          scrollWidth: de.scrollWidth,
          overflowPx: de.scrollWidth - W,
          h1: document.querySelectorAll('h1').length,
          rightRailVisible: vis(document.querySelector('.rail')),
          inlineTocVisible: vis(document.querySelector('.toc-inline')),
          sideNavPlacement: !nav ? 'none' : nav.getBoundingClientRect().top >= main.getBoundingClientRect().bottom - 1 ? 'below-main' : 'beside-main',
          menuLinkVisible: vis(document.querySelector('.menu-link')),
          mainWidth: Math.round(main.getBoundingClientRect().width),
          smallText,
          smallTapTargets: taps,
        };
      });
      const ok = m.overflowPx <= 0 && m.h1 === 1 && errors.length === 0;
      if (!ok) failures++;
      const r = { width: w, path, ok, ...m, jsErrors: errors };
      results.push(r);
      if (SHOT_PAGES.has(path) && [360, 768, 1440].includes(w)) await page.screenshot({ path: join(OUT, `${w}${path.replace(/[/?=]+/g, '_') || '_'}.png`), fullPage: false });
      if (!ok) console.log(`✗ ${w}px ${path} overflow=${m.overflowPx}px h1=${m.h1} js=${errors.length}`);
    }
    await ctx.close();
  }
} finally {
  await browser.close();
  server.close();
}
const summary = {
  testedAt: new Date().toISOString(),
  browser: exe,
  widths: WIDTHS,
  pages: PAGES,
  total: results.length,
  failures,
  layoutByWidth: Object.fromEntries(WIDTHS.map((w) => {
    const r = results.filter((x) => x.width === w);
    return [w, {
      rightRail: r.some((x) => x.rightRailVisible),
      sideNav: [...new Set(r.map((x) => x.sideNavPlacement))].join('/'),
      menuLink: r.every((x) => x.menuLinkVisible),
      mainWidthOnHome: r.find((x) => x.path === '/')?.mainWidth,
    }];
  })),
  maxSmallTapTargets: Math.max(...results.map((r) => r.smallTapTargets)),
  pagesWithSmallText: results.filter((r) => r.smallText > 0).length,
};
writeFileSync(join(OUT, 'results.json'), JSON.stringify({ summary, results }, null, 2));
console.log(`test:mobile：${results.length} 次检查（${WIDTHS.length} 个宽度 × ${PAGES.length} 个页面），失败 ${failures}`);
console.log(JSON.stringify(summary, null, 2));
if (failures) process.exitCode = 1;
