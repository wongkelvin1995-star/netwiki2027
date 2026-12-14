# 关键词内部竞争报告（SEO-CANNIBALIZATION-REPORT）

> 2026-12-12 · 手写报告。数据来自 SEO-KEYWORD-CLUSTERS.csv、SEO-CONTENT-REGISTRY.json、SEO-ANCHOR-MAP.json 与 audit:keywords / audit:anchors。

## 状态

- **已完成**：每个内容页只登记一个主关键词，且全站唯一；500 个候选关键词各自只有一个主要 URL；内部锚文本登记表规定核心锚文本只能指向登记的 URL。
- **已核对**：audit:keywords 与 audit:anchors 均为 ERROR 0。CSV 中没有“高”风险行。
- **已测试**：—
- **未完成**：没有 Bing 真实展示数据，无法确认搜索引擎实际把哪个页面当作某个词的结果；上线后用 Bing Webmaster Tools 的“搜索性能”复查。
- **需要用户授权 / 决定**：—

## 防互抢机制

1. **主关键词唯一**：SEO-CONTENT-REGISTRY.json 中每个 URL 一个 keyword，audit:keywords 检查重复。
2. **一个意图一个页面**：40 个研究文章选题中，23 个与已有页面意图重复，合并进对应页面，没有另开文章（见下表）；1 个（#40 2027 观察计划）因为没有真实资料而延后。
3. **三个客户端中心各自独立**：Clash（/clients/clash/）、v2rayN（/clients/v2rayn/）、Shadowrocket（/clients/shadowrocket/）各有自己的下载、版本、订阅、故障子页，子页标题使用“Clash下载”“v2rayN订阅”等长尾词，不再使用裸核心词作主关键词。
4. **锚文本**：SEO-ANCHOR-MAP.json 的 primary 锚文本只能链接到登记 URL；同一页面对同一目标重复链接 > 3 次会报警告。
5. **参数 URL 不索引**：/selection/ 的筛选参数与 /search/?q= 在 robots.txt 中屏蔽，canonical 指向无参数地址。

## “中”风险的 8 个词（已接受）

“中”表示另有 ≥ 2 个可索引页面的标题包含这个词。这 8 个都是核心产品名，子页面标题自然包含它们，不是另立页面去争同一个词：

| 关键词 | 主要 URL | 标题含该词的其他页面 | 处理 |
| --- | --- | --- | --- |
| Clash | /clients/clash/ | 13（Clash下载、Clash节点、Clash Verge Rev 等） | 子页主关键词都是长尾；子页链接回中心页的锚文本为“Clash百科” |
| v2rayN | /clients/v2rayn/ | 9（含 v2rayNG 与 v2rayN 子页） | 同上 |
| V2Ray | /network/v2ray/ | 11（多数是因为“v2rayN”字符串包含“V2Ray”） | 属于字符串重叠，非意图重叠 |
| Shadowrocket | /clients/shadowrocket/ | 6 | 同 Clash |
| Mihomo | /clients/mihomo/ | 3（Clash 相关页提到 Mihomo 内核） | 同上 |
| 第三方客户端 | /clients/ | 5 | 研究文章讨论不同问题（数量迷思、与专属客户端的区别） |
| sing-box | /clients/sing-box/ | 2 | 同上 |
| 网络百科 | /network/ | 2（首页与站点名） | 站点名本身含“网络百科”，无法避免 |

## 合并而未单独发表的选题

| # | 选题 | 合并到 |
| --- | --- | --- |
| 3 | 年度机场综合评分应该如何计算？ | /assessment/ |
| 6 | 机场订阅权限为何存在套餐差异？ | /subscription/application/ |
| 9 | Clash、Clash Meta 与 Mihomo 之间的区别 | /clients/mihomo/ |
| 10 | Clash Verge Rev 的软件架构与功能研究 | /clients/clash-verge-rev/ |
| 12 | Clash 节点与订阅配置是什么关系？ | /clients/clash/nodes/ |
| 13 | YAML 配置格式的基础知识 | /network/yaml/ |
| 14 | Clash 软件版本更新需要注意哪些问题？ | /clients/clash/releases/ |
| 15 | 如何识别来源不明的 Clash 安装包？ | /security/fake-clients/ |
| 16 | Clash 客户端常见故障类型与安全知识 | /clients/clash/troubleshooting/ |
| 17、21 | v2rayN 是什么 / 支持的平台 | /clients/v2rayn/ |
| 20 | v2rayN 不同软件版本的兼容性知识 | /clients/v2rayn/releases/ |
| 23 | Shadowrocket 小火箭的功能与软件定位 | /clients/shadowrocket/ |
| 26 | Shadowrocket 软件价格与版本资料如何核查？ | /clients/shadowrocket/download/ |
| 28 | 如何保护小火箭相关账户及订阅凭据？ | /subscription/security/ |
| 29 | DNS 是什么？ | /network/dns/ |
| 31 | IPLC 与 IEPL 线路的基本概念 | /network/dedicated-lines/ |
| 33 | HTTPS 与网络代理之间的关系 | /network/https/ |
| 34 | 为什么单次测速不能证明长期网络稳定性？ | /articles/single-test-vs-stability/（与 #8 同一篇） |
| 35 | ChatGPT、Claude 与 Gemini 的功能定位比较 | /ai/compare/ |
| 36 | DeepSeek 与其他 AI 工具有哪些实际区别？ | /ai/deepseek/ |
| 37 | AI 工具出现网络异常时如何区分服务故障？ | /ai/network-issues/ |
| 38 | AI 工具的官方服务状态应该如何查询？ | /ai/status/ |

## 剩余提醒（WARN，不阻止上线）

- 3 个 AI 页面（/ai/compare/、/ai/network-issues/、/ai/status/）的正文没有以完整形式出现主关键词；属于短语型关键词，建议凯文审阅时自然地补一次，不要硬塞。
- 2 篇研究文章（/articles/2027-client-checklist/、/articles/client-count-myth/）的主关键词没有以完整形式出现在 Title 或 H1；标题已表达同一意图，可在审阅时决定是否调整。
- 产品名页面（Clash、Gemini 等）主关键词出现频率高，是主题本身导致的；没有隐藏文字或堆砌列表。
