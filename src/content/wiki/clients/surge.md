---
url: /clients/surge/
title: "Surge是什么？iOS 高级网络工具箱与授权模式"
h1: "Surge 百科：Surge 6 商品页、功能范围与内购授权模式"
description: "Surge 是 Surge Networks Inc. 开发的高级网络工具箱，App Store 商品名目前为 Surge 6。本页依据商品页与官网说明它面向开发者的定位、接管与转发等核心能力、免费下载加 App 内购买的授权模式、隐私标签，以及与 Shadowrocket 等同类应用的关系。"
keyword: Surge
secondary: [Surge是什么, Surge 6, Surge iOS]
section: 客户端百科
breadcrumb: Surge
parent: /clients/shadowrocket/
published: 2026-12-12
updated: 2026-12-14
dataBlock: client-card
clientId: surge
related: [/clients/shadowrocket/, /clients/stash/, /clients/quantumult-x/, /compatibility/, /network/dns/]
sources:
  - label: "Surge 6 App Store 商品页（美国区，含描述、What's New、版本历史、App 内购买、隐私标签）"
    url: https://apps.apple.com/us/app/surge-6/id1442620678
  - label: "iTunes Lookup 接口：Surge（id1442620678，美国区）"
    url: https://itunes.apple.com/lookup?id=1442620678&country=us
  - label: "Surge 官网 nssurge.com（由 App Store 商品页链接）"
    url: https://nssurge.com/
  - label: "Surge Support 页面（商品描述中的在线手册入口）"
    url: https://nssurge.com/support
  - label: "NetWiki 站长资料库 src/data/providers.json（2026-12-09 品牌资料整理）"
faq: []
indexable: false
---

Surge 是 Surge Networks Inc. 开发的网络工具箱与代理工具，App Store 上的商品目前名为“Surge 6”，副标题为“Advanced Network Toolbox”。商品描述开宗明义地说明它为开发者设计、需要专业知识才能使用，并写明它不提供任何代理或 VPN 服务，用户需要自行配置服务器。与付费下载的 [Shadowrocket小火箭百科](/clients/shadowrocket/) 不同，它在 App Store 上是免费下载，再通过 App 内购买开通功能。

## 商品页上的基本信息

