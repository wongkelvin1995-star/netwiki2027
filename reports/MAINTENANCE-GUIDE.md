# 维护指南（MAINTENANCE-GUIDE）

> 2026-12-12 · 手写报告。

## 状态

- **已完成**：所有维护操作都有对应命令；数据与页面分离，版本号、价格、兼容性只在数据文件中修改。
- **已核对**：下列命令均在本机运行过（2026-12-12）。
- **已测试**：—
- **未完成**：GitHub Actions 每日任务尚未在线运行。
- **需要用户授权 / 决定**：内容审阅与商业关系确认由站长负责。

## 常用命令

| 命令 | 作用 |
| --- | --- |
| `npm run dev` | 本地开发预览 |
| `npm run build` | 导入品牌资料 → Astro 构建 → postbuild（站点地图、URL / 内容登记表、构建闸门检查） |
| `npm run check:clients` | 核对 GitHub / App Store 版本（需联网；本机可先设置 `GITHUB_TOKEN` 提高限额） |
| `npm run audit` | 重新生成关键词表并运行 9 项审计 |
| `npm run audit:seo` 等 | 单项审计：seo / keywords / anchors / content / clients / releases / providers / compatibility / links |
| `npm run check:content` | Markdown frontmatter、禁用措辞、正文版本号、外链白名单 |
| `npm run test:mobile` | 9 个宽度 × 14 个页面的布局检查（需本机 Chrome 或 Edge） |
| `npm run test:perf` | Lighthouse 移动端 + 桌面端（需本机 Chrome 或 Edge） |
| `npm run reports` | 根据当前数据与测试结果重新生成 reports/ 中的数据型报告 |
| `npm run indexnow` | IndexNow 演练；加 `-- --submit` 才真正提交 |
| `npm run images` | 重新生成 LOGO、头像与 OG 图片 |

## 周期任务

| 频率 | 任务 |
| --- | --- |
| 每日（自动） | check-clients 工作流核对版本；有变化才提交、部署、通知 |
| 每周 | 查看 Bing Webmaster 的抓取错误与索引覆盖；`npm run audit` 无 ERROR |
| 每月 | 复核品牌套餐价格与订阅政策（更新站长资料库 → `npm run build`）；检查 /releases/ 中“仓库不可访问 / 已归档”的项目 |
| 每季度 | 复核 AI 工具官方入口与状态页（src/data/ai-tools.json）；更新研究文章；按 BING-SEO-TRACKING 的数据调整页面 |
| 每年 | 年度档案：2026 档案保持不变；2027 年度只用 2027 年真实产生的记录 |

## 常见维护操作

**更新品牌资料**：替换 `source-data/brands/brands_a.json`、`brands_b.json`、`brands_c.json`（资料库的结构化版本；同目录的 .md 是人工阅读版）→ 修改 `scripts/import-providers.mjs` 中的 `DATA_DATE` → `npm run build` → `npm run audit`。缺失字段变化会自动改变 noindex 状态。

**新增客户端**：在 `src/data/client-registry.json` 登记（只能是 GitHub 仓库或 App Store 商品页）→ `npm run check:clients` → 新建 Markdown 页（frontmatter `clientId` 指向登记 id，版本号不要写进正文）→ 在 SEO-ANCHOR-MAP.json 与 scripts/build-keywords.mjs 登记关键词 → `npm run build && npm run audit`。

**新增百科或文章**：先在 SEO-KEYWORD-CLUSTERS.csv / SEO-CONTENT-REGISTRY.json 中确认没有页面已经覆盖同一意图；能合并就合并。frontmatter 必须写 keyword（全站唯一）、sources、published / updated。新页面先加 `reviewed: false`，凯文审阅后删除。

**记录实际验证**：只有在注明日期、设备、客户端版本并实际导入成功后，才能把兼容性状态改为 `verified-tested`，并附记录（audit:compatibility 会检查）。

**仓库被删除或改名**：check-clients 会把状态改为 not-found / 迁移后的地址；页面显示“仓库已不可访问，本站不提供替代下载”。不要换成镜像或网盘链接。

## 红线

- 不手写或预测版本号、价格、测速、评分、排名、搜索量。
- 不收集、不展示任何私人订阅链接、Token、账号密码。
- 不提供破解、来源不明的安装包、共享 Apple ID、规避服务商权限的方法。
- 不与其他站点建立互链网络，不做门页或近似站点。
