# NetWiki 2027 内容撰写规范（内部，不发布）

适用于 `src/content/wiki/**/*.md`（百科词条）与 `src/content/articles/*.md`（原创研究文章）。写任何一句话之前先读完本文件。

## 1. 站点定位

- 站名：NetWiki 2027 · 网络百科（netwiki2027.wiki），简体中文技术百科。作者编辑署名“凯文”（网络爱好者；行文不用“他/她”，正文一般不需要提作者）。
- 定位：**第三方客户端资料库 + 跨客户端兼容性研究 + 2026–2027 年度机场资料 + 网络与 AI 工具知识**。重点是客户端本身（是什么、谁开发、官方发布渠道、版本怎么查、和内核的关系、订阅格式兼容性、故障类型、安全风险），不是机场推广页。
- 本站不是维基百科，也不是 Clash、v2rayN、Shadowrocket 或任何软件、AI 服务的官方站点；不得暗示授权或隶属关系。
- 今天是 2026-12-12。frontmatter 的 `published` 与 `updated` 一律写 `2026-12-12`。

## 2. 真实性红线（违反即不合格）

1. **不虚构**：软件版本、发布日期、下载地址、功能、开发者、价格、平台支持、兼容性、测速、评分、用户评价、搜索量、排名、跑路事件、AI 模型名称与功能。
2. **正文不写具体版本号和发布日期**。版本信息由页面顶部的数据面板从 `src/data/CLIENT-SOURCES.json` 自动显示（该文件是 2026-12-12 从 GitHub Releases API 与 Apple iTunes Lookup API 读取的真实数据）。需要提到时写“当前正式版见本页版本面板”或链接到对应的版本记录页。历史事实（例如某仓库已删除、已归档）可以写，但必须来自 CLIENT-SOURCES.json 或你实际打开过的原始来源。
3. **功能描述必须有出处**：描述某个客户端 / 内核支持什么功能、协议、平台之前，先用网页工具打开它的官方仓库 README、官方文档或 App Store 页面核对；只写核对到的内容，并把打开过的页面写进 frontmatter `sources`（label + url）。查不到的就不写，或写“官方文档未说明”。不要凭记忆写功能清单。
4. **不写“实测”“亲测”“我们测试了”“长期使用”**：本站作者目前没有可引用的实测资料。
5. **品牌兼容性只按资料表述**（见第 6 节）：品牌说“支持导入 Clash、Shadowrocket”只能写成“品牌称兼容”，不得写成已验证；站长联系品牌客服得到的确认（source-data/compat/contact-confirmations.json）同样只记“品牌称兼容”，并写明依据与日期；不得根据协议名称（VLESS、Shadowsocks 等）推断某客户端可用。
6. 不写“最好 / 最稳 / 第一 / 100% 安全 / 永不跑路 / 官方推荐”之类结论。
7. 不贬低、不影射任何品牌；不使用“诈骗”“卷款”等定性词。
8. 资料缺失就写“暂无资料 / 官方未说明”，不要补全。

## 3. 合规与安全边界

- 只讲概念、原理、选择方法、风险与排错思路；**不写针对特定国家审查系统的规避操作教程**，不写“如何翻过防火墙”式的步骤。涉及网络访问时提醒读者遵守所在地法律法规与服务条款。
- 不提供、不链接：破解版、重新打包的安装包、共享 Apple ID / 账号密码、来源不明的 IPA / APK、网盘分发、免费节点合集、他人的订阅链接。
- 下载相关页面只指向原始发布渠道（GitHub 仓库的 Releases 页、Apple App Store 商品页、项目官方文档站）；外部链接只链接到这些原始来源和权威文档。
- 不提供规避服务商权限限制、破解认证或获取未授权订阅的方法。
- 示例订阅链接一律用 `https://example.com/...` 之类明显虚构的地址；不出现任何真实 token。

## 4. Frontmatter（百科词条）

