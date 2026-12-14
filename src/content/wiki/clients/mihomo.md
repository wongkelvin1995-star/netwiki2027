---
url: /clients/mihomo/
title: Mihomo是什么？Clash Meta 内核与原版 Clash 的区别
h1: Mihomo 内核百科：Clash、Clash Meta 与 Mihomo 的关系
description: Mihomo 是 MetaCubeX 维护的开源代理内核，也就是过去所说的 Clash Meta，被 Clash Verge Rev、Clash Party、FlClash 等图形客户端内置。本页对比 Clash、Clash Premium 与 Mihomo，说明改名证据、主要能力、仓库与文档的特殊之处及版本通道。
keyword: Mihomo
secondary: [Clash Meta, Mihomo内核]
section: 客户端百科
breadcrumb: Mihomo
parent: /clients/clash/
published: 2026-12-12
updated: 2026-12-12
dataBlock: client-card
clientId: mihomo
related: [/clients/clash/, /clients/clash-verge-rev/, /clients/clash-party/, /clients/flclash/, /clients/clash/releases/, /clients/sing-box/]
sources:
  - label: MetaCubeX/mihomo README（Meta 分支）
    url: https://github.com/MetaCubeX/mihomo/tree/Meta
  - label: MetaCubeX/mihomo Releases（GitHub）
    url: https://github.com/MetaCubeX/mihomo/releases
  - label: 旧仓库地址 MetaCubeX/Clash.Meta（现跳转到 MetaCubeX/mihomo）
    url: https://github.com/MetaCubeX/Clash.Meta
  - label: Mihomo 官方文档首页
    url: https://wiki.metacubex.one/
  - label: Mihomo 文档：常见问题（分支区别、文件选择、系统兼容）
    url: https://wiki.metacubex.one/startup/faq/
  - label: Mihomo 文档：三方工具/客户端
    url: https://wiki.metacubex.one/startup/client/client/
  - label: MetaCubeX/Meta-Docs 文档仓库（含首页源文件的修改历史）
    url: https://github.com/MetaCubeX/Meta-Docs
  - label: Clash Verge Rev 文档：名词解释（Meta 内核、Clash Premium、CFW）
    url: https://clash-verge-rev.github.io/guide/term.html
  - label: Clash Verge Rev 文档：常见问题（其他，hosts 行为差异）
    url: https://clash-verge-rev.github.io/faq/other.html
  - label: clash-verge-rev/clash-verge-rev README（致谢列表）
    url: https://github.com/clash-verge-rev/clash-verge-rev
faq: []
indexable: false
---

Mihomo 是 MetaCubeX 组织维护的开源代理内核，也就是过去常说的 Clash Meta（Clash.Meta）。它本身没有图形界面，负责读取 YAML 配置、连接节点、按规则分流和处理 DNS；Clash Verge Rev、Clash Party、FlClash 等图形客户端把它打包在安装包里使用。配置文档位于 wiki.metacubex.one。

## Clash、Clash Meta 与 Mihomo 的区别

三个名字经常混用，但指向不同的东西。下表只列能在原始来源中核对到的内容：

| 对比项 | Clash（原版） | Clash Premium | Clash Meta / Mihomo |
| --- | --- | --- | --- |
| 性质 | 原版内核，Clash Verge Rev 的 README 致谢称其为用 Go 编写的规则型隧道 | 闭源内核（Clash Verge Rev 文档“名词解释”） | MetaCubeX 维护的开源内核；Clash Meta 是旧称，Mihomo 是现名 |
| 仓库 | Dreamacro/clash | 原发布渠道已无法核对 | MetaCubeX/mihomo（旧地址 MetaCubeX/Clash.Meta 自动跳转） |
| 2026-12-12 状态 | GitHub API 返回 404 | 无法核对 | 未归档，持续发布 |
| 许可证 | 仓库不可访问，无法核对 | 闭源 | 内核分支的 README 写明 GPL-3.0 |
| 文档记载的使用者 | — | Clash for Windows、Clash for Android（据 Clash Verge Rev 文档） | Clash Verge Rev、Clash Party、FlClash 等 |

一个可以核对的行为差异来自 Clash Verge Rev 的常见问题页：Clash for Windows 使用的 Premium 内核不会查询系统 hosts 文件，而 Meta 内核默认会查询。这类差异会影响与其他工具共存时的表现。

需要说明的是，原版 Clash 的仓库与文档已无法访问，本站无法再逐项比较两者的协议或配置字段；Mihomo 官方也没有发布一份与原版的逐项差异对照。能确定的是三者共享 `proxies`、`proxy-groups`、`rules` 这套 Clash 风格的配置概念，Mihomo README 的致谢（Credits）列表中也包含 Dreamacro/clash。

## 为什么同一个内核有两个名字

“Clash Meta”和“Mihomo”指同一条开发线，证据来自多处：

