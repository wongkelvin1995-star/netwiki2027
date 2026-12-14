# SEO 关键词地图（SEO-KEYWORD-MAP）

> 生成：2026-12-14 10:37 UTC · 由 `npm run reports`（scripts/gen-reports.mjs）根据当前数据与审计结果生成，请勿手工修改数字。

## 状态

- **已完成**：SEO-KEYWORD-CLUSTERS.csv 500 个候选关键词（10 个词簇）；每个内容页登记 1 个主关键词（SEO-CONTENT-REGISTRY.json）；内部锚文本登记在 SEO-ANCHOR-MAP.json。
- **已核对**：audit:keywords ERROR 0（检查主关键词唯一、关键词 URL 存在、没有搜索量 / 难度 / 排名列）。
- **已测试**：—
- **未完成**：没有 Bing 搜索量数据；上线后用 Bing Webmaster Tools 的“搜索性能”补充真实展示 / 点击数据，再调整优先级。
- **需要用户授权 / 决定**：验证 Bing Webmaster Tools 所有权需站长操作。

## 说明

- “数据来源”列只有两种：总指令点名 / 作者关键词库，再加“编辑整理候选，无搜索量数据”。CSV 没有搜索量、难度、排名列，也不应补造。
- “关键词竞争风险”指站内多个页面争同一个词的风险（不是搜索引擎竞争度）。

## 词簇

| 词簇 | 关键词数 |
| --- | --- |
| Clash 相关 | 80 |
| v2rayN 及 V2Ray | 65 |
| Shadowrocket 及小火箭 | 65 |
| 2027 机场推荐 | 50 |
| 第三方订阅链接 | 50 |
| 其他客户端 | 40 |
| 网络知识 | 50 |
| AI 工具 | 40 |
| 品牌兼容性 | 40 |
| 安全与常见问题 | 20 |

## P1 核心词 → 主要 URL

| 关键词 | 主要 URL | 搜索意图 | 站内风险 |
| --- | --- | --- | --- |
| Clash | /clients/clash/ | 导航 | 中：另有 2 个页面标题包含该词 |
| Clash下载 | /clients/clash/download/ | 导航 | 低 |
| Clash节点 | /clients/clash/nodes/ | 信息 | 低 |
| Clash Verge Rev | /clients/clash-verge-rev/ | 导航 | 低 |
| v2rayN | /clients/v2rayn/ | 导航 | 中：另有 2 个页面标题包含该词 |
| v2rayN下载 | /clients/v2rayn/download/ | 导航 | 低 |
| Shadowrocket | /clients/shadowrocket/ | 导航 | 中：另有 2 个页面标题包含该词 |
| 小火箭 | /clients/shadowrocket/ | 导航 | 低 |
| Shadowrocket下载 | /clients/shadowrocket/download/ | 导航 | 低 |
| 2027机场推荐 | / | 交易 | 低 |
| 机场推荐2027 | / | 交易 | 低 |
| 2027机场排行榜 | /ranking/ | 比较 | 低 |
| 机场综合排行榜 | /ranking/ | 比较 | 低 |
| 第三方导入链接 | /subscription/ | 信息 | 低 |
| 机场订阅链接 | /subscription/ | 信息 | 低 |
| 稳定节点 | /network/stable-nodes/ | 信息 | 低 |
| AI工具百科 | /ai/ | 信息 | 低 |
| 第三方客户端兼容性 | /compatibility/ | 信息 | 低 |

## 内容页主关键词（3 个可索引内容页）

| 主关键词 | URL | H1 |
| --- | --- | --- |
| Clash | /clients/clash/ | Clash 百科：从原版内核到 Mihomo 与图形客户端 |
| Shadowrocket | /clients/shadowrocket/ | Shadowrocket 小火箭百科：iOS 规则代理工具的来源、定位与安全 |
| v2rayN | /clients/v2rayn/ | v2rayN 百科：跨平台桌面图形客户端、内核与发布渠道 |
