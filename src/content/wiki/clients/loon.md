---
url: /clients/loon/
title: "Loon是什么？iOS 网络调试与规则代理工具"
h1: "Loon 百科：Loon Lab 出品的 iOS 网络调试与规则代理工具档案"
description: "Loon 是 Loon Lab Limited 在 App Store 发售的付费网络工具，商品描述以网络调试与协议覆盖为重点。本页依据商品页与其链接的官方文档，说明 Loon 列出的协议、流量记录与 MITM、分流规则、脚本插件、隐私标签，以及机场品牌资料中的兼容性状态。"
keyword: Loon
secondary: [Loon是什么, Loon客户端, Loon App]
section: 客户端百科
breadcrumb: Loon
parent: /clients/shadowrocket/
published: 2026-12-12
updated: 2026-12-14
dataBlock: client-card
clientId: loon
related: [/clients/shadowrocket/, /clients/quantumult-x/, /clients/stash/, /compatibility/, /network/dns/]
sources:
  - label: "Loon App Store 商品页（美国区，含描述、What's New、版本历史、隐私标签、兼容性）"
    url: https://apps.apple.com/us/app/loon/id1373567447
  - label: "iTunes Lookup 接口：Loon（id1373567447，美国区）"
    url: https://itunes.apple.com/lookup?id=1373567447&country=us
  - label: "Loon 官方文档简介页（由 App Store 商品描述链接）"
    url: https://nsloon.app/docs/intro
  - label: "NetWiki 站长资料库 src/data/providers.json（2026-12-09 品牌资料整理）"
faq: []
indexable: false
---

Loon 是 Loon Lab Limited 在 Apple App Store 发售的付费网络工具。商品描述把它定位为调试和优化网络连接的工具，并以较长篇幅列出支持的代理协议、流量记录、MITM 与分流能力；商品描述链接的官方文档则把它概括为 iOS 和 tvOS 上的网络工具，支持按域名、IP、URL、SSID 等条件分流，并可通过策略组选择节点。与 [Shadowrocket小火箭百科](/clients/shadowrocket/) 里介绍的应用一样，Loon 是客户端，商品描述没有提到附带服务器。

## 商品页上的基本信息

以下信息摘自 [Loon 的 App Store 商品页](https://apps.apple.com/us/app/loon/id1373567447)与 iTunes Lookup 接口（2026-12-12 核对）：

| 项目 | 显示内容 |
| --- | --- |
| 商品名 | Loon |
| 开发者 / 销售方 | Loon Lab Limited |
| 类别 | 工具（Utilities），Lookup 同时列出开发者工具类 |
| 收费形式 | 付费下载，商品页未列出 App 内购买项目；价格见数据面板 |
| 家庭共享 | 支持，最多六名家庭成员 |
| 支持设备 | Lookup 设备字段为 iPhone、iPad、iPod touch；商品页兼容性一栏另列出 Mac（要求 Apple M1 或更新芯片）等条目 |
| 同开发者的其他商品 | 商品页列出 Loon Lite，以及包含 Loon 与 Loon Lite 的组合 |
| 开发者网站 | nsloon.app |

商品页同时显示“为 iPad 设计，未针对 macOS 验证”的标注，在 Mac 上使用前应留意这一点。版本、价格与最低系统版本见本页数据面板；不同地区商店的价格与上架情况可能不同，在中国大陆区商店中可能无法搜索到这类应用。

## 商品描述列出的协议

商品描述列出的协议包括 ss、ssr、vmess、trojan、vless、HTTP/S、SOCKS5、hysteria2、Shadow-TLS 和 WireGuard。最近一次更新说明（开发者自述）又提到新增 OpenSnell v4 / v5 与 Mieru，为 VMess、VLESS、Trojan 增加 XHTTP 与 gRPC 传输，新增 VLESS Encryption，以及 Hysteria 2 的 Gecko 混淆等内容。

这份列表说明的是“应用声称能解析和使用哪些协议”，不代表某个服务商的节点一定能在 Loon 上连接。节点能否使用，还取决于服务端参数与订阅内容，本站不根据协议名称推断兼容性。

## 流量记录、MITM 与分流规则

商品描述中与调试有关的能力可归纳如下：

| 类别 | 描述要点 |
| --- | --- |
| 流量捕获 | 捕获设备上全部 HTTP、HTTPS、TCP、UDP 流量并转发到代理服务器 |
| 请求记录 | 记录 HTTP、HTTPS 请求与响应的头部和正文 |
| MITM | 支持基于 HTTP2 连接的中间人解密 |
| 分流 | 可按域名、URL、IP、协议、端口和 HTTP 头部配置路由 |
| 广告拦截 | 通过自定义规则、复写与脚本实现 |
| 流量统计 | 内置流量用量统计 |
| DNS | 完整 IPv6 支持、异步 DNS 请求，可通过 HTTPS、QUIC、HTTP3 查询 DNS，并记录 DNS 结果 |

DNS 的基础概念见 [DNS](/network/dns/)。商品描述中有若干营销式的形容（例如称广告拦截能力无可比拟），本站不转述为结论。

## 官方文档的结构：节点、规则、策略与插件

App Store 描述链接了 nsloon.app 上的官方文档。文档简介页的侧边栏把配置拆成节点、规则、策略、复写、脚本、插件、DNS、MitM、其他配置和 Scheme 十个分类，并提供配置示例页面；站点页眉还链接了证书工具、插件转换、复写与脚本编辑等辅助工具。

按侧边栏的分类理解，Loon 的配置大致包含两条线：一条是“节点、规则、策略”构成的分流链路，对应简介页所说的按条件分流并用策略组选择节点；另一条是“复写、脚本、插件”构成的请求处理链路。简介页本身没有说明订阅格式与节点导入方式，这部分官方资料（本站打开的页面）未说明。最近的更新说明提到可以通过链接或二维码填充节点设置，并为每个插件单独控制网络访问、持久存储、通知等权限。

## 隐私标签与安全提醒

商品页隐私标签显示“未收集数据（Data Not Collected）”，这是开发者的自我申报，Apple 页面注明未经 Apple 验证。

插件与脚本能读取和修改请求，最近的更新说明专门加入了按插件控制权限的功能，这也提示：来源不明的插件与脚本应谨慎安装。MITM 需要设备信任应用生成的证书，只应在调试时开启。

## 与机场订阅的兼容性

本站资料库收录的 34 家品牌，资料里写的是“支持导入 Clash、小火箭（Shadowrocket）等兼容客户端”，没有一家点名 Loon。按本站规则，不根据笼统说法推断兼容，因此 Loon 的品牌兼容状态记为 unknown（品牌未提及），逐家情况见[客户端兼容性表](/compatibility/)。兼容性表“其他客户端”一栏的“品牌称兼容”来自站长转告（2026-12-14），品牌没有列出具体软件，不能据此认定 Loon 可用。

同在 App Store 上的同类应用，可对照 [Quantumult X](/clients/quantumult-x/) 与 [Stash](/clients/stash/) 两个词条。

## 资料来源与局限

本页信息来自 Loon 的 App Store 美国区商品页（描述、What's New、隐私标签、兼容性）、iTunes Lookup 接口，以及商品描述链接的官方文档简介页，均为开发者或商店公开资料，本站未做任何功能验证。商品描述还链接了一个 Telegram 群组，本站不转载此类社群链接。订阅格式与节点导入的细节，本站打开的官方页面未说明；版本、价格与最低系统版本以本页数据面板为准。
