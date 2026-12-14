---
url: /clients/clash-party/
title: Clash Party：原 Mihomo Party 的桌面客户端
h1: Clash Party 档案：改名经过、Electron 架构与内置内核
description: Clash Party 是 mihomo-party-org 维护的 Mihomo 桌面图形客户端，原名 Mihomo Party，基于 Electron 构建，内置 Mihomo 与 Smart 两种内核。本页整理改名经过、主要功能、Smart 内核的工作方式、平台与安装包、官方渠道和兼容性资料。
keyword: Clash Party
secondary: [Mihomo Party, Clash Party是什么]
section: 客户端百科
breadcrumb: Clash Party
parent: /clients/clash/
published: 2026-12-12
updated: 2026-12-12
dataBlock: client-card
clientId: clash-party
related: [/clients/clash/, /clients/mihomo/, /clients/clash-verge-rev/, /clients/flclash/, /clients/clash/download/]
sources:
  - label: mihomo-party-org/clash-party README（GitHub）
    url: https://github.com/mihomo-party-org/clash-party
  - label: mihomo-party-org/clash-party Releases（GitHub，含改名相关的发布说明）
    url: https://github.com/mihomo-party-org/clash-party/releases
  - label: mihomo-party-org/clash-party package.json（Electron 依赖与 productName）
    url: https://github.com/mihomo-party-org/clash-party/blob/main/package.json
  - label: 旧仓库地址 mihomo-party-org/mihomo-party（现跳转到 clash-party）
    url: https://github.com/mihomo-party-org/mihomo-party
  - label: Clash Party 官网
    url: https://clashparty.org/
  - label: Clash Party 官网：安装指南
    url: https://clashparty.org/docs/install
  - label: Clash Party 官网：Smart 内核使用说明
    url: https://clashparty.org/docs/guide/smart-core
  - label: Mihomo 文档首页（下游项目命名要求）
    url: https://wiki.metacubex.one/
faq: []
indexable: false
---

Clash Party 是 mihomo-party-org 组织维护的开源桌面图形客户端，README 的自我介绍是“另一个 Mihomo 图形界面”（Another Mihomo GUI）。它原名 Mihomo Party，基于 Electron 构建，同时内置 Mihomo（Clash Meta）内核与项目自己的 Smart 内核，提供 Windows、macOS、Linux 安装包。官方渠道是 GitHub 发布页与官网 clashparty.org。

## 名称变化：从 Mihomo Party 到 Clash Party

改名的痕迹在仓库里都能找到：

- 发布历史中有一条发布说明写着“修改软件名称为 Clash Party”；更早的说明则记录过把 macOS、Linux 与 Windows 下的显示名称设为 “Mihomo Party”。
- 旧仓库地址 mihomo-party-org/mihomo-party 现在会跳转到 mihomo-party-org/clash-party。
- 仓库的 `package.json` 中，包名仍是 `mihomo-party`，产品名（productName）已是 `Clash Party`；GitHub 组织的显示名称也是 Clash Party。
- 改名之后的几版发布说明修复了“改名后升级提示 404”“改名后潜在的 macOS 安装失败”等问题；最新正式版的附件里仍保留一套以 `mihomo-party-` 开头的同版本文件。

发布说明没有解释改名原因。另一方面，Mihomo 官方文档首页写有“任何与 MetaCubeX 无关的下游项目名称中不得包含 mihomo 一词”的要求；两者之间是否有关，官方没有说明，本站不作推断。

## 技术构成：Electron 与两种内核

仓库根目录有 `electron-builder.yml`，`package.json` 的开发依赖中包含 electron，可以确认它是 Electron 应用。README 列出的特性包括：

- 一键开启 Smart Core 规则覆写，README 称其基于 AI 模型自动选择节点；
- 开箱即用、无需服务模式的 TUN；
- 多种配色主题；
- 支持大部分 Mihomo（Clash Meta）常用配置的修改；
- 内置 Smart 内核与 Mihomo（Clash Meta）内核；
- 通过 WebDAV 一键备份与恢复配置；
- 覆写功能，可修订配置文件；
- 深度集成 Sub-Store 管理订阅。

Mihomo 内核本身的说明见 [Mihomo内核](/clients/mihomo/)。

## Smart 内核做了什么

官网的 Smart 内核使用说明把这项功能描述为：根据用户使用习惯和节点质量自动选择节点。开启“使用自动 Smart 规则覆写”后：

- 配置中原有的 `url-test` 与 `load-balance` 策略组会被替换为 Smart 策略组，其他类型保持不变；
- 如果没有这两类策略组，则新增一个名为 “Smart Group” 的组，并把默认出站设为它；
- 可选的 LightGBM 开关会下载预训练模型，文档提醒它不一定适合你的网络环境；
- 数据收集开关会在本地记录连接与节点数据，用于训练自定义模型，文档写明数据仅在本地存储、不会上传；
- 策略模式可选粘性会话（默认）或轮询。

这些都是项目方的功能说明，“节点质量”如何计算、效果如何，本站没有验证。`url-test`、`load-balance` 等策略组的原始含义见 [Clash节点知识](/clients/clash/nodes/)。文档在“使用限制”中提醒，开启后会覆盖现有的 `url-test` 与 `load-balance` 组；已有自定义 Smart 规则的用户，文档建议关闭这项功能。

## 支持平台与安装包

依据 2026-12-12 读取的最新正式版发布说明与附件：

| 系统 | 提供的构建 |
| --- | --- |
| Windows 10/11 | 安装版与便携版，64 位、32 位、ARM64 |
| Windows 7/8 | 单独构建的安装版与便携版，64 位、32 位 |
| macOS | PKG，Intel 与 Apple Silicon；另有面向较旧 macOS 的单独构建 |
| Linux | DEB、RPM、PACMAN 包与 tar.gz，64 位与 ARM64 |

每个附件旁都有同名的 `.sha256` 校验文件。没有 Android 与 iOS 版本。附件命名规律见 [Clash下载渠道](/clients/clash/download/)，版本面板的读法见 [Clash版本记录](/clients/clash/releases/)；本站读取的最近 8 条发布记录均为正式版。

## 官方渠道

- **GitHub Releases**：仓库 mihomo-party-org/clash-party 的发布页。
- **官网**：clashparty.org（仓库主页字段指向它），官网下载按钮指向 GitHub 发布页；安装指南的 Windows 部分列出手动安装与 WinGet 两种方式，并说明安装版为 exe、便携版为 7z 压缩包。

README、官网首页与发布说明中都有第三方机场的推广内容，它们与软件功能无关，本站不转载这些链接，也不据此评价任何服务商。

## 订阅与兼容性

Clash Party 通过订阅导入 Mihomo 配置，并可借助集成的 Sub-Store 管理订阅。资料库 34 家品牌的资料只写“支持导入 Clash 等兼容客户端”，没有一家点名 Clash Party；因此本站不能把任何品牌的说法直接套用到 Clash Party 上，相关状态见 [客户端兼容性表](/compatibility/)。

同类桌面客户端可对比 [Clash Verge Rev](/clients/clash-verge-rev/)；家族整体关系见 [Clash百科](/clients/clash/)。

## 资料来源与局限

- 改名经过来自 Clash Party 的 GitHub 发布说明、`package.json` 与仓库跳转；功能与 Smart 内核说明引用自 README 与官网文档，属于项目方描述，本站未验证效果。
- 平台与校验文件信息来自 2026-12-12 读取的最新正式版附件，后续版本可能调整。
- 品牌兼容性资料中没有提到 Clash Party；版本号与发布时间以本页数据卡片为准。
