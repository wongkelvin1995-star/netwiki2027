---
url: /network/xray/
title: Xray是什么？Xray-core与VLESS、REALITY概念
h1: Xray 百科：Project X 的 Xray-core 及 VLESS、XTLS、REALITY
description: Xray指Project X的代理内核Xray-core，由GitHub组织XTLS维护，最初从v2ray-core分叉而来。本页依据官方README与文档，解释它与v2ray-core的关系，VLESS、XTLS、REALITY的概念，日期式版本号与升级注意事项，以及哪些客户端以它为内核。
keyword: Xray
secondary: [Xray-core, Project X, Xray内核]
section: 网络百科
breadcrumb: Xray
parent: /network/
published: 2026-12-12
updated: 2026-12-12
dataBlock: client-card
clientId: xray-core
related: [/network/v2ray/, /clients/v2rayn/, /clients/v2rayng/, /clients/mihomo/, /clients/sing-box/, /compatibility/]
sources:
  - label: XTLS/Xray-core 项目 README（GitHub）
    url: https://github.com/XTLS/Xray-core
  - label: XTLS/Xray-core GitHub Releases
    url: https://github.com/XTLS/Xray-core/releases
  - label: Project X 官方文档首页（README 链接的 Official Website）
    url: https://xtls.github.io/
  - label: Project X 文档：大史记（项目历史、版本号规则变化）
    url: https://xtls.github.io/about/news.html
  - label: Project X 文档：设计目标
    url: https://xtls.github.io/development/intro/design.html
  - label: Project X 文档：下载安装（平台支持与安装包校验）
    url: https://xtls.github.io/document/install.html
  - label: Project X 文档：VLESS 出站（含 flow 流控与 XTLS 说明）
    url: https://xtls.github.io/config/outbounds/vless.html
  - label: Project X 文档：REALITY
    url: https://xtls.github.io/config/transports/reality.html
  - label: Project X 文档：VMess 出站
    url: https://xtls.github.io/config/outbounds/vmess.html
  - label: v2rayN Wiki：发布文件介绍（发布包含 Xray 内核）
    url: https://github.com/2dust/v2rayN/wiki/Release-files-introduction
  - label: v2rayN Discussions：关于跳过证书验证 allowInsecure 参数被移除的说明
    url: https://github.com/2dust/v2rayN/discussions/9460
  - label: 2dust/v2rayNG 项目 README
    url: https://github.com/2dust/v2rayNG
  - label: 本站 CLIENT-SOURCES.json（许可证、发布列表与平台字段）
faq: []
indexable: false
---

Xray 指 Project X 的核心程序 Xray-core，是一个按配置文件运行的代理平台，源代码由 GitHub 组织 XTLS 维护，许可证为 MPL-2.0。官方 README 写明，Xray-core 的第一个版本是从 v2fly 的 v2ray-core 分叉而来，此后累积了大量改动；VLESS、XTLS、REALITY 这几个名字都与这个项目直接相关。桌面客户端 v2rayN 的发布包自带 Xray 内核，Android 客户端 v2rayNG 也支持它。

## Project X 与 Xray-core

