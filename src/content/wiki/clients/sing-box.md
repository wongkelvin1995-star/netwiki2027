---
url: /clients/sing-box/
title: "sing-box是什么？通用代理平台与官方客户端"
h1: "sing-box 百科：SagerNet 通用代理平台、JSON 配置与官方图形客户端"
description: "sing-box 是 SagerNet/sing-box 项目开发的通用代理平台。本页依据 README 与官方文档站，说明内核与官方图形客户端的区别、各平台客户端的发布渠道、JSON 配置的整体结构、远程配置与机场订阅的差异，以及 Hiddify 等第三方客户端与它的关系。"
keyword: sing-box
secondary: [sing-box是什么, sing-box内核, sing-box客户端]
section: 客户端百科
breadcrumb: sing-box
parent: /clients/
published: 2026-12-12
updated: 2026-12-14
dataBlock: client-card
clientId: sing-box
related: [/clients/hiddify/, /clients/nekobox/, /clients/mihomo/, /subscription/formats/, /compatibility/]
sources:
  - label: "SagerNet/sing-box 项目 README（GitHub）"
    url: https://github.com/SagerNet/sing-box
  - label: "sing-box 官方文档首页"
    url: https://sing-box.sagernet.org/
  - label: "sing-box 官方文档：Graphical Clients"
    url: https://sing-box.sagernet.org/clients/
  - label: "sing-box 官方文档：General（图形客户端通用规范）"
    url: https://sing-box.sagernet.org/clients/general/
  - label: "sing-box 官方文档：Android 客户端"
    url: https://sing-box.sagernet.org/clients/android/
  - label: "sing-box 官方文档：Apple 平台客户端"
    url: https://sing-box.sagernet.org/clients/apple/
  - label: "sing-box 官方文档：Desktop 客户端"
    url: https://sing-box.sagernet.org/clients/desktop/
  - label: "sing-box 官方文档：Configuration（配置结构）"
    url: https://sing-box.sagernet.org/configuration/
  - label: "sing-box 官方文档：Inbound / Outbound 类型表"
    url: https://sing-box.sagernet.org/configuration/outbound/
  - label: "sing-box 官方文档：Package Manager（安装方式）"
    url: https://sing-box.sagernet.org/installation/package-manager/
  - label: "NetWiki src/data/CLIENT-SOURCES.json（2026-12-12 读取）"
faq: []
indexable: false
---

