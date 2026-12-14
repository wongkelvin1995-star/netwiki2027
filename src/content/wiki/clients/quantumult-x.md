---
url: /clients/quantumult-x/
title: "Quantumult X是什么？iOS 网络工具资料"
h1: "Quantumult X 百科：Cross Utility 出品的 iOS 网络工具档案"
description: "Quantumult X 是 Cross Utility Ltd 在 App Store 发售的付费网络工具。本页依据商品页与官网说明它为网页开发者和自定义代理用户提供的功能、商品描述中列出的协议范围、配置文件的组织方式、隐私标签，以及机场品牌资料中的兼容性状态。"
keyword: Quantumult X
secondary: [Quantumult X是什么, Quantumult X客户端, Quantumult X配置]
section: 客户端百科
breadcrumb: Quantumult X
parent: /clients/shadowrocket/
published: 2026-12-12
updated: 2026-12-14
dataBlock: client-card
clientId: quantumult-x
related: [/clients/shadowrocket/, /clients/loon/, /clients/surge/, /compatibility/, /network/https/]
sources:
  - label: "Quantumult X App Store 商品页（美国区，含描述、What's New、隐私标签、兼容性）"
    url: https://apps.apple.com/us/app/quantumult-x/id1443988620
  - label: "iTunes Lookup 接口：Quantumult X（id1443988620，美国区）"
    url: https://itunes.apple.com/lookup?id=1443988620&country=us
  - label: "Quantumult X 官网（由 App Store 商品页链接）"
    url: https://quantumult.app/x/
  - label: "NetWiki 站长资料库 src/data/providers.json（2026-12-09 品牌资料整理）"
faq: []
indexable: false
---

Quantumult X 是 Cross Utility Ltd 在 Apple App Store 发售的付费网络工具，商品页副标题为“A Powerful Network Tool”。商品描述把目标用户分成两类：需要调试 HTTP 请求的网页开发者，以及需要自定义代理的用户。它和 [Shadowrocket小火箭百科](/clients/shadowrocket/) 介绍的应用一样，是运行在设备上的客户端，商品描述没有提到附带任何服务器。

## 商品页与官网上的基本信息

以下信息摘自 [Quantumult X 的 App Store 商品页](https://apps.apple.com/us/app/quantumult-x/id1443988620)、iTunes Lookup 接口与官网（2026-12-12 核对）：

| 项目 | 显示内容 |
| --- | --- |
| 商品名 / 副标题 | Quantumult X / A Powerful Network Tool |
| 开发者 / 销售方 | Cross Utility Ltd |
| 类别 | 工具（Utilities），Lookup 同时列出开发者工具类 |
| 收费形式 | 付费下载，商品页未列出 App 内购买项目；价格见数据面板 |
| 家庭共享 | 支持，最多六名家庭成员 |
| 支持设备 | Lookup 设备字段为 iPhone、iPad、iPod touch、Mac |
| 界面语言 | 英文、简体中文、繁体中文 |
| 官网 | quantumult.app/x，页面只有一句介绍、App Store 下载徽章、Twitter 账号、反馈邮箱与隐私政策 |

商品描述开头说明，Quantumult X 是把 Quantumult “从零重写”后的产品，并加入了许多新功能；本页只讨论 Quantumult X 本身。版本、价格与最低系统版本见本页数据面板；不同地区商店的价格与上架情况可能不同，在中国大陆区商店中可能无法搜索到这类应用。

## 面向网页开发者的功能

商品描述为开发者列出的四项功能，都需要在设置中先开启对应开关：

- **HTTP 活动记录**：记录完整的 HTTP 请求与响应，包括正文（需开启 HTTP 调试）；
- **MitM 解密**：对来自 TUN 接口的流量做 HTTP 解密（需开启 MitM），HTTPS 的基础概念见 [HTTPS](/network/https/)；
- **HTTP 重写**：支持 302 / 307 跳转、请求头与正文修改、响应头与正文修改（需开启 Rewrite）；
- **按域名自定义 DNS**：可为特定域名指定 IPv4 或 IPv6 的 DNS 设置，但只能在配置文件中编辑。

最后一条值得注意：部分设置没有图形界面入口，只能直接编辑配置文件，这也是 Quantumult X 对使用者有一定门槛的原因之一。

## 面向自定义代理用户的功能与协议范围

商品描述为自定义代理用户列出的内容集中在 Shadowsocks 一系：

| 描述条目 | 含义 |
| --- | --- |
| 支持 Shadowsocks 协议 | 基础代理协议 |
| 支持带 obfs-tls 或 obfs-http 插件的 Shadowsocks | 流量混淆插件 |
| 支持经 WebSocket 与 TLS 传输的 Shadowsocks | 描述注明服务端需由 v2ray-core 部署 |
| 服务器支持时可转发 UDP | UDP 中继取决于服务端 |
| 用自定义过滤器为请求选择策略 | 过滤条件包括主机、主机后缀、主机关键词等 |

商品描述没有列出 VMess、Trojan、VLESS 等其他协议。本站只按描述记录上表，不根据第三方教程或协议名称补全“支持协议表”；描述以外的协议支持情况，官方资料（商品页与官网）未说明。

## 配置文件的组织方式

商品描述多处提到“配置文件（configuration profile）”，而最近一次更新说明写道：移除了反射路由功能，即 `[general]` 段中的 reflected_routes 配置项。由此可以看出，Quantumult X 的配置文件按方括号标记的段落组织，`[general]` 是其中之一。

官网目前没有提供公开文档或示例配置的链接（2026-12-12 打开时），因此本站无法核对完整的段落与字段清单，这部分官方资料未说明。由于配置格式由开发者自行定义，为其他应用编写的配置不能想当然地直接使用。

## 隐私标签与安全提醒

商品页隐私标签为“与你不关联的数据（Data Not Linked to You）”，列出出于应用功能目的可能收集的标识符（用户 ID）。这是开发者的自我申报，Apple 页面注明未经 Apple 验证。

MitM 解密需要设备信任应用生成的证书，只应在调试时开启。获取渠道只认 App Store 商品页，任何“免费版”“共用账号”渠道都不在本站讨论范围内。

## 与机场订阅的兼容性

本站资料库收录的 34 家品牌，资料里写的是“支持导入 Clash、小火箭（Shadowrocket）等兼容客户端”，没有一家点名 Quantumult X。按本站规则，不根据笼统说法推断兼容，因此 Quantumult X 的品牌兼容状态记为 unknown（品牌未提及），逐家情况见[客户端兼容性表](/compatibility/)。兼容性表“其他客户端”一栏的“品牌称兼容”来自站长转告（2026-12-14），品牌没有列出具体软件，不能据此认定 Quantumult X 可用。

App Store 上的同类应用可对照 [Loon](/clients/loon/) 与 [Surge](/clients/surge/) 两个词条，它们的商品描述同样包含规则分流与请求调试功能。

## 资料来源与局限

本页信息来自 Quantumult X 的 App Store 美国区商品页（描述、What's New、隐私标签、兼容性）、iTunes Lookup 接口和商品页链接的官网，均为开发者或商店公开资料，本站没有做过任何功能验证。商品描述只列出 Shadowsocks 相关条目，其他协议与订阅格式的支持情况官方资料未说明。版本、价格与最低系统版本以本页数据面板为准。
