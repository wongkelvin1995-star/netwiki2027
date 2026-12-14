---
url: /clients/hiddify/
title: "Hiddify是什么？基于 sing-box 的跨平台代理客户端"
h1: "Hiddify 百科：hiddify-app 的内核、协议、平台与官方发布渠道"
description: "Hiddify 是 hiddify/hiddify-app 项目开发的开源跨平台代理客户端，README 称其基于 sing-box 构建。本页依据官方 README 与各商店页面，说明它的内核关系、宣称支持的协议与订阅格式、覆盖平台、逐一核对过的官方渠道，以及正式版与预发布版的区别。"
keyword: Hiddify
secondary: [Hiddify是什么, hiddify-app, Hiddify客户端]
section: 客户端百科
breadcrumb: Hiddify
parent: /clients/
published: 2026-12-12
updated: 2026-12-14
dataBlock: client-card
clientId: hiddify
related: [/clients/sing-box/, /clients/nekobox/, /subscription/formats/, /compatibility/, /network/xray/]
sources:
  - label: "hiddify/hiddify-app 项目 README（GitHub）"
    url: https://github.com/hiddify/hiddify-app
  - label: "hiddify/hiddify-app Releases（GitHub）"
    url: https://github.com/hiddify/hiddify-app/releases
  - label: "Hiddify Proxy & VPN App Store 商品页（README 链接，iTunes Lookup 核对）"
    url: https://apps.apple.com/us/app/hiddify-proxy-vpn/id6596777532
  - label: "Hiddify Google Play 商品页（README 链接）"
    url: https://play.google.com/store/apps/details?id=app.hiddify.com
  - label: "Hiddify ProxyVPN Microsoft Store 商品页（README 链接）"
    url: https://apps.microsoft.com/detail/9ndgwm32bnxk
  - label: "NetWiki src/data/CLIENT-SOURCES.json（2026-12-12 读取）"
faq: []
indexable: false
---

Hiddify 是 GitHub 上 [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) 项目开发的代理与 VPN 客户端。项目 README 称它免费、开源、无广告，覆盖 Android、iOS、Windows、macOS 和 Linux，并且基于 [sing-box](/clients/sing-box/) 构建。它本身不提供服务器：App Store 商品描述明确写明“不提供任何服务器”，需要用户使用自建或可信的服务器。

## 项目与内核：Hiddify 和 sing-box 的关系

README 第一段说明 Hiddify 构建在 sing-box 之上；致谢部分进一步写到，项目使用自己维护的 sing-box 分支 hiddify-sing-box，并整合了多个第三方项目的改动。致谢名单中还列有 Xray、sing-box for Android、sing-box for Apple、Clash、Clash Meta 等项目。

换句话说，Hiddify 是“图形客户端 + 改造过的 sing-box 内核”的组合：界面、订阅管理、自动选服务器由客户端负责，实际的协议处理交给其内置内核。因此它的协议能力不完全等同于上游 sing-box 官方版本，具体以项目自己的说明为准。README 还提到 Hiddify Manager 这一面板项目，并称 Hiddify 客户端可与包括它在内的各种代理面板配合使用。

## README 宣称支持的协议与订阅格式

以下内容按 README 原文整理，属于项目自述，本站未做验证：

| 类别 | README 列出的内容 |
| --- | --- |
| 协议 | VLESS、VMess、Trojan、Reality、Shadowsocks、Hysteria2、TUIC、WireGuard、SSH、AnyTLS 等，并称支持最新的 Xray-core 与 sing-box 特性，例如 VLESS encryption |
| 订阅格式 | sing-box、V2Ray（Base64 或明文链接）、Clash 与 Clash Meta，并支持自动更新订阅 |
| 服务器选择 | 自动测试所有服务器并选用最快的一个，也可以手动选择 |
| 运行模式 | VPN 模式或代理模式；Android 上可按应用分流；可把连接共享给同一网络中的其他设备 |
| 订阅信息 | 显示每个订阅的剩余天数与剩余流量 |
| 其他 | 30 种界面语言、深浅色主题；面向无桌面环境的 HiddifyCli |

App Store 商品描述的说法与此基本一致：可用于 Hiddify 配置、普通 V2Ray / Xray 链接、Clash 链接和 sing-box 链接，并支持通过深度链接一键导入订阅。README 用了“几乎所有协议与订阅格式”的说法，这是项目的自我描述，不代表任意订阅都能导入。各类订阅格式的差异见[订阅格式](/subscription/formats/)，Xray 相关概念见 [Xray](/network/xray/)。

README 还提到应用内置 WARP 与 Psiphon 两类免费配置，可以在没有自建服务器时连接。这些属于第三方网络服务，有各自的条款与限制，本站不评价其可用性与安全性。

## 平台与官方渠道（逐一核对）

README 的“商店”与“直接下载”两节列出了以下渠道，本站于 2026-12-12 逐一打开核对：

| 渠道 | 核对结果 |
| --- | --- |
| [App Store](https://apps.apple.com/us/app/hiddify-proxy-vpn/id6596777532) | 商品名 Hiddify Proxy & VPN，销售方 Holistic Resilience，免费下载，开发者网站为 hiddify.com |
| [Google Play](https://play.google.com/store/apps/details?id=app.hiddify.com) | 页面标题为 Hiddify，开发者显示为 UnboundTechCo |
| [Microsoft Store](https://apps.microsoft.com/detail/9ndgwm32bnxk) | 商品名 Hiddify ProxyVPN，发行者显示为 Hiddify |
| [GitHub Releases](https://github.com/hiddify/hiddify-app/releases) | Android APK、Windows 安装包与便携版、macOS 的 DMG / PKG、Linux 的 AppImage / deb / rpm 等文件 |

各商店显示的开发者或销售方名称并不相同，这是商店页面的实际情况；判断真伪时，以 README 中的链接为起点进入，而不是在商店里按名称搜索。README 的直接下载表也列出了 iOS 的 IPA 文件，iOS 端本站只指向 App Store 商品页。README 另提供 macOS / Linux 的一行安装脚本，执行任何远程脚本前都应先阅读脚本内容。

## 正式版与预发布版

hiddify-app 的 GitHub Releases 同时存在正式版和标记为 Pre-release 的预发布版。本页数据面板分别显示两者，正式版与预发布版不能混为一谈：预发布版用于测试新功能，可能存在未修复的问题。面板中的“支持平台”是依据正式版发布附件的文件名判断的，不等于 README 列出的全部平台。

## 与机场订阅的兼容性

本站资料库收录的 34 家品牌中，没有一家在资料里提到 Hiddify。只有梯子云的资料写到订阅可用于 sing-box，但 sing-box 与 Hiddify 是不同的软件，本站不据此推断它可用，其品牌兼容状态统一记为 unknown（品牌未提及），逐家情况见[客户端兼容性表](/compatibility/)。兼容性表“其他客户端”一栏的“品牌称兼容”来自站长转告（2026-12-14），品牌没有列出具体软件，不能据此认定 Hiddify 可用。

同属 sing-box 家族的 Android 客户端还有 [NekoBox](/clients/nekobox/)，但其仓库已归档，两者的维护状态差别很大。

## 资料来源与局限

本页的功能与渠道信息来自 hiddify/hiddify-app 的 README，以及 README 链接的 App Store、Google Play、Microsoft Store 页面和 GitHub Releases；版本信息来自 CLIENT-SOURCES.json，由数据面板显示。README 中的协议、格式与“几乎所有格式”等说法属于项目自述，本站未做任何导入或连接验证。README 中面向特定国家网络环境的功能说明，不在本站讨论范围内，未予转述。