sing-box 是 [SagerNet/sing-box](https://github.com/SagerNet/sing-box) 项目开发的代理软件，README 只用一句话介绍自己：“The universal proxy platform”（通用代理平台）。它首先是一个以 JSON 文件配置的命令行内核，项目同时维护 Android、Apple 平台和桌面三类官方图形客户端；Hiddify、NekoBox 等第三方客户端也以它为内核。本页依据 README 与[官方文档站](https://sing-box.sagernet.org/)整理这些关系。

## 内核与官方图形客户端

理解 sing-box 要先分清两层：

- **内核（sing-box 本体）**：一个按配置文件运行的程序，负责入站、出站、路由和 DNS 等全部网络处理。官方文档的“Installation”部分介绍了它在各系统上的安装方式。
- **官方图形客户端**：文档的“Graphical Clients”页面写明，这些客户端由 Project S 维护，用来提供统一的体验与各平台专属功能。

| 官方客户端 | 平台 | 文档列出的获取渠道 |
| --- | --- | --- |
| sing-box for Android（SFA） | Android | Google Play、Google Play 测试渠道、GitHub Releases、F-Droid |
| sing-box for Apple platforms（SFI / SFM / SFT） | iOS、macOS、Apple tvOS | App Store（iOS、tvOS）、仅向赞助者开放的 TestFlight、Homebrew Cask（macOS）、GitHub Releases |
| sing-box for Desktop | Windows、Linux | GitHub Releases |

文档还写明，Apple 平台客户端对 Apple 账户所在地区有要求，以官方页面为准；Android 页面注明 F-Droid 版本通过可复现构建实现统一签名。官方客户端页面同时声明，未列在页面上、以 sing-box 为卖点的第三方项目并不代表官方。

## 配置格式：JSON

官方文档的配置介绍第一句就是“sing-box uses JSON for configuration files”。顶层结构由若干字段组成，最常见的部分如下（示意，不含任何真实服务器）：

```json
{
  "log": {},
  "dns": {},
  "endpoints": [],
  "inbounds": [],
  "outbounds": [],
  "route": {},
  "experimental": {}
}
```

完整结构还包括 ntp、certificate、services 等字段，以文档为准。文档同时提供三个配套命令：`sing-box check` 用于检查配置，`sing-box format` 用于格式化，`sing-box merge` 用于把多个配置文件合并输出。

这一点与 Clash 系的 YAML 配置差别很大：[Mihomo内核](/clients/mihomo/) 等 Clash 系程序读取 YAML，而 sing-box 读取 JSON，两者的字段体系并不通用。

## 入站、出站与协议类型

文档的入站（inbound）与出站（outbound）类型表列出了较多协议，常见的包括 SOCKS、HTTP、Shadowsocks、VMess、Trojan、VLESS、Hysteria、Hysteria2、TUIC、ShadowTLS、AnyTLS、NaiveProxy 和 SSH；WireGuard 同时出现在出站与端点（endpoint）分类中，Tailscale 等则归在端点分类。出站中还有 selector（手动选择）与 urltest（按测试结果自动选择）两种分组类型，入站中的 tun、redirect、tproxy 用于透明代理。

文档随开发分支持续更新，部分类型可能只在测试版中提供。某个协议能否使用，以所用版本对应的文档为准。

## 远程配置与“机场订阅”不是一回事

官方文档对图形客户端的通用规范中，配置分为本地（Local）、iCloud（仅 iOS 与 macOS）和远程（Remote）三类。远程配置从一个 URL 获取，客户端须支持自动更新（默认间隔 60 分钟）和 HTTP Basic 认证，也可以通过 `sing-box://import-remote-profile?url=...` 形式的链接导入。

需要注意：这里的远程配置本身就是一份 sing-box 配置。文档没有说明官方客户端会把 Clash 订阅或 Base64 节点列表自动转换成这种配置，这部分官方文档未说明。所以“机场订阅能否直接用于 sing-box”，取决于服务商是否提供 sing-box 格式的配置。格式区别见[订阅格式](/subscription/formats/)。

本站资料库的 34 家品牌中，只有梯子云的资料写到订阅可用于 sing-box，状态为品牌称兼容（provider-stated），本站未验证；其他品牌未提及。逐家情况见[客户端兼容性表](/compatibility/)。兼容性表“其他客户端”一栏的“品牌称兼容”来自站长转告（2026-12-14），品牌没有列出具体软件，不能据此认定 sing-box 可用。

## 使用 sing-box 内核的第三方客户端

- [Hiddify](/clients/hiddify/)：README 写明基于 sing-box 构建，并使用自己维护的分支 hiddify-sing-box；
- [NekoBox](/clients/nekobox/)：README 介绍为“一款使用 sing-box 的 Android 通用代理软件”，其仓库在 GitHub 上已显示为归档状态。

第三方客户端使用的内核可能经过改造，与官方版本的功能和配置写法不完全一致，问题应先向该客户端的项目反馈。

## 版本与安装来源

sing-box 的 GitHub Releases 同时发布正式版和 alpha、beta 等预发布版，本页数据面板分别显示两者。文档的安装页列出 Debian / RPM 软件源、安装脚本、Homebrew、Scoop、Chocolatey、winget、Termux 等方式，并专门设有“Problematic Sources”一节，指出部分第三方打包源改动了构建标签或使用过旧的 Go 版本。选择安装来源时，应优先参考官方文档列出的渠道。

README 中的许可证说明为 GPL 第 3 版或更高版本，并附加条款：未经事先同意，衍生作品不得使用该名称或暗示与本项目存在关联。

## 资料来源与局限

本页信息来自 SagerNet/sing-box 的 README 与官方文档站（首页、图形客户端、配置、出入站类型、安装页面），均为项目自述，本站未做测试。官方文档跟随开发分支更新，个别字段或协议可能只存在于预发布版本；官方客户端是否转换第三方订阅格式，官方文档未说明。版本信息以数据面板为准。
