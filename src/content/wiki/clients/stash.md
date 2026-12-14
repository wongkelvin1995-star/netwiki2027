---
url: /clients/stash/
title: "Stash是什么？iOS 规则代理客户端资料"
h1: "Stash 百科：App Store 规则代理应用的功能、Clash 配置适配与获取渠道"
description: "Stash 是 Stash Networks Limited 在 App Store 发售的规则代理应用，商品名为 Stash - Rule Based Proxy。本页依据商品页说明它宣称的 Clash 配置适配、主要功能、隐私标签、设备与价格信息的查看方式，以及机场品牌资料中的兼容性状态。"
keyword: Stash
secondary: [Stash是什么, Stash Rule Based Proxy, Stash客户端]
section: 客户端百科
breadcrumb: Stash
parent: /clients/shadowrocket/
published: 2026-12-12
updated: 2026-12-14
dataBlock: client-card
clientId: stash
related: [/clients/shadowrocket/, /clients/surge/, /clients/clash/, /compatibility/, /network/yaml/]
sources:
  - label: "Stash - Rule Based Proxy App Store 商品页（美国区，含描述、版本历史、隐私标签、兼容性）"
    url: https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349
  - label: "iTunes Lookup 接口：Stash（id1596063349，美国区）"
    url: https://itunes.apple.com/lookup?id=1596063349&country=us
  - label: "NetWiki 站长资料库 src/data/providers.json（2026-12-09 品牌资料整理）"
faq: []
indexable: false
---

Stash 是 Stash Networks Limited 在 Apple App Store 发售的规则代理（Rule Based Proxy）应用，商品名为“Stash - Rule Based Proxy”，副标题为“Simple & Powerful Network Tool”。商品描述把“完整适配 Clash Premium 配置”作为核心卖点，也就是说它读取的是 Clash 风格的配置文件。描述中的功能都围绕“把流量转发到代理服务器”展开，没有提到附带任何服务器或线路，所以它和 [Shadowrocket小火箭百科](/clients/shadowrocket/) 里介绍的应用一样，属于客户端。

## 商品页上的基本信息

以下信息摘自 [Stash 的 App Store 商品页](https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349)与 iTunes Lookup 接口（2026-12-12 核对）：

| 项目 | 商品页 / iTunes Lookup 显示 |
| --- | --- |
| 商品名 | Stash - Rule Based Proxy |
| 开发者 / 销售方 | 开发者栏为 STASH NETWORKS LIMITED，销售方为 Stash Networks Limited |
| 类别 | 工具（Utilities），Lookup 同时列出开发者工具类 |
| 收费形式 | 付费下载，商品页未列出 App 内购买项目；价格见数据面板 |
| 家庭共享 | 支持，最多六名家庭成员 |
| 支持设备 | Lookup 设备字段为 iPhone、iPad、iPod touch；商品页兼容性一栏另列出 Mac（要求搭载 Apple M1 或更新芯片）等条目 |
| 开发者网站 | 商品页只给出隐私政策链接，没有列出“开发者网站” |

版本号、上架时间、价格与最低系统版本都在本页数据面板中显示（美国区商店，2026-12-12 读取）。不同地区商店的价格与上架情况可能不同，在中国大陆区商店中可能无法搜索到这类应用。由于商品页没有链接开发者网站，本页只以商品页和 iTunes Lookup 为资料来源。

## “适配 Clash 配置”意味着什么

商品描述原文称完整适配 Clash Premium 配置，并提到支持规则集（Rule Set）和覆写（Override，用来覆盖当前配置文件中的部分设置）。这意味着为 Clash 系客户端编写的配置，原则上可以作为 Stash 的输入；Clash 配置的来龙去脉见 [Clash百科](/clients/clash/)，配置文件所用的格式见 [YAML配置](/network/yaml/)。

不过“适配”的范围由开发者自己定义。近期更新说明仍在陆续加入新的配置项，例如为不同代理服务器主机名指定 DNS 服务器的 proxy-server-nameserver-policy 字段，以及规则编辑器中的 REJECT-NO-DROP、REJECT-TINYGIF 策略。可见兼容程度会随版本变化，同一份配置在不同版本上的表现不能一概而论。