```yaml
---
url: /clients/v2rayn/                    # 必须与分配给你的 URL 完全一致
title: v2rayN是什么？客户端、内核与订阅兼容性   # 6–40 字，不含站名后缀；页面主关键词放前面
h1: v2rayN 百科：Windows 图形客户端、内核与订阅兼容性  # 全站唯一，与 title 不完全相同
description: 60–160 字，概括本页回答的问题，自然包含主关键词一次
keyword: v2rayN                          # 本页唯一主关键词（见第 7 节）
secondary: [v2rayN是什么, v2rayN客户端]     # 2–5 个辅助词，不得是其他页面的主关键词
section: 客户端百科                        # 客户端百科 / 订阅知识 / 网络百科 / AI工具百科 / 网络安全
breadcrumb: v2rayN                       # 面包屑短名，≤20 字
parent: /clients/                        # 上级页面（可选；子页面填其核心页，如 /clients/v2rayn/）
published: 2026-12-12
updated: 2026-12-12
dataBlock: client-card                   # 由分配表指定，不要自己改
clientId: v2rayn                         # 仅客户端页需要，取 src/data/client-registry.json 的 clientId
related: [/clients/v2rayng/, /network/xray/]   # 3–6 个站内相关页面
sources:
  - label: 2dust/v2rayN 项目 README（GitHub）
    url: https://github.com/2dust/v2rayN
faq:                                     # 按分配数量写；没有分配就写 []
  - q: 问题（以问号结尾）
    a: 40–120 字的直接回答，不重复正文段落原句。
---
```

原创研究文章（`src/content/articles/{id}.md`，URL 为 `/articles/{id}/`）字段：`title`、`h1`（可选）、`description`、`category`（年度机场研究 / Clash 知识 / v2rayN 知识 / Shadowrocket 知识 / 网络技术 / AI 工具）、`keyword`、`secondary`、`publishDate: 2026-12-12`、`updatedDate: 2026-12-12`、`related`、`sources`、`plan`（对应总计划中的编号 1–40）。

## 5. 正文格式

- Markdown；正文只用 `##` 与 `###`，**不写 `#` 一级标题**（H1 由 frontmatter 生成）。每页 4–9 个 `##`。
- **第一段直接回答页面问题**（结论先行，2–3 句），不要用“随着互联网的发展……”这类空泛开头。
- 段落短（2–4 句）；适合时用表格（例如对比表、状态表）和有序 / 无序列表。中文全角标点，数字带单位。
- 篇幅：核心页（/clients/clash/、/clients/v2rayn/、/clients/shadowrocket/、/subscription/）1800–2600 字；其他词条 1000–1800 字；文章 1200–2200 字。以把问题讲清楚为准，不注水。
- 术语首次出现给出英文或全称。代码 / 配置示例用代码块并标注语言（yaml、json、text），示例数据必须明显虚构。
- 结尾写 `## 资料来源与局限`：说明用到了哪些原始来源、哪些是品牌宣称、哪些内容尚无资料、版本信息以数据面板为准。
- 不同页面之间不得复用相同的开头、段落或 FAQ；每页要有自己的分析角度。

## 6. 本站已知数据（可以引用的事实）

### 6.1 客户端来源（src/data/CLIENT-SOURCES.json，2026-12-12 读取）

