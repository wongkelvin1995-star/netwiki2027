# NetWiki 2027 开发说明

第三方网络客户端资料库（Clash、v2rayN、Shadowrocket 三个独立知识中心）、跨客户端兼容性研究、年度机场资料、软件版本资讯、网络技术与 AI 工具百科。Astro 静态站点，部署到 Cloudflare Pages。

> **上线前**：全部正文由 AI 协助起草，必须经作者凯文审阅定稿后才能发布。见 [PROJECT-AUDIT](../reports/PROJECT-AUDIT.md)。
>
> **当前发布阶段：第一阶段**（2026-12-12）。百科与文章中只有 Clash、v2rayN、Shadowrocket 三个中心页开放索引，其余 76 页为 noindex。进入下一阶段：`node scripts/set-phase.mjs --phase=2 --write`，然后 `npm run build`。

## 快速开始

```powershell
npm install
```

```powershell
npm run build
```

```powershell
npm run audit
```

需要 Node.js 22 或更高版本。`npm run test:mobile` 与 `npm run test:perf` 需要本机安装 Chrome 或 Edge（或设置 `CHROME_PATH`）。

## 目录

| 路径 | 内容 |
| --- | --- |
| `src/content/wiki/` | 百科词条（Markdown，URL 由 frontmatter 的 `url` 决定） |
| `src/content/articles/` | 研究文章 → `/articles/{文件名}/` |
| `src/data/` | 数据：品牌（providers.json，由脚本生成）、客户端登记与版本、编辑推荐、测速整理、AI 工具、文章规划 |
| `src/pages/` | 数据驱动页面（首页、品牌、兼容性、筛选、价格、版本、政策页等） |
| `source-data/` | 原始资料（不发布；作者资料 .md 不进入 Git） |
| `scripts/` | 导入、构建后处理、审计、测试、IndexNow、报告生成 |
| `reports/` | 交付报告 |
| `SEO-*.csv / .json` | 关键词表、锚文本表、URL 登记表、内容登记表 |
| `.github/workflows/` | CI 审计与每日版本核对 |

## 命令

完整列表见 reports/MAINTENANCE-GUIDE.md。

| 命令 | 作用 |
| --- | --- |
| `npm run build` | 导入品牌资料 → 构建 → 站点地图与登记表 |
| `npm run check:clients` | 从 GitHub / App Store 核对客户端版本 |
| `npm run audit` | 9 项审计（seo、keywords、anchors、content、clients、releases、providers、compatibility、links） |
| `npm run test:mobile` / `npm run test:perf` | 多宽度布局测试 / Lighthouse |
| `npm run reports` | 生成数据型报告 |
| `npm run readme` | 根据网站数据重新生成仓库首页 README.md（先运行 `npm run build`，简介取自构建结果） |
| `npm run indexnow` | IndexNow 演练（加 `-- --submit` 才提交） |
| `node scripts/set-phase.mjs --phase=N` | 分阶段发布：设置 Markdown 页是否可索引 |

## 报告

| 报告 | 说明 |
| --- | --- |
| [PROJECT-AUDIT](../reports/PROJECT-AUDIT.md) | 总审计、禁止事项自查、100 分内部验收、待办 |
| [SOURCE-INVENTORY](../reports/SOURCE-INVENTORY.md) | 资料来源清单 |
| [PROVIDER-DATA-AUDIT](../reports/PROVIDER-DATA-AUDIT.md) | 34 家品牌资料审计 |
| [CLIENT-SOURCE-REGISTRY](../reports/CLIENT-SOURCE-REGISTRY.md) | 客户端原始渠道登记 |
| [CLIENT-VERSION-AUDIT](../reports/CLIENT-VERSION-AUDIT.md) | 版本与历史事件 |
| [CLIENT-COMPATIBILITY-AUDIT](../reports/CLIENT-COMPATIBILITY-AUDIT.md) | 兼容性状态分布 |
| [DATA-MISSING-REPORT](../reports/DATA-MISSING-REPORT.md) | 缺失资料清单 |
| [ANNUAL-ASSESSMENT-METHODOLOGY](../reports/ANNUAL-ASSESSMENT-METHODOLOGY.md) | 年度评价方法 |
| [SEO-KEYWORD-MAP](../reports/SEO-KEYWORD-MAP.md) | 关键词地图 |
| [SEO-CANNIBALIZATION-REPORT](../reports/SEO-CANNIBALIZATION-REPORT.md) | 站内关键词竞争 |
| [AI-TOOLS-SOURCE-AUDIT](../reports/AI-TOOLS-SOURCE-AUDIT.md) | AI 工具来源 |
| [CONTENT-QUALITY-REPORT](../reports/CONTENT-QUALITY-REPORT.md) | 内容质量 |
| [MOBILE-UI-AUDIT](../reports/MOBILE-UI-AUDIT.md) | 移动端测试记录 |
| [PERFORMANCE-REPORT](../reports/PERFORMANCE-REPORT.md) | Lighthouse 记录 |
| [BING-WEBMASTER-SETUP](../reports/BING-WEBMASTER-SETUP.md) | Bing Webmaster 设置 |
| [INDEXNOW-REPORT](../reports/INDEXNOW-REPORT.md) | IndexNow 机制与提交记录 |
| [BING-SEO-TRACKING](../reports/BING-SEO-TRACKING.md) | 15 个关键词监测表 |
| [FINAL-SEO-AUDIT-REPORT](../reports/FINAL-SEO-AUDIT-REPORT.md) | 最终 SEO 审计 |
| [DEPLOYMENT-GUIDE](../reports/DEPLOYMENT-GUIDE.md) | 部署与分阶段发布 |
| [MAINTENANCE-GUIDE](../reports/MAINTENANCE-GUIDE.md) | 日常维护 |

SEO 数据文件：[SEO-KEYWORD-CLUSTERS.csv](../SEO-KEYWORD-CLUSTERS.csv)、[SEO-ANCHOR-MAP.json](../SEO-ANCHOR-MAP.json)、[SEO-URL-REGISTRY.json](../SEO-URL-REGISTRY.json)、[SEO-CONTENT-REGISTRY.json](../SEO-CONTENT-REGISTRY.json)。
