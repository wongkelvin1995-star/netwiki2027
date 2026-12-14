---
url: /clients/clash-verge-rev/
title: Clash Verge Rev：基于 Tauri 的 Mihomo 图形客户端
h1: Clash Verge Rev 档案：项目来历、内置内核、平台与发布渠道
description: Clash Verge Rev 是原版 Clash Verge 归档后延续开发的桌面图形客户端，基于 Tauri 框架，内置 Mihomo 内核并可切换 Alpha 内核。本页整理项目来历、技术构成、平台与安装包、官方发布渠道、订阅兼容性与常见故障类型。
keyword: Clash Verge Rev
secondary: [Clash Verge Rev是什么, Clash Verge]
section: 客户端百科
breadcrumb: Clash Verge Rev
parent: /clients/clash/
published: 2026-12-12
updated: 2026-12-12
dataBlock: client-card
clientId: clash-verge-rev
related: [/clients/clash/, /clients/mihomo/, /clients/clash-party/, /clients/flclash/, /clients/clash/download/]
sources:
  - label: clash-verge-rev/clash-verge-rev README（GitHub）
    url: https://github.com/clash-verge-rev/clash-verge-rev
  - label: clash-verge-rev/clash-verge-rev Releases（GitHub）
    url: https://github.com/clash-verge-rev/clash-verge-rev/releases
  - label: Clash Verge Rev 文档：简介
    url: https://clash-verge-rev.github.io/
  - label: Clash Verge Rev 文档：下载、安装与卸载
    url: https://clash-verge-rev.github.io/install.html
  - label: Clash Verge Rev 文档：名词解释
    url: https://clash-verge-rev.github.io/guide/term.html
  - label: Clash Verge Rev 文档：常见问题（Windows）
    url: https://clash-verge-rev.github.io/faq/windows.html
  - label: Clash Verge Rev 文档：常见问题（其他）
    url: https://clash-verge-rev.github.io/faq/other.html
  - label: zzzgydi/clash-verge 仓库（GitHub 显示已归档）
    url: https://github.com/zzzgydi/clash-verge
  - label: Mihomo 文档：三方工具/客户端
    url: https://wiki.metacubex.one/startup/client/client/
faq: []
indexable: false
---

Clash Verge Rev 是一款开源的桌面图形客户端，README 标题直接写明它是 Clash Verge 的延续（Continuation of Clash Verge），副标题是“基于 Tauri 的 Clash Meta 图形界面”。它内置 Mihomo（即 Clash Meta）内核，并支持切换到 Alpha 版本内核，面向 Windows、macOS 与 Linux。项目文档写明它目前仅通过 GitHub Release 发布。

## 项目来历：与原版 Clash Verge 的关系

原版 Clash Verge 的仓库 zzzgydi/clash-verge 由个人账号维护，GitHub 显示已归档（只读），README 现在只剩一行 “Removed”。Clash Verge Rev 的仓库归属 clash-verge-rev 组织，README 的致谢列表第一项就是原版 Clash Verge，其后还列出 Tauri、Dreamacro/clash、MetaCubeX/mihomo 与 Clash for Windows 等项目。

Mihomo 文档的“三方工具/客户端”列表中，clash-verge-rev 标注为“维护中”，覆盖 Windows、macOS、Linux 三个平台。

阅读第三方资料时要留意名称混用。资料库中梯子云的品牌资料写的是“Clash Verge”，没有区分原版与 Rev；本站在兼容性记录里把这条说法登记在 Clash Verge Rev 名下，同时保留原文写法。原版仓库已归档，不再有新版本。

## 技术构成：Tauri 框架与内置内核

按 README 的特性列表，Clash Verge Rev 基于 Rust 与 Tauri 2 框架构建，主要能力包括：

- 内置 Clash.Meta（mihomo）内核，并支持切换 Alpha 版本内核；
- 支持自定义主题颜色、代理组与托盘图标，以及 CSS 注入（CSS Injection）；
- 配置文件管理与增强（Merge 和 Script），带配置语法提示；
- 系统代理与守卫、TUN（虚拟网卡）模式；
- 可视化的节点与规则编辑；
- WebDav 配置备份与同步。