- 有记录的 GitHub 项目：2dust/v2rayN、2dust/v2rayNG、clash-verge-rev/clash-verge-rev、mihomo-party-org/clash-party（Clash Party）、concord-net/FlClash（原 chen08209/FlClash，GitHub 已转移）、MetaCubeX/mihomo（项目文档站 wiki.metacubex.one）、hiddify/hiddify-app、SagerNet/sing-box、MatsuriDayo/NekoBoxForAndroid（GitHub 显示已归档）、XTLS/Xray-core、v2fly/v2ray-core、zzzgydi/clash-verge（原版 Clash Verge，GitHub 显示已归档）。
- **Dreamacro/clash（原版 Clash 内核）与 Fndroid/clash_for_windows_pkg（Clash for Windows）在 2026-12-12 查询时 GitHub API 返回 404**：仓库已不可访问。本站不提供任何替代下载地址。
- App Store（美国区商店，iTunes Lookup）：Shadowrocket（id932747118，开发者 Shadow Launch Technology Limited）、Stash（id1596063349，Stash Networks Limited）、Surge（id1442620678，当前商品名 Surge 6，Surge Networks Inc.）、Quantumult X（id1443988620，Cross Utility Ltd）、Loon（id1373567447，Loon Lab Limited）。价格、版本、最低系统版本都在数据面板显示，正文不要写死；提醒读者不同地区商店的价格与上架情况可能不同，中国大陆区商店通常无法搜索到这类应用（如要写这一点，请写成“可能无法搜索到”，不要写成绝对结论）。
- v2rayN 的近期发布：GitHub 上同时存在正式版与标记为 Pre-release 的预发布版，两者要区分；不得把预发布版写成最新正式版。
- **GitHub 仓库的 description 字段不可直接引用**（例如 MetaCubeX/mihomo 的 description 与项目无关），以 README 与官方文档为准。

### 6.2 机场品牌兼容性（src/data/providers.json，站长资料库 2026-12-09）

- 资料库共收录 34 家品牌。34 家的品牌资料都写明“支持导入 Clash、小火箭（Shadowrocket）等兼容客户端”，并且订阅链接**需要联系客服获取**（不在用户中心直接显示）；其中灵动云写明“所有套餐都可联系客服获取”，其余写“购买套餐后联系客服”或“需联系客服获取”，未注明套餐限制。
- 没有任何一家品牌资料提到 v2rayN 或 v2rayNG；只有梯子云原文写到“Clash Verge”（未区分原版与 Rev）和 sing-box。
- 本站目前**没有任何一项“已实际验证”**的兼容性记录（verified-tested = 0）。
- 时间线：资料库 2026-11-06 收录的一份通知写明“暂时停止提供第三方客户端订阅链接，推荐官网客户端”；2026-12-09 的品牌资料改为“联系客服获取”。写订阅政策时要说明政策会变化，以品牌最新公告为准。
- 各品牌普遍提供“官方客户端”（账号登录即可连接），部分品牌 iOS 端通过名为 Nextin 的应用登录（以品牌说明为准）。
- 兼容性状态词：verified-tested（已实际验证）、provider-stated（品牌称兼容）、plan-restricted（指定套餐支持）、request-required（需要人工申请）、unsupported（有证据证明暂不支持）、unknown（品牌未提及）。

### 6.3 测速资料（src/data/speedtests.json）

- 只有 6 张品牌方 / 站长提供的整理图（灵动云 2 张、FLYV、暮光加速、隐形人、梯子云各 1 张），均为单次记录、本站未复核。可以作为“单次测速不能代表长期稳定”的例子引用，引用时写“资料库登记的品牌方整理图显示……（本站未复核）”。

## 7. 关键词归属（每个 URL 只承接自己的主关键词）

