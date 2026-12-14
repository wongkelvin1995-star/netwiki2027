# 部署指南（DEPLOYMENT-GUIDE）

> 2026-12-12 · 手写报告。目标：Cloudflare Pages，域名 netwiki2027.wiki。

## 状态

- **已完成**：静态站点可完整构建（`npm run build` → `dist/`，138 个 HTML）；`public/_headers`（安全响应头与缓存）；GitHub Actions：`ci.yml`（构建 + 审计）、`check-clients.yml`（每日版本核对，可选部署与 IndexNow）。
- **已核对**：本机构建、9 项审计（ERROR 0）、移动端 126 次检查、Lighthouse 16 次均通过（见各报告）。
- **已测试**：只在本机测试；**没有部署过**，`_headers` 与 GitHub Actions 工作流没有在线上运行过。
- **未完成**：Git 仓库尚未建立（项目文件夹不是 Git 仓库）；域名 DNS、Cloudflare Pages 项目、Bing Webmaster 都未设置。
- **需要用户授权 / 决定**：见下方“上线前必须完成”。

## 上线前必须完成（站长）

1. **凯文审阅全部正文**。全部百科与文章由 AI 协助起草；按作者资料，未经审阅的自动生成内容不得发布。可以分阶段：审阅完一批，就让那一批开放索引（见“分阶段发布”）。
2. **确认资料可用**：source-data 中的资料复制自 jichanghr.blog、jichangzh.blog、jichangclient.blog 三个项目（见 SOURCE-INVENTORY.md），确认可以用于本站。
3. **确认商业关系**：/disclosure/ 中写明的推广链接关系是否完整准确。
4. **仓库设为私有**。`source-data/author/*.md` 已加入 .gitignore；其他 source-data 文件构建需要，会进入仓库。

## 一、建立仓库

```powershell
git init; git add .; git commit -m "NetWiki 2027 initial build"
```

推送到 GitHub 的**私有**仓库（main 分支）。

## 二、Cloudflare Pages（Git 集成，推荐）

1. Cloudflare 控制台 → Workers & Pages → 创建 → Pages → 连接 Git → 选择仓库。
2. 构建设置：
   - 框架预设：Astro（或“无”）
   - 构建命令：`npm run build`
   - 输出目录：`dist`
   - 环境变量：`NODE_VERSION = 22`
3. 自定义域：添加 `netwiki2027.wiki`（以及 `www.netwiki2027.wiki` → 301 到裸域）。
4. SSL/TLS：Full (strict)；开启“始终使用 HTTPS”。
5. 部署后检查：
   - `https://netwiki2027.wiki/robots.txt`、`/sitemap-index.xml`、`/b6fc40d5d66e38714e29fa8918a6155e.txt` 返回 200；
   - 随便打开一个不存在的地址返回 404 页面；
   - 浏览器开发者工具中响应头包含 `Content-Security-Policy`、`X-Content-Type-Options`，页面无报错。

构建不访问外网：版本数据使用仓库中已提交的 `src/data/CLIENT-SOURCES.json`。

## 三、GitHub Actions（可选）

- `ci.yml`：每次推送构建并审计，审计 ERROR 会让检查失败。
- `check-clients.yml`：每日 01:17 UTC 核对版本；只有版本真实变化时才提交数据。若使用 Git 集成，推送提交会自动触发 Cloudflare 部署。
  - 若想由工作流直接部署并提交 IndexNow：在仓库 Secrets 中设置 `CLOUDFLARE_API_TOKEN`、`CLOUDFLARE_ACCOUNT_ID`，在 Variables 中设置 `CF_PAGES_PROJECT` 与 `INDEXNOW_ENABLED=true`。
  - 仓库 Settings → Actions → Workflow permissions 需允许写入（工作流要提交数据文件）。

## 四、分阶段发布（总指令 §36）

**当前：第一阶段（2026-12-12 设定）**。76 个 Markdown 页面的 frontmatter 已写入 `indexable: false`，只有 Clash、v2rayN、Shadowrocket 三个中心页开放索引；加上由数据生成的页面，可索引 URL 共 52 个（全部开放时 128 个）。

所有页面都会构建并可访问；“是否进入索引”按阶段控制：

| 阶段 | 内容 | 控制方式 |
| --- | --- | --- |
| 1 | 首页、2026 年度档案、Clash / v2rayN / Shadowrocket 中心页、品牌目录、兼容性表、编辑政策 | 数据页始终可索引；中心页由 set-phase 控制 |
| 2 | 品牌档案、客户端子专题、版本资讯、订阅百科、网络知识、网络安全 | 品牌档案按资料完整度自动（缺失 ≥ 6 项 noindex）；Markdown 页由 set-phase 控制 |
| 3 | AI 工具百科、研究文章 | set-phase 控制 |

```powershell
node scripts/set-phase.mjs --phase=1 --write
```

运行后再 `npm run build` 并部署：阶段外的 Markdown 页面变为 noindex，并退出站点地图与 RSS。进入下一阶段时把 `--phase` 改为 2、3。某一页尚未审阅时，可在其 frontmatter 加 `reviewed: false`，它会在任何阶段都保持 noindex。

## 五、上线后

1. Bing Webmaster Tools：见 BING-WEBMASTER-SETUP.md。
2. IndexNow 首次提交：`npm run indexnow -- --submit --initial`（只在首次上线时运行一次；分阶段发布时，每开放一个阶段运行一次 `npm run indexnow -- --submit`，脚本会自动只提交新变为可索引的 URL）。
3. 第 7 天开始记录 BING-SEO-TRACKING.md。
