# 资料来源清单（SOURCE-INVENTORY）

> 2026-12-12 · 手写报告。列出本站使用的全部原始资料、来自哪里、怎样使用，以及哪些内容不使用。

## 状态

- **已完成**：所有原始资料集中在 `source-data/`（不进入构建产物，postbuild 会检查 dist 中没有这些文件）。
- **已核对**：客户端版本来自 GitHub REST API 与 Apple iTunes Lookup API（2026-12-12）；AI 工具入口逐个打开核对（2026-12-12）。
- **已测试**：—（没有实际购买、导入或测速）。
- **未完成**：品牌资料只核对到站长资料库这一层，没有逐家回到品牌官网复核。
- **需要用户授权 / 决定**：下面“一”中的资料是从同目录的其他站点项目复制来的，需要站长确认这些资料可以用于 netwiki2027.wiki（尤其是作者资料与测速整理图）。

## 一、站长提供的资料（复制自同一目录下的其他项目）

项目开始时 netwiki2027.wiki 文件夹是空的。以下文件于 2026-12-12 从 `C:\Users\USERR\Desktop\博客\` 下的其他项目复制到 `source-data/`：

| 本站路径 | 来源项目 | 内容 | 用途 |
| --- | --- | --- | --- |
| source-data/brands/brands_a/b/c.json、speed_summary.json、机场资料库_34家_全部已核实_2026-12-09.md | jichanghr.blog | 34 家品牌资料库（2026-12-09）：JSON 为结构化版本，.md 为人工阅读版 | brands_*.json 经 scripts/import-providers.mjs → src/data/providers.json；.md 用于人工核对 |
| source-data/author/AUTHOR_KEVIN.md、EEAT_KEVIN.md、kevin-avatar.png | jichanghr.blog | 作者凯文的资料与头像 | /author/kelvin/、作者卡片（只用已确认项，【待确认】项不上页面） |
| source-data/risk/risk-research.json | jichanghr.blog | 品牌风险研究（带证据等级） | 品牌档案“公开风险记录”，目前只有极连云 1 条 |
| source-data/tests/records.json | jichanghr.blog | 测试记录 | 品牌档案中的单次记录（不计分） |
| source-data/speedtests/全时段宽带节点实测与购买人群指南.md | jichanghr.blog | 测速说明文字 | 只作背景，原文“实测”等措辞不采用 |
| source-data/speedtests/user-2026-12-12/1–6.webp | jichangzh.blog | 6 张测速 / 延迟整理图 | 只转录数字；带其他网站标识的 5 张不转载，只有无标识的 4.webp 以缩放图发布 |
| source-data/brand-logos/*.webp | jichangclient.blog | 22 个品牌 LOGO | 品牌档案与卡片 |
| source-data/client-notes/00_官网客户端说明_2026-11-06.md | jichangclient.blog | 品牌官网客户端说明 | 兼容性“品牌称兼容”的原文依据之一 |

注意：资料库文件名中的“全部已核实”是原作者的写法，本站不把它当作独立核实，页面统一写作“站长资料库（品牌公开资料整理）”。

## 二、自动核对的一手来源

| 来源 | 方式 | 输出 |
| --- | --- | --- |
| GitHub Releases / 仓库元数据（14 个仓库） | REST API，只读；本机运行时使用 `gh auth token`，CI 中使用 Actions 自带的 GITHUB_TOKEN | src/data/CLIENT-SOURCES.json、release-history.json |
| Apple iTunes Lookup API（5 个 App，country=us） | 公开接口 | 同上 |
| Mihomo 许可证 | 人工核对 Meta 分支 LICENSE（默认分支 main 与内核无关） | client-registry.json 中 licenseOverride |

## 三、写作时引用的公开页面

每个百科词条与研究文章的 frontmatter `sources` 列出引用的官方文档、RFC、MDN、项目 README / Wiki、App Store 商品页、AI 服务官方页面等，并在页面底部“资料来源”中展示。引用日期为 2026-12-12。部分页面因对方拦截脚本请求未能直接读取（Cloudflare Learning Center 返回 403；web.archive.org 无法访问，因此品牌风险页没有引用存档）。

## 四、明确不使用的资料

- 来源不明的“中文官网”、镜像站、网盘、重新打包的安装包。
- 任何私人订阅链接、Token、账号密码（本站不收集，也不提供提交入口）。
- 没有来源的跑路传闻、用户评价、搜索量与排名数据。
- 其他网站的带标识图片（只转录数字并注明出处性质）。