以下信息摘自 [Surge 6 的 App Store 商品页](https://apps.apple.com/us/app/surge-6/id1442620678)与 iTunes Lookup 接口（2026-12-12 核对）：

| 项目 | 商品页 / iTunes Lookup 显示 |
| --- | --- |
| 商品名 | Surge 6（“6”是当前商品名的一部分，具体版本号见数据面板） |
| 开发者 / 销售方 | Surge Networks Inc. |
| 类别 | 开发者工具（Developer Tools），Lookup 同时列出工具类 |
| 收费形式 | 免费下载，含 App 内购买；列出的内购项目名称包括 Feature Subscription 与 Surge Pro |
| 支持设备 | Lookup 设备字段为 iPhone、iPad、iPod touch；商品页兼容性一栏另列出 Mac（要求 Apple M1 或更新芯片）等条目 |
| 开发者网站 | nssurge.com |

内购项目的价格、当前版本与最低系统版本请看本页数据面板和你所在地区的商品页，正文不写具体数字。不同地区商店的价格与上架情况可能不同，在中国大陆区商店中可能无法搜索到这类应用。

## 授权模式：内购、功能更新订阅与官网授权

这款应用的收费结构比同类应用复杂，资料里能看到三层信息：

1. **App Store 内购**：商品页列出 Feature Subscription 与 Surge Pro 两个内购项目名称。
2. **功能更新订阅**：版本历史中有一段开发者公告，提到 Surge iOS 采用“功能更新订阅”（feature update subscription）机制，并宣布今后新增的代理协议兼容不再纳入该订阅范围，直接向所有用户开放；订阅更新将更多集中在新的高级功能上。公告同时表示，部分老旧协议未来可能进入维护冻结或逐步停止支持，会提前说明。
3. **官网授权**：官网介绍购买方式时写明每个授权覆盖一定数量的设备并包含一年更新，并提供 7 天免费试用。官网首页同时介绍 Surge Mac 与 Surge iOS 两个产品，这段授权说明与 iOS 内购项目如何一一对应，官网首页没有逐项说明。

因此，讨论“Surge 多少钱”时，需要先分清是哪个平台、哪种购买方式，以官网与商品页的最新说明为准。

## 商品描述中的四项核心能力

商品描述把核心工作流程概括为四个环节：

| 环节 | 描述要点 |
| --- | --- |
| 接管（Takeover） | 通过代理服务或虚拟网卡接管设备发出的连接，可捕获任意应用的 HTTP、HTTPS、TCP、UDP 流量，在蜂窝网络下同样可用 |
| 处理（Processing） | URL 重写、请求头与正文改写、本地文件映射、自定义 DNS 应答、基于 JavaScript 的修改 |
| 转发（Forwarding） | 全局或按规则把请求转发到代理服务器；策略组可按延迟、可用性或学习到的连接质量自动选择 |
| 拦截（Intercept） | 记录并查看请求与响应的头部和正文，可通过 MITM 解密 HTTPS |

描述中列出的代理协议包括 HTTP/HTTPS、SOCKS5、SOCKS5-TLS、HTTP2 CONNECT、TrustTunnel、Shadowsocks、Snell、Trojan、Hysteria 2、AnyTLS 和 SSH，并支持 UDP 转发；还可以作为 WireGuard 或 Tailscale 客户端，把三层 VPN 转为一个代理策略。

DNS 方面，描述列出 DNS-over-HTTPS、DNS-over-HTTP/3、DNS-over-QUIC、DNS-over-TLS 和并发查询，以及类似 /etc/hosts 的本地 DNS 映射（DNS 基础见 [DNS](/network/dns/)）。其他条目包括原始三层抓包、JavaScript 脚本与定时任务、远程仪表盘、Surge Ponte（通过自己的设备远程访问家庭或办公网络）、Safari 扩展，以及通过 iCloud Drive 或 Dropbox 同步配置。

## Surge 6 更新说明的重点

当前版本的更新说明（开发者自述）介绍了重新设计的界面与可自定义卡片的首页，并允许切回旧版布局；配置方面新增本地保存的配置历史，可逐行对比和回滚，内置编辑器会实时检查语法；代理编辑器支持直接导入各协议的分享链接或 Surge 配置行。

说明还提到 Surge 6 内置 MCP（Model Context Protocol）服务器，AI 代理工具可经由 HTTP API 检查和管理网络环境；引擎方面则提到内存占用降低、取消规则集大小限制，以及更完整的 Tailscale 集成。这些都是开发者的说法，本站没有做过任何测试。

## 隐私标签与使用门槛

商品页隐私标签分两部分：“与你关联的数据”列出用于应用功能的联系信息（电子邮件地址）；“与你不关联的数据”列出使用数据与诊断数据。这是开发者的自我申报，Apple 页面注明未经 Apple 验证。

商品描述把“需要专业知识”写在第一段，官网支持页提供在线手册、知识库等资料。对只想导入一条订阅的用户而言，这意味着需要先读懂配置文件的写法。同类应用中，[Stash](/clients/stash/) 与 [Quantumult X](/clients/quantumult-x/) 的商品描述也包含请求记录、请求改写与 HTTPS 解密等调试类功能，可对照阅读。

## 与机场订阅的兼容性

本站资料库收录的 34 家品牌，资料中写的是“支持导入 Clash、小火箭（Shadowrocket）等兼容客户端”，没有一家点名 Surge。本站不根据协议名称或“等兼容客户端”的笼统说法推断兼容性，因此它的品牌兼容状态记为 unknown（品牌未提及），详见[客户端兼容性表](/compatibility/)。兼容性表“其他客户端”一栏的“品牌称兼容”来自站长转告（2026-12-14），品牌没有列出具体软件，不能据此认定 Surge 可用。

## 资料来源与局限

本页信息来自 Surge 6 的 App Store 美国区商品页（描述、What's New、版本历史、App 内购买、隐私标签）、iTunes Lookup 接口，以及商品页链接的官网与支持页面，均为开发者自述，本站未做验证。内购项目价格、授权条款细节与 iOS / Mac 授权的对应关系，以官网和商品页的最新说明为准；正文不写价格与版本号，相关数据见本页数据面板。
