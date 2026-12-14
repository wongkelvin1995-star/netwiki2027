---
title: Shadowrocket和Clash区别：一款App与一个客户端家族
h1: Shadowrocket 与 Clash 类客户端的区别：分发、平台、配置与维护
description: Shadowrocket和Clash区别不只是界面不同：前者是 App Store 上架的单一商业应用，后者是围绕 Mihomo 等内核形成的开源客户端家族。本文依据 App Store 商品资料与官方 README、文档，对比两者的获取渠道、平台、配置体系、订阅兼容性与维护风险。
category: Shadowrocket 知识
keyword: Shadowrocket和Clash区别
secondary: [小火箭和Clash有什么不同, Clash类客户端, iPhone上的Clash配置]
publishDate: 2026-12-12
updatedDate: 2026-12-14
related: [/clients/shadowrocket/, /clients/clash/, /clients/mihomo/, /clients/stash/]
plan: 24
sources:
  - label: Shadowrocket App Store 商品页（美国区，经 iTunes Lookup 接口读取）
    url: https://apps.apple.com/us/app/shadowrocket/id932747118
  - label: Stash - Rule Based Proxy App Store 商品页（美国区，经 iTunes Lookup 接口读取）
    url: https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349
  - label: MetaCubeX/mihomo 项目 README（GitHub，Meta 分支）
    url: https://github.com/MetaCubeX/mihomo/tree/Meta
  - label: mihomo 官方文档：配置说明（wiki.metacubex.one）
    url: https://wiki.metacubex.one/config/
  - label: clash-verge-rev/clash-verge-rev 项目 README（GitHub）
    url: https://github.com/clash-verge-rev/clash-verge-rev
  - label: zzzgydi/clash-verge 原版仓库（GitHub 显示已归档）
    url: https://github.com/zzzgydi/clash-verge
indexable: false
---

Shadowrocket 和 Clash 的区别，首先在于两者不是同一类东西：Shadowrocket 是 Shadow Launch Technology Limited 在 Apple App Store 上架的一款商业应用；“Clash”如今更像一个客户端家族的统称，原版内核仓库已经无法访问，现有图形客户端大多基于 Mihomo 内核、用 YAML 文件组织配置。因此比较时不宜问“哪个更好”，而应看设备平台、配置方式、订阅兼容性和由谁维护。

## 一个是单一应用，一个是“内核加多个图形客户端”

Shadowrocket 只有一个开发者、一个商品页，版本由 App Store 推送，当前版本见 [Shadowrocket小火箭百科](/clients/shadowrocket/) 的数据面板。

Clash 这边的结构要复杂得多：

- 原版 Clash 内核（Dreamacro/clash）与 Clash for Windows 的 GitHub 仓库，在 2026-12-12 查询时均返回 404。
- [Mihomo](/clients/mihomo/)（MetaCubeX/mihomo）是目前仍在更新的内核，README 的致谢中列有 Dreamacro/clash，许可证为 GPL-3.0。
- 图形客户端是另外的项目。例如 Clash Verge Rev 的 README 写明，它是基于 Tauri 的 Clash Meta 图形界面，内置 Mihomo 内核，并把自己定位为已归档的原版 Clash Verge 的延续。

所以“我在用 Clash”这句话，需要追问到底是哪个图形客户端、哪个内核。家族关系的完整梳理见 [Clash百科](/clients/clash/)。

## Shadowrocket 和 Clash 的区别：逐项对比

| 维度 | Shadowrocket | Clash 类客户端 |
| --- | --- | --- |
| 形态 | 单一 App | 内核（如 Mihomo）加多个独立开发的图形客户端 |
| 获取渠道 | App Store 商品页；各地区商店的上架与价格不同，中国大陆区商店可能无法搜索到 | 各项目的 GitHub Releases 页面 |
| 平台 | 商店设备列表包含 iPhone、iPad 与 Mac | 视具体客户端而定，例如 Clash Verge Rev 的 README 写明支持 Windows、Linux 与 macOS |
| 源代码 | 以商店应用形式分发，本站资料中没有公开源代码仓库的记录 | Mihomo 与 Clash Verge Rev 的 README 均标注 GPL-3.0 |
| 规则写法 | 商品描述列出域名匹配、域名后缀、域名关键字、CIDR IP 段与 GeoIP 等规则条件 | Mihomo 文档按代理、策略组、规则、代理集合、规则集合等部分组织配置 |
| 官方描述中的其他能力 | HTTPS 解密、URL 重写、脚本过滤、DoH/DoT/DoQ 等 | 本地 HTTP/HTTPS/SOCKS 服务、内置 DNS（支持 DoH/DoT 与 fake IP）、RESTful API 等 |

