// 性能 / SEO / 无障碍实验室测试：用 Lighthouse 对本地 dist 的代表性页面跑移动端与桌面端。
// 注意：这是本机 + 本地静态服务器的实验室数据，不等于线上 Cloudflare Pages 的真实用户数据（CrUX）；
// Lighthouse 导航模式无法测 INP，以 TBT（总阻塞时间）作为交互性能的实验室替代指标。
// 结果写入 .cache/perf/results.json；不会把任何数据发送到第三方。
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import lighthouse from 'lighthouse';
import * as chromeLauncher from 'chrome-launcher';
import { ROOT } from './lib/paths.mjs';
import { serveDist, findBrowser } from './lib/serve.mjs';

const PAGES = (process.argv.find((a) => a.startsWith('--pages='))?.slice(8).split(',')) ?? ['/', '/compatibility/', '/providers/lingdongyun/', '/clients/clash/', '/clients/v2rayn/', '/clients/shadowrocket/', '/selection/', '/articles/why-verify-compatibility/'];
const FORMS = ['mobile', 'desktop'];
const OUT = join(ROOT, '.cache', 'perf');
mkdirSync(OUT, { recursive: true });

const exe = await findBrowser();
if (!exe) { console.error('找不到 Chrome / Edge，可设置 CHROME_PATH。没有运行任何测试。'); process.exit(2); }
const { server, origin } = await serveDist();
const chrome = await chromeLauncher.launch({ chromePath: exe, chromeFlags: ['--headless=new', '--no-first-run', '--disable-extensions'] });
const results = [];
try {
  for (const form of FORMS) {
    for (const path of PAGES) {
      const flags = { port: chrome.port, output: 'json', logLevel: 'error', onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'], formFactor: form, screenEmulation: form === 'desktop' ? { mobile: false, width: 1350, height: 940, deviceScaleFactor: 1, disabled: false } : undefined, throttlingMethod: 'simulate' };
      const config = form === 'desktop' ? { extends: 'lighthouse:default', settings: { formFactor: 'desktop', screenEmulation: flags.screenEmulation, throttling: { rttMs: 40, throughputKbps: 10240, cpuSlowdownMultiplier: 1 } } } : undefined;
      const r = await lighthouse(origin + path, flags, config);
      const lhr = r.lhr;
      const score = (k) => (lhr.categories[k]?.score == null ? null : Math.round(lhr.categories[k].score * 100));
      const num = (id) => lhr.audits[id]?.numericValue ?? null;
      const row = {
        form, path,
        performance: score('performance'), accessibility: score('accessibility'), bestPractices: score('best-practices'), seo: score('seo'),
        lcpMs: Math.round(num('largest-contentful-paint')), fcpMs: Math.round(num('first-contentful-paint')), cls: Number((num('cumulative-layout-shift') ?? 0).toFixed(3)), tbtMs: Math.round(num('total-blocking-time')), siMs: Math.round(num('speed-index')),
        transferKB: Math.round((num('total-byte-weight') ?? 0) / 1024),
        failedSeoAudits: lhr.categories.seo.auditRefs.filter((a) => lhr.audits[a.id].score === 0).map((a) => a.id),
        failedA11yAudits: lhr.categories.accessibility.auditRefs.filter((a) => a.weight > 0 && lhr.audits[a.id].score === 0).map((a) => a.id),
        lighthouseVersion: lhr.lighthouseVersion,
      };
      results.push(row);
      console.log(`${form.padEnd(7)} ${path.padEnd(38)} P${row.performance} A${row.accessibility} BP${row.bestPractices} SEO${row.seo}  LCP ${row.lcpMs}ms CLS ${row.cls} TBT ${row.tbtMs}ms ${row.transferKB}KB${row.failedSeoAudits.length ? ' seo✗ ' + row.failedSeoAudits.join(',') : ''}${row.failedA11yAudits.length ? ' a11y✗ ' + row.failedA11yAudits.join(',') : ''}`);
    }
  }
} finally {
  await chrome.kill();
  server.close();
}
const TARGET = { performance: 90, seo: 100, accessibility: 95, lcpMs: 2500, cls: 0.1, tbtMs: 200 };
const miss = results.filter((r) => r.performance < TARGET.performance || r.seo < TARGET.seo || r.accessibility < TARGET.accessibility || r.lcpMs > TARGET.lcpMs || r.cls > TARGET.cls || r.tbtMs > TARGET.tbtMs);
const summary = { testedAt: new Date().toISOString(), environment: '本机 Windows + 本地静态服务器（127.0.0.1），Lighthouse 模拟节流；非线上实测', browser: exe, targets: TARGET, runs: results.length, belowTarget: miss.map((r) => `${r.form} ${r.path}`) };
writeFileSync(join(OUT, 'results.json'), JSON.stringify({ summary, results }, null, 2));
console.log(`test:perf：${results.length} 次 Lighthouse 运行，未达目标 ${miss.length} 次`);
if (miss.length) process.exitCode = 1;
