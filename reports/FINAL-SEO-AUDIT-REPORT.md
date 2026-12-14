# 最终 SEO 审计报告（FINAL-SEO-AUDIT-REPORT）

> 生成：2026-12-14 10:37 UTC · 由 `npm run reports`（scripts/gen-reports.mjs）根据当前数据与审计结果生成，请勿手工修改数字。

## 状态

- **已完成**：构建 138 个 HTML 页面，可索引 52 个；分类站点地图 + sitemap-index.xml；robots.txt；canonical / OG / JSON-LD / BreadcrumbList / FAQPage；IndexNow key 文件与提交脚本。
- **已核对**：9 项审计合计 ERROR 0，WARN 8。
- **已测试**：Lighthouse SEO 分数：100 / 69；移动端多宽度测试：126 次，失败 0。
- **未完成**：网站尚未部署；Bing Webmaster 未验证；IndexNow 未提交；没有任何收录或排名数据。
- **需要用户授权 / 决定**：域名 DNS 与 Cloudflare Pages 部署、Bing Webmaster Tools 所有权验证、首次 IndexNow 提交，都需要站长在自己的账号中操作。

## 审计结果

| 审计 | 说明 | ERROR | WARN |
| --- | --- | --- | --- |
| seo | 技术 SEO | 0 | 0 |
| keywords | 关键词与归属 | 0 | 5 |
| anchors | 内部文字链接与锚文本 | 0 | 0 |
| content | 内容质量 | 0 | 3 |
| clients | 客户端来源 | 0 | 0 |
| releases | 软件版本资讯 | 0 | 0 |
| providers | 品牌资料 | 0 | 0 |
| compatibility | 客户端兼容性 | 0 | 0 |
| links | 死链与外链 | 0 | 0 |

## 站点地图

| 文件 | URL 数 |
| --- | --- |
| sitemap-ai.xml | 1 |
| sitemap-articles.xml | 1 |
| sitemap-clients.xml | 4 |
| sitemap-core.xml | 16 |
| sitemap-index.xml | 7 |
| sitemap-network.xml | 1 |
| sitemap-providers.xml | 27 |
| sitemap-releases.xml | 2 |

- sitemap-index.xml 汇总以上文件；sitemap.xml 与之相同（兼容只认 sitemap.xml 的工具）。
- lastmod 取自每页 `dcterms.modified`（即页面数据或正文的真实更新日期），不是构建时间。
- noindex 页面（/ai/chatgpt/、/ai/claude/、/ai/compare/、/ai/deepseek/、/ai/gemini/、/ai/grok/、/ai/network-issues/、/ai/perplexity/、/ai/status/、/articles/2026-client-compatibility-review/、/articles/2027-client-checklist/、/articles/ai-privacy/、/articles/apple-network-clients/、/articles/client-count-myth/、/articles/client-is-not-service/、/articles/gui-client-vs-core/、/articles/ip-types-compared/、/articles/latency-loss-jitter/、/articles/official-vs-third-party-client/、/articles/real-cost/、/articles/shadowrocket-vs-clash/、/articles/single-test-vs-stability/、/articles/v2ray-vs-xray/、/articles/v2rayn-vs-v2rayng/、/articles/why-verify-compatibility/、/clients/clash-party/、/clients/clash-verge-rev/、/clients/clash/download/、/clients/clash/nodes/、/clients/clash/releases/、/clients/clash/subscription/、/clients/clash/troubleshooting/、/clients/flclash/、/clients/hiddify/、/clients/loon/、/clients/mihomo/、/clients/nekobox/、/clients/quantumult-x/、/clients/shadowrocket/download/、/clients/shadowrocket/releases/、/clients/shadowrocket/subscription/、/clients/shadowrocket/troubleshooting/、/clients/sing-box/、/clients/stash/、/clients/surge/、/clients/v2rayn/download/、/clients/v2rayn/releases/、/clients/v2rayn/subscription/、/clients/v2rayn/troubleshooting/、/clients/v2rayng/、/network/bandwidth/、/network/dedicated-lines/、/network/dns/、/network/https/、/network/internet/、/network/jitter/、/network/latency/、/network/magic/、/network/native-ip/、/network/packet-loss/、/network/proxy/、/network/residential-ip/、/network/stable-nodes/、/network/v2ray/、/network/xray/、/network/yaml/、/providers/ermaoyun/、/providers/guangnianti/、/providers/huanqiuyun/、/providers/kexinyun/、/providers/kuaili/、/providers/shandianyun/、/providers/yifanyun/、/providers/yunjieyun/、/search/、/security/、/security/fake-clients/、/security/free-nodes/、/security/provider-risk/、/security/subscription-risk/、/subscription/、/subscription/application/、/subscription/errors/、/subscription/formats/、/subscription/security/）不进站点地图；/search/ 同时在 robots.txt 中 Disallow。

## 结构化数据

- 全站 WebSite（publisher 为 Person：凯文）；本站不声明自己是任何软件或机场服务的开发者 / 运营者。
- 文章 / 百科：TechArticle 或 Article，author 指向 /author/kelvin/#person；有可见 FAQ 时才输出 FAQPage。
- 客户端：SoftwareApplication 的 author 为真实开发者（GitHub 用户 → Person，组织 / App Store 开发者 → Organization）；App Store 应用的 offers 只用 iTunes Lookup API（美区）返回的标价；不输出 aggregateRating / review。
- 品牌档案：不输出评分或评论标记。

## 剩余警告

- [keywords] /ai/compare/ 正文没有以完整形式出现主关键词「AI工具比较」
- [keywords] /ai/network-issues/ 正文没有以完整形式出现主关键词「AI工具网络问题」
- [keywords] /ai/status/ 正文没有以完整形式出现主关键词「AI服务状态」
- [keywords] /articles/2027-client-checklist/ 的主关键词「2027机场客户端条件」没有以完整形式出现在 Title 或 H1
- [keywords] /articles/client-count-myth/ 的主关键词「机场客户端支持数量」没有以完整形式出现在 Title 或 H1
- [content] 正文相似度偏高（17.6%）：/clients/loon/ ↔ /clients/quantumult-x/
- [content] 可索引页面正文汉字偏少（225）：/contact/
- [content] 可索引页面正文汉字偏少（265）：/releases/archive/