| 主关键词 | URL |
| --- | --- |
| 2027机场推荐 | / |
| 2026机场推荐 | /annual/2026/ |
| 2027机场排行榜 | /ranking/ |
| 第三方客户端兼容性 | /compatibility/ |
| Clash / Clash是什么 / Clash客户端 | /clients/clash/ |
| Clash下载 | /clients/clash/download/ |
| Clash最新版本 | /clients/clash/releases/ |
| Clash节点 | /clients/clash/nodes/ |
| Clash订阅链接 | /clients/clash/subscription/ |
| Clash故障 / Clash连不上 | /clients/clash/troubleshooting/ |
| Clash Verge Rev | /clients/clash-verge-rev/ |
| Clash Party | /clients/clash-party/ |
| FlClash | /clients/flclash/ |
| Clash Meta / Mihomo | /clients/mihomo/ |
| v2rayN / v2rayN是什么 | /clients/v2rayn/ |
| v2rayN下载 | /clients/v2rayn/download/ |
| v2rayN最新版本 | /clients/v2rayn/releases/ |
| v2rayN订阅链接 | /clients/v2rayn/subscription/ |
| v2rayN故障 | /clients/v2rayn/troubleshooting/ |
| v2rayNG | /clients/v2rayng/ |
| Shadowrocket / 小火箭 | /clients/shadowrocket/ |
| Shadowrocket下载 | /clients/shadowrocket/download/ |
| Shadowrocket最新版本 | /clients/shadowrocket/releases/ |
| 小火箭订阅链接 | /clients/shadowrocket/subscription/ |
| Shadowrocket故障 | /clients/shadowrocket/troubleshooting/ |
| Stash / Surge / Quantumult X / Loon / Hiddify / sing-box / NekoBox | 各自 /clients/{id}/ |
| 第三方导入链接 / 机场订阅链接 | /subscription/ |
| 订阅链接申请 | /subscription/application/ |
| 订阅链接安全 | /subscription/security/ |
| 订阅更新失败 | /subscription/errors/ |
| 订阅格式 | /subscription/formats/ |
| 代理 / DNS / HTTPS / YAML / V2Ray / Xray / 稳定节点 / 网络延迟 / 丢包 / 抖动 / 带宽 / 专线（IPLC、IEPL）/ 原生IP / 住宅IP / 科学上网 / 魔法梯子 | 各自 /network/{id}/ |
| AI工具大全 | /ai/ |
| ChatGPT / Claude / Gemini / DeepSeek / Grok / Perplexity | 各自 /ai/{id}/ |
| AI工具比较 / AI网络问题 / AI服务状态 | /ai/compare/、/ai/network-issues/、/ai/status/ |
| 免费节点风险 / 假冒客户端 / 订阅泄露 / 机场品牌风险 | /security/{id}/ |

- 你的页面只围绕分配给它的主关键词写 title / h1 / description；其他关键词可以在正文自然出现，并链接到它的归属页。
- 主关键词在正文自然出现 3–8 次即可，不堆砌，不写隐藏文字。

## 8. 内部链接

- 只用站内相对链接：`[锚文本](/路径/)`。锚文本优先使用根目录 `SEO-ANCHOR-MAP.json` 中登记的写法或其 variants；登记表里的锚文本只能指向它登记的 URL。
- 每页 5–10 个内部链接；同一目标在正文只链接一次；不要给关键词的每一次出现都加链接；不要链接到自己。
- 允许链接的站内 URL：SEO-ANCHOR-MAP.json 中出现的全部 URL，以及 `/providers/{slug}/`（slug 见 src/data/providers.json，每页最多 3 个品牌链接）、`/annual/2026/`、`/articles/`。
- 外部链接只链接原始来源（GitHub 仓库 / Releases、App Store 商品页、官方文档、官方状态页、RFC 等权威规范），每页 ≤ 6 个；不链接推广链接、网盘、论坛帖子、其他机场推荐博客。
- 不写推广链接、不写优惠码、不写购买引导语句。

## 9. 差异化

本站与站长的其他博客（如客户端教程类、Clash 指南类博客）主题相近。**不要阅读、不要改写这些博客的内容**；本站的角度是“软件档案 + 版本来源 + 兼容性研究 + 概念辨析”，而不是一步步的安装导入教程。客户端页面写“它是什么、和谁是什么关系、从哪里获取、版本如何核对、订阅格式与兼容性、常见故障类型、安全提醒”，不要写成“第一步打开软件，第二步点击……”的图文教程。

## 10. 交付前自检

- [ ] frontmatter 通过上面的字段要求；url 与分配一致；title ≤ 40 字；description 60–160 字
- [ ] 没有一级标题；第一段直接回答问题
- [ ] 正文没有具体版本号 / 发布日期 / App 价格
- [ ] 每个功能描述都能在 `sources` 里的页面中找到
- [ ] 没有“实测 / 亲测 / 最好 / 最稳 / 官方推荐 / 100%”
- [ ] 内部链接 5–10 个，全部在允许列表中；外部链接只指向原始来源
- [ ] 有 `## 资料来源与局限`
- [ ] FAQ 数量符合分配，问题之间不重复，也不与其他页面重复