另外，商品描述开头有一句自我评价式的宣传语，那是开发者的说法，本站不转述为结论。

## 商品描述列出的功能

| 类别 | 商品描述提到的内容 |
| --- | --- |
| 流量处理 | 处理 TCP、UDP、ICMP 流量并转发到代理服务器；支持多种代理协议 |
| 规则分流 | 按域名、IP-CIDR、User-Agent 把流量导向不同出口；支持规则集与按 Wi-Fi 名称（SSID）切换的策略组 |
| DNS | 支持基于 TCP、TLS、HTTPS 的 DNS 查询；内置带主机名映射的 DNS 服务器 |
| 请求查看 | 原生界面的仪表盘，显示 HTTP、HTTPS、TCP 请求 |
| 请求改写 | 用 JavaScript 改写 HTTP(S) 请求；URL 重写；通过中间人（MitM）方式解密 HTTPS |
| 其他 | 完整 IPv6 支持；按需连接（On-Demand）；用 Override 覆盖配置中的部分设置 |

描述中的“支持多种代理协议”没有给出完整清单。版本历史里零散提到 AnyTLS、Hysteria2、VLESS、MASQUE 等协议相关的改动，但本站不据此整理“支持协议表”，以免把更新说明里的个别条目误读为完整能力。

## 近期更新说明里的变化

近期更新说明（开发者自述）提到的新功能包括：首页流量统计卡片、HTTP 抓包及导出 HAR 文件、智能策略组、Tailscale 通过中继节点连接、更多代理支持 TLS 加密客户端问候（ECH），以及在“外部访问”下新增 MCP 服务开关。改进项中提到扩展了二维码导入和远程代理集（remote proxy sets）的格式兼容性；修复项中提到，在 GLOBAL 模式下所选策略不可用时流量可能意外直连的问题已被修正。

版本历史中还出现过“从订阅中正确读取证书指纹”“订阅链接中的 ?ed= 标记”等表述，说明 Stash 能够处理订阅链接；但具体支持哪些订阅格式，商品页没有完整说明，各类格式的差别可参考[订阅格式](/subscription/formats/)。

## 隐私标签与安全提醒

商品页的隐私标签为“与你不关联的数据（Data Not Linked to You）”，列出可能出于分析目的收集的诊断类数据（崩溃数据、性能数据）。这是开发者的自我申报，Apple 页面注明该信息未经 Apple 验证。

使用 MitM 解密 HTTPS 时，设备需要信任一张由应用生成的证书，应只在调试时按域名开启。获取渠道只认 App Store 商品页；自称“免费版”“共用账号下载”的渠道，风险识别方法见[假冒客户端](/security/fake-clients/)。

## 与机场订阅的兼容性

本站资料库收录的 34 家品牌，资料里写的是“支持导入 Clash、小火箭（Shadowrocket）等兼容客户端”，没有一家点名 Stash。按本站规则，不从“支持 Clash”推断“支持 Stash”，因此 Stash 的品牌兼容状态统一记为 unknown（品牌未提及）。逐家情况见[客户端兼容性表](/compatibility/)。兼容性表“其他客户端”一栏的“品牌称兼容”来自站长转告（2026-12-14），品牌没有列出具体软件，不能据此认定 Stash 可用。

同在 App Store 上的同类应用中，[Surge](/clients/surge/) 采用内购授权模式，[Loon](/clients/loon/) 侧重网络调试，可按各自词条对照了解。

## 资料来源与局限

本页信息来自 Stash 的 App Store 美国区商品页（描述、版本历史、隐私标签、兼容性）与 iTunes Lookup 接口，全部属于开发者或商店公开资料，本站没有对任何功能做过验证。商品页未链接开发者网站，因此没有引用其他官方文档；完整协议列表与订阅格式清单，官方资料（商品页）未说明。版本、价格、最低系统版本以本页数据面板为准。