- GitHub 上的旧仓库地址 MetaCubeX/Clash.Meta 现在会跳转到 MetaCubeX/mihomo；
- 官方文档仓库 MetaCubeX/Meta-Docs 最早的首页源文件把链接指向 MetaCubeX/Clash.Meta，后来改为 MetaCubeX/mihomo；
- 内核分支的 README 标题是 “Meta Kernel”，副标题是 “Another Mihomo Kernel”；
- Clash Verge Rev 文档的名词解释写道，Meta 内核一般指 Clash Meta，也称 Meta、Mihomo 内核；各图形客户端的 README 也写作 “Clash.Meta（mihomo）” 或 “Mihomo（Clash Meta）”。

改名的具体时间和原因，官方文档未说明。日常看到“Meta 内核”“Clash Meta 内核”“Mihomo内核”，基本可以视为同一个东西，再按版本号区分新旧。

## 内核与图形客户端怎样分工

Mihomo 提供 HTTP RESTful API，网页面板通过它读取节点、切换策略组、发起延迟测试，图形客户端也借助这套接口控制内核（Clash Verge Rev 文档称之为“外部控制”）。README 介绍了 MetaCubeX 组织下的网页面板 metacubexd。

Mihomo 文档的“三方工具/客户端”页列出了大量使用或内置该内核的第三方项目，并特别说明：MetaCubeX 并不直接控制这些工具的开发，它们未必包含内核的最新功能与修复，非内核问题请反馈给各工具。各客户端如何内置这个内核，可以在档案页中对照：[Clash Verge Rev](/clients/clash-verge-rev/) 随安装包附带正式版与 Alpha 版两个内核程序，[Clash Party](/clients/clash-party/) 另外内置一个 Smart 内核，[FlClash](/clients/flclash/) 则在构建时把内核编译进应用。

README 与文档首页还规定：任何与 MetaCubeX 无关的下游项目，名称中不得包含 mihomo 一词。

## 主要能力（以 README 与文档为准）

内核分支的 README 列出的特性包括：

- 本地 HTTP / HTTPS / SOCKS 服务，支持认证；
- 支持 VMess、VLESS、Shadowsocks、Trojan、Snell、TUIC、Hysteria 等协议；
- 内置 DNS 服务器，支持 DoH / DoT 上游与 fake IP；
- 按域名、GEOIP、IP 段或进程分流的规则；
- 支持自动回退、负载均衡、按延迟自动选择的策略组；
- 远程代理集合（providers），节点列表可从远程获取；
- 部署在 Linux 网关上时，可配合 iptables 做 TCP 重定向。

官方文档的出站代理目录还列出 Hysteria2、AnyTLS、WireGuard、SSH 等更多类型，入站部分则有 TUN 等方式。具体字段以文档为准，本站不逐项复述；配置语法基础见 [YAML配置](/network/yaml/)，节点与策略组的含义见 [Clash节点知识](/clients/clash/nodes/)。README 的致谢列表还包括 [sing-box](/clients/sing-box/) 等项目。

## 仓库与文档的几个特殊之处

- **默认分支不是内核**：仓库默认分支 main 展示的 README 是一个与代理内核无关的 Python 项目；GitHub 仓库简介（description）字段同样与内核无关，本站不引用。内核代码与说明在 Meta 与 Alpha 分支。
- **许可证字段**：GitHub 按默认分支识别的许可证与内核分支 README 写明的 GPL-3.0 不一致，本站以 README 为准。
- **文档首页的代称**：文档首页的项目简介使用非正式的代称（以“虚空终端”指代本项目），没有用正式措辞说明与原版的关系；阅读时以各配置页面为准。
- **文档基于 Alpha 分支**：首页写明文档按最新 Alpha 分支编写，旧版本内核可能不支持其中部分功能。

## 版本通道与发布附件

发布页有两类条目：带版本号的正式版，以及一个标签为 `Prerelease-Alpha`、标记为 Pre-release 的滚动条目，后者同步 Alpha 分支代码、只保留最新一版。文档常见问题页解释：alpha 分支是最新提交分支，meta 分支每隔一段时间合并 alpha 的代码，meta 分支不一定比 alpha 更稳定。

最新正式版有一百多个附件，按系统、CPU 架构和编译方式区分。文档说明，官方构建通过 MetaCubeX 自己维护的 Go 分支编译，以继续支持较旧的 Windows 与 macOS。附件怎么选见 [Clash下载渠道](/clients/clash/download/)，版本面板的读法见 [Clash版本记录](/clients/clash/releases/)，Clash 家族的整体关系见 [Clash百科](/clients/clash/)。

## 资料来源与局限

- 内核特性、许可证与命名要求引用自 MetaCubeX/mihomo 内核分支 README 与官方文档；改名证据来自 GitHub 仓库跳转与 Meta-Docs 的修改历史。
- Clash Premium 的性质、CFW 与 CFA 的情况、hosts 行为差异引用自 Clash Verge Rev 文档；原版 Clash 仓库不可访问，本站无法独立核对原版资料。
- 改名时间与原因官方未说明，本站不作推测；版本号与发布时间以本页数据卡片为准。
