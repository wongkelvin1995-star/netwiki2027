# 性能报告（PERFORMANCE-REPORT）

> 生成：2026-12-14 10:37 UTC · 由 `npm run reports`（scripts/gen-reports.mjs）根据当前数据与审计结果生成，请勿手工修改数字。

## 状态

- **已完成**：纯静态 HTML，CSS 内联，无外部字体、无第三方脚本；图片为 WebP 并带宽高；交互脚本均为小段内联脚本，无 JS 时内容完整可读。
- **已核对**：—
- **已测试**：2026-12-14T10:37:19.719Z Lighthouse 13.8.0 实验室测试 16 次（本机 Windows + 本地静态服务器（127.0.0.1），Lighthouse 模拟节流；非线上实测）；未达目标 2 次。
- **未完成**：线上真实用户数据（Chrome UX Report / Cloudflare Web Analytics）需上线并有足够访问量后才有；INP 只能用真实用户数据测量，这里以 TBT 作为实验室替代。
- **需要用户授权 / 决定**：是否启用 Cloudflare Web Analytics（会改变“本站不使用统计”的隐私说明）需站长决定。

## 目标

性能 ≥ 90，SEO = 100，无障碍 ≥ 95，LCP ≤ 2.5 s，CLS ≤ 0.1，INP ≤ 200 ms（实验室以 TBT ≤ 200 ms 代替）。

## 结果

| 设备 | 页面 | 性能 | 无障碍 | 最佳实践 | SEO | LCP ms | CLS | TBT ms | 传输 KB |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| mobile | / | 97 | 100 | 100 | 100 | 2067 | 0 | 11 | 127 |
| mobile | /compatibility/ | 98 | 100 | 100 | 100 | 1804 | 0 | 0 | 108 |
| mobile | /providers/lingdongyun/ | 99 | 100 | 100 | 100 | 1650 | 0 | 81 | 62 |
| mobile | /clients/clash/ | 99 | 100 | 100 | 100 | 1520 | 0 | 108 | 53 |
| mobile | /clients/v2rayn/ | 99 | 100 | 100 | 100 | 1610 | 0 | 52 | 53 |
| mobile | /clients/shadowrocket/ | 99 | 100 | 100 | 100 | 1637 | 0 | 0 | 53 |
| mobile | /selection/ | 100 | 100 | 100 | 100 | 1393 | 0 | 11 | 59 |
| mobile | /articles/why-verify-compatibility/ | 100 | 100 | 100 | 69 | 1434 | 0 | 8 | 44 |
| desktop | / | 100 | 100 | 100 | 100 | 560 | 0 | 0 | 144 |
| desktop | /compatibility/ | 100 | 100 | 100 | 100 | 462 | 0 | 0 | 108 |
| desktop | /providers/lingdongyun/ | 100 | 100 | 100 | 100 | 439 | 0 | 0 | 62 |
| desktop | /clients/clash/ | 100 | 100 | 100 | 100 | 413 | 0 | 0 | 53 |
| desktop | /clients/v2rayn/ | 100 | 100 | 100 | 100 | 416 | 0 | 0 | 53 |
| desktop | /clients/shadowrocket/ | 100 | 100 | 100 | 100 | 404 | 0 | 0 | 53 |
| desktop | /selection/ | 100 | 100 | 100 | 100 | 404 | 0 | 0 | 59 |
| desktop | /articles/why-verify-compatibility/ | 100 | 100 | 100 | 69 | 379 | 0 | 0 | 47 |

## 本轮修复

- 无障碍：正文中的文字链接增加下划线（不只靠颜色区分）；小字号青色文字改用 #0E7490，灰色徽章与左侧目录文字改用 #475569，满足 4.5:1 对比度。修复后移动端与桌面端无障碍均为 100。

## 局限

- 测试服务器是本机 127.0.0.1，没有网络往返；移动端使用 Lighthouse 默认的模拟节流（慢速 4G + 4 倍 CPU 降速）。线上数字会因 CDN、地区与网络不同而变化。