文档安装页列出的程序文件（以 Windows 为例）可以印证这种分工：主程序之外，安装目录里有 `verge-mihomo` 与 `verge-mihomo-alpha` 两个内核程序，以及服务模式相关的程序。文档“名词解释”说明，服务模式让用户无需以管理员身份就能启动 TUN 模式，TUN 默认堆栈为 gVisor。内核本身的说明见 [Mihomo内核](/clients/mihomo/)。

隐私方面，README 写明 Clash Verge Rev 不收集任何用户数据，配置与日志仅保存在本地，并附有列出应用全部网络连接的隐私政策。

## 支持平台与安装包

README 写的是支持 Windows（x64/x86）、Linux（x64/arm64）与 macOS（Intel / Apple 芯片）。但 2026-12-12 读取的最新正式版附件中，Windows 只有 x64 与 ARM64 安装包，Linux 则另有 ARMv7 的 deb 与 rpm 包。README 与文档安装页给出的最低 macOS 版本也不一致。这类差异以发布页附件和文档安装页为准，本页上方的数据卡片也依据附件文件名判断平台。

| 系统 | 最新正式版附件 | 备注 |
| --- | --- | --- |
| Windows | x64、ARM64 安装程序，另有内置 WebView2 的版本 | 发布说明与文档均写明不再支持 Windows 7 |
| macOS | Apple 芯片与 Intel 芯片的 DMG | — |
| Linux | x64、ARM64、ARMv7 的 deb 与 rpm | Arch 系可用 AUR 包 |

没有 Android 与 iOS 版本。附件命名的详细对应关系与校验方式见 [Clash下载渠道](/clients/clash/download/)。

## 官方渠道与发布通道

- **GitHub Releases**：文档明确写明“目前仅通过 GitHub Release 发布，请注意辨别”。
- **文档站**：README 链接的是 `clash-verge-rev.github.io`，仓库主页字段写的是 `www.clashverge.dev`，两者内容相同。
- **包管理器**：文档列出 WinGet；Scoop 被标注为社区维护，官方不为下游渠道的问题提供支持。

README 的发行版选择表把版本分为 Stable（正式版，适合日常使用）、AutoBuild（滚动更新版，可能存在缺陷）与已废弃的 Alpha。读版本面板时注意区分，详见 [Clash版本记录](/clients/clash/releases/)。

另外，README 与文档首页包含第三方服务的推广段落，这些内容与软件功能无关，本站不转载其中的链接。

## 订阅与兼容性

Clash Verge Rev 读取的是 Mihomo 配置，订阅需返回该内核能解析的 YAML。文档“名词解释”提到，服务商会根据请求头中的 UA 判断客户端并下发不同配置；文档目录中还有订阅导入、URL Schemes、多订阅合并等专题。

品牌兼容性方面，资料库 34 家品牌都写有“支持导入 Clash 等兼容客户端”，其中点名 Clash Verge 的只有 [梯子云](/providers/tiziyun/) 一家，状态为品牌说明（provider-stated）且需要联系客服获取订阅，本站尚未验证。订阅机制见 [Clash订阅兼容性](/clients/clash/subscription/)，逐家记录见 [客户端兼容性表](/compatibility/)。

## 常见故障类型

文档的常见问题页（Windows 与“其他问题”两部分）覆盖了这些类型：系统缺少 WebView2 导致界面无法打开（可改用内置 WebView2 的安装包）、开启 TUN 后网络异常、代理界面空白（外部控制端口被占用）、异常退出后系统代理未关闭、UWP 应用不走代理等。排查思路见 [Clash故障排查](/clients/clash/troubleshooting/)；同类客户端可对比 [Clash Party](/clients/clash-party/) 与 [FlClash](/clients/flclash/)，家族关系见 [Clash百科](/clients/clash/)。

## 资料来源与局限

- 项目定位、特性、隐私说明与发行版分类引用自 Clash Verge Rev 的 README 与官方文档；平台与附件信息来自 2026-12-12 读取的最新正式版附件列表。
- 原版 Clash Verge 的状态来自 GitHub 仓库页面与 API；梯子云的说法来自站长资料库（2026-12-09），属于品牌说明，未经本站验证。
- 本页不是安装或使用教程；版本号、发布时间与平台以本页数据卡片为准。