表中每一项都来自 App Store 商品描述、Mihomo 的 README 与文档、Clash Verge Rev 的 README。没有列出的能力不代表不存在，只是这些官方资料没有写明。

## 配置思路：规则条件与策略组

两者都属于“按规则分流”的客户端，但组织方式的侧重点不同。

Shadowrocket 的商品描述强调规则条件本身：按域名、IP 段、GeoIP 等匹配，规则文件可以从 URL 或 iCloud Drive 导入。

Mihomo 文档则把“策略组”（proxy-groups）作为配置的核心层：策略组可以是手动选择、按延迟自动选择、故障转移、负载均衡或链式代理，规则（rules）再把流量指向某个策略组。节点列表还能通过代理集合（proxy-providers）从远程获取，而不必写死在配置里。

这意味着一份为 Clash 类客户端写好的 [YAML配置](/network/yaml/)，结构上并不是为 Shadowrocket 设计的。在 iPhone 上如果希望沿用 Clash 配置，Stash 的商品描述写明适配 Clash Premium 配置，详见 [Stash](/clients/stash/) 词条；这是开发者的自述，本站没有验证。

## 订阅兼容性：品牌说“都支持”，本站未验证

本站资料库收录的 34 家机场品牌，资料里全部写明支持导入 Clash 和小火箭，并且都需要联系客服获取订阅链接。这组说法在本站被记为“品牌称兼容”，已实际验证的记录为 0。

同一品牌提供给 Clash 和 Shadowrocket 的订阅，内容与格式可能不同；能否导入，取决于服务端返回的格式以及客户端当前版本的解析能力。两边的情况分别见 [Clash订阅兼容性](/clients/clash/subscription/) 和 [小火箭订阅兼容性](/clients/shadowrocket/subscription/)。

## 维护与获取渠道：两种不同的风险

两类客户端的风险点并不一样：

- **Clash 类**：项目分散、更替频繁。原版内核与 Clash for Windows 仓库已不可访问，原版 Clash Verge 已归档。网上仍有人转发这些项目的旧安装包，来源无法核对，本站不提供任何替代下载地址。选择时优先确认项目仍在更新。
- **Shadowrocket**：只有一个开发者，获取渠道只有 App Store。风险主要来自非官方渠道，例如他人提供的 Apple 账号或来源不明的安装包。

两种情况的共同原则都是只从原始发布渠道获取，识别方法见 [假冒客户端](/security/fake-clients/)。

## 怎么选：先看设备，再看配置来源

弄清 Shadowrocket 和 Clash 的区别之后，选择顺序可以很简单：

- 只用 iPhone 或 iPad：Shadowrocket 与 Stash 都是常见选项，区别在于你手里的配置更接近哪一种格式。
- 主要在 Windows、macOS、Linux 桌面使用：Clash 类图形客户端更常见，选择时先确认项目的维护状态。
- 多设备混用：先确认服务方提供哪些格式的订阅，再决定各设备用什么客户端，而不是反过来。

无论选哪一类，客户端都只是工具，不包含节点服务；使用时请遵守所在地法律法规与服务条款。

## 资料来源与局限

- Shadowrocket、Stash 的信息来自 2026-12-12 通过 iTunes Lookup 接口读取的美国区 App Store 商品资料；其他地区商店的上架情况与价格可能不同，本文不写价格与版本号。
- Clash 家族信息来自 MetaCubeX/mihomo 的 README（Meta 分支）、mihomo 官方文档的配置说明页、clash-verge-rev 的 README，以及本站通过 GitHub API 读取的仓库状态（404 与归档）。
- 品牌兼容性均为品牌宣称，本站尚无实际验证记录。
- 本文只比较软件形态与公开资料，不评价速度、稳定性或安全性的高低。