README 的第一句是：Project X 源于 XTLS 协议，提供 Xray-core 和 REALITY 等一系列网络工具。官方文档站是 [xtls.github.io](https://xtls.github.io/)，README 把它称为 Project X Official Website。

文档的“设计目标”一页把 Xray 内核定位为一个平台：提供必要的网络代理功能，便于在其上二次开发；并以跨平台为首要原则。架构分为三层：

| 层 | 作用 |
| --- | --- |
| 应用层 | 分发、路由、内置 DNS、代理管理等通用模块 |
| 代理层 | 入站代理与出站代理，两者互相独立 |
| 传输层 | 与数据传输相关的工具模块 |

官方 Release 覆盖 Windows、macOS、Linux、FreeBSD、OpenBSD 等平台；Windows 7 因 Go 官方停止支持，需要使用带 -win7 后缀的单独构建。下载包可通过 SHA1 / SHA256 摘要和可复现构建校验。本页面板中的平台字段由本站根据正式版附件文件名判断。

## 与 v2ray-core 的关系

两者是“同源分叉、各自演进”的关系。Xray-core README 的致谢部分写明第一个版本分叉自 v2fly-core 的某次提交；文档“大史记”对第一个版本的描述是“基于 v2ray-core 修改而来，改动较大”。

此后两个项目在多个方面分道扬镳：

- **许可证**：V2Ray 为 MIT，Xray-core 为 MPL-2.0。
- **版本号**：Xray 在历史公告中宣布弃用传统版本号，改用发版日期作为版本号，并取消按功能排期的版本规划。
- **配置细节**：Xray 陆续移除了 VMess 的 MD5 认证、MTProto 等旧代码；VMess 的时间容差，Xray 文档写的是 120 秒，V2Fly 文档写的是 90 秒。

因此同一份配置不能默认在两个内核间通用。V2Ray 一侧的概念见 [V2Ray](/network/v2ray/) 词条，系统性的横向比较留给原创研究文章。

## VLESS、XTLS 与 REALITY：概念速览

以下只做概念层面的说明，不涉及部署或使用步骤：

| 名称 | 官方文档的定义（概括） | 需要知道的要点 |
| --- | --- | --- |
| VLESS | 无状态的轻量传输协议，分入站与出站 | 以 UUID 认证；不依赖系统时间；原则上必须配合传输安全层使用 |
| XTLS | 在 VLESS 的 `flow`（流控）字段中选择的算法，如 `xtls-rprx-vision` | 只在 TCP + TLS / REALITY 等特定搭配下可用；Linux 下满足条件时可启用 Splice 减少数据拷贝 |
| REALITY | 对 TLS 的一种修改，借用目标站点的 TLS 外观与握手特征完成伪装 | 只能与 RAW、XHTTP、gRPC 三种传输方式组合 |
| VMess | 加密传输协议，V2Ray 文档中同样有这一协议 | 依赖系统时间，UTC 误差需在 120 秒内 |

TLS 本身的概念可参考 [HTTPS](/network/https/) 词条。需要注意，这些协议名称出现在订阅或宣传里，只说明使用了哪类技术，并不保证某个客户端能导入对应订阅。

## 哪些客户端以 Xray 为内核

- **v2rayN**：官方《发布文件介绍》说明发布包内含 Xray、sing-box、mihomo 三个内核，详见 [v2rayN百科](/clients/v2rayn/)。
- **v2rayNG**：README 写明支持 Xray core，内核以 AndroidLibXrayLite 等库的形式集成，详见 [v2rayNG](/clients/v2rayng/)。
- **README 中的其他客户端**：Xray-core README 按 OpenWrt、Windows、Android、iOS / macOS、Linux 等平台维护了一份 GUI 客户端列表，并写明收录条件：核心体验必须建立在 Xray-core 之上并遵循其协议选择与安全要求，仅把它当作可替换内核的项目不符合条件，此外还有维护时长与星标数要求。

README 另有一份“支持 VLESS、XTLS、REALITY 等”的列表，其中包括 [Shadowrocket](/clients/shadowrocket/) 等 iOS 应用，以及 [Mihomo内核](/clients/mihomo/) 和 [sing-box](/clients/sing-box/) 这样的其他内核。这份列表只说明它们支持其中部分协议，并不表示它们运行的是 Xray-core；mihomo 与 sing-box 本身就是独立的内核，功能覆盖范围也不一定相同。订阅能否导入要看具体客户端与订阅内容，见 [客户端兼容性表](/compatibility/)。

## 升级与版本号注意事项

Xray-core 的版本号看起来像日期，这是有意的设计，具体版本见本页面板。官方历史公告还说明了几条与升级相关的原则：日常版本中提醒迁移，跨年的新版本删除旧代码并可能引入不兼容变更；某些版本移除大量过时配置时，会提示升级前按文档严格检查配置文件。

一个典型例子是 TLS 设置中的 `allowInsecure`（跳过证书验证）。v2rayN 官方讨论区说明，较新的 Xray 内核已移除这一参数并改用 `pinnedPeerCertSha256` 证书固定，仍带该参数的节点会导致内核无法启动。对使用图形客户端的人来说，内核往往随客户端一起更新，所以客户端与内核的版本需要一起核对。其他相关术语可在 [网络知识百科](/network/) 查到。

## 资料来源与局限

本页依据 XTLS/Xray-core 的 README 与 Releases、Project X 官方文档（大史记、设计目标、下载安装、VLESS、REALITY、VMess），v2rayN 的发布文件介绍与官方讨论区，以及 v2rayNG README 整理。许可证、发布列表与平台字段均读取自本站 CLIENT-SOURCES.json。

局限：XTLS 的原理文档在官方站点上篇幅很短，本页只转述配置文档中可核对的部分；协议细节随版本快速变化，以当期文档为准。本站没有运行或测试过 Xray-core。当前版本请查看页面顶部的版本面板；相关工具的使用须遵守所在地法律法规与服务条款。
