# Bing Webmaster Tools 设置指南（BING-WEBMASTER-SETUP）

> 2026-12-12 · 手写报告。

## 状态

- **已完成**：站点地图、robots.txt、IndexNow key 文件、canonical 与结构化数据已在代码中准备好。
- **已核对**：构建产物中 sitemap-index.xml 汇总 7 个分类站点地图。2026-12-12 已设为第一阶段发布，站点地图中共 52 个可索引 URL（全部内容都开放时为 128 个）；audit:seo 检查站点地图与可索引页面一致。
- **已测试**：—
- **未完成**：网站尚未部署；**没有**在 Bing Webmaster Tools 中添加或验证网站，也没有提交过任何站点地图。
- **需要用户授权 / 决定**：以下所有步骤都要在站长自己的 Microsoft 账号中完成。

## 步骤（部署完成后）

1. 确认线上可访问：`https://netwiki2027.wiki/`、`/robots.txt`、`/sitemap-index.xml`、`/b6fc40d5d66e38714e29fa8918a6155e.txt`（IndexNow key）。
2. 打开 Bing Webmaster Tools，添加网站 `https://netwiki2027.wiki/`。
3. 所有权验证，三选一：
   - **DNS（推荐）**：在 Cloudflare DNS 中添加 Bing 给出的 CNAME 记录。
   - **XML 文件**：把 Bing 给出的 `BingSiteAuth.xml` 放进 `public/`，重新部署。
   - **meta 标签**：把 `<meta name="msvalidate.01" content="…">` 加到 `src/layouts/Base.astro` 的 `<head>`，重新部署。
   也可以用“从 Google Search Console 导入”，前提是已在 GSC 验证。
4. 站点地图：提交 `https://netwiki2027.wiki/sitemap-index.xml`（robots.txt 也已声明）。
5. IndexNow：Bing Webmaster 的 IndexNow 页面会显示通过 key 提交的 URL；首次上线后可运行一次
   `npm run indexnow -- --submit --initial`（见 INDEXNOW-REPORT.md）。
6. 设置：
   - 抓取控制：默认即可。
   - URL 参数：/selection/ 的筛选参数与 /search/ 已在 robots.txt 屏蔽，不需要额外设置。
   - 地区与语言：内容为简体中文，`<html lang="zh-CN">`。
7. 第 7 天起按 BING-SEO-TRACKING.md 记录真实数据。

## 注意

- Bing Webmaster 的数据（展示、点击、平均排名）是唯一可信的搜索表现来源；本项目中没有任何搜索量或排名数字，也不应补造。
- 提交站点地图或 IndexNow 只表示通知，不保证收录或排名。
