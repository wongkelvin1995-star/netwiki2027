---
url: /clients/v2rayn/releases/
title: v2rayN最新版本：正式版、预发布版与版本兼容性
h1: v2rayN 版本记录：区分正式版与预发布版，并在升级前处理兼容性
description: v2rayN最新版本应以GitHub上没有Pre-release标记的正式版为准。本页说明版本面板数据的来源与含义、正式版与预发布版的区别、两条发布线的发布说明摘要、主版本变化对用户的影响、客户端与内核之间的版本兼容性，以及升级前备份配置的做法。
keyword: v2rayN最新版本
secondary: [v2rayN版本兼容性, v2rayN预发布版, v2rayN不同版本的兼容性]
section: 客户端百科
breadcrumb: 版本记录
parent: /clients/v2rayn/
published: 2026-12-12
updated: 2026-12-12
dataBlock: v2rayn-releases
related: [/clients/v2rayn/, /clients/v2rayn/download/, /releases/, /network/xray/, /clients/v2rayn/troubleshooting/]
sources:
  - label: 2dust/v2rayN GitHub Releases（发布列表与 Pre-release 标记）
    url: https://github.com/2dust/v2rayN/releases
  - label: 当前正式版发布说明（GitHub，2026-12-12 核对）
    url: https://github.com/2dust/v2rayN/releases/tag/7.25.6
  - label: 当前预发布版发布说明（GitHub，2026-12-12 核对）
    url: https://github.com/2dust/v2rayN/releases/tag/8.0.4
  - label: 新主版本系列首个预发布版发布说明（GitHub）
    url: https://github.com/2dust/v2rayN/releases/tag/8.0.0
  - label: v2rayN Discussions：关于跳过证书验证 allowInsecure 参数被移除的说明
    url: https://github.com/2dust/v2rayN/discussions/9460
  - label: v2rayN Wiki：发布文件介绍
    url: https://github.com/2dust/v2rayN/wiki/Release-files-introduction
  - label: v2rayN Wiki：重要界面功能介绍（检查更新、备份和还原）
    url: https://github.com/2dust/v2rayN/wiki/Description-of-some-ui
  - label: v2rayN Wiki：未做界面设置的参数说明（guiConfigs 文件说明）
    url: https://github.com/2dust/v2rayN/wiki/Description-of-some-parameters
  - label: v2rayN Wiki：订阅功能说明（v2rayn:// 内部分享链接）
    url: https://github.com/2dust/v2rayN/wiki/Description-of-subscription
  - label: v2rayN 源码：GitHubReleaseSelector.cs（预发布版开关与锁定最高版本）
    url: https://github.com/2dust/v2rayN/blob/master/v2rayN/ServiceLib/Services/GitHub/GitHubReleaseSelector.cs
  - label: 2dust/v2rayNG 正式版发布说明（支持导入 v2rayn:// 链接）
    url: https://github.com/2dust/v2rayNG/releases/tag/2.3.15
  - label: 本站 CLIENT-SOURCES.json 与 release-history.json（GitHub Releases API 读取）
faq:
  - q: 可以只替换 v2rayN 里的内核，而不升级客户端吗？
    a: 可以把内核文件放进 bin 文件夹自行替换，但客户端会按自身版本生成配置，并对 sing-box 等内核设定可搭配的最高版本。内核一旦删改参数，旧客户端生成的配置可能无法启动，替换前应同时核对两边的发布说明。
indexable: false
---

查询v2rayN最新版本时要分两种看：GitHub Releases 上没有 Pre-release 标记的最近一次发布是最新正式版，带 Pre-release 标记的是预发布版。本站读取时两条线并存，而且预发布版已经进入新的主版本系列；具体版本号与发布时间以本页版本面板为准，正文不写死。

## 版本面板的数据从哪里来

面板读取本站的 CLIENT-SOURCES.json，由脚本通过 GitHub Releases API 生成，主要字段如下：

| 数据字段 | 含义 | 阅读时注意 |
| --- | --- | --- |
| 正式版版本与发布时间 | 最近一次未标记 Pre-release 的发布 | 与 GitHub 页面上的 Latest 标签指向同一发布 |
| 预发布版版本与发布时间 | 最近一次标记 Pre-release 的发布 | 不等于最新正式版 |
| 近期发布列表 | 最近若干次发布及其类型 | 可看出两条线交替的节奏 |
| 支持平台 | 根据正式版附件文件名判断 | 不是官方声明，官方平台表见 README |
| 核对时间 | 本站读取 API 的时间 | 之后的新发布需要重新核对 |

面板显示的v2rayN最新版本只反映读取时刻的状态，变动记录见 [客户端更新资讯](/releases/) 与 [客户端版本归档](/releases/archive/)；原始列表见 [v2rayN 的 GitHub Releases](https://github.com/2dust/v2rayN/releases)。

## 正式版与预发布版的区别

Pre-release 是发布者在 GitHub 上为某次发布设置的标记，表示它属于预发布性质，GitHub 的 Latest 标签不会指向这类发布。从本站读取的近期发布列表看，v2rayN 的正式版之间常夹着预发布版；而当前新主版本系列的多次发布，全部以预发布形式出现。

客户端内部也区分这两条线。源码中的发布选择逻辑显示，只有开启“检查 Pre-Release”选项时，检查更新才会把预发布版纳入候选；未开启时只选择正式版。

预发布版适合愿意提前试用并能自行排错的用户，不应被称为“最新正式版”；写资料时提到v2rayN最新版本，应注明是正式版还是预发布版。

## 两条发布线的说明摘要

以下归纳自本站核对时的发布说明原文（地址见本页来源），不代表本站验证过这些功能。

**当前正式版**的发布说明列出：

- 支持新版 sing-box 并锁定可搭配的最高版本，Xray 配置文件格式改为最新版本；
- 新增“通过代理检查更新”选项，核心设置界面加入 Mux 设置，调整 Clash API；
- 日志和临时文件默认 7 天自动清理，订阅更新可添加自定义 HTTP 标头；
- 新增阿塞拜疆语界面与 MASQUE 支持，并置顶说明 allowInsecure 参数被移除。

**当前预发布版**（新主版本系列）的发布说明列出：

- 新增 WebUI 与无头（headless）WebAPI，支持原生 AOT 编译；
- 加入 MASQUE WARP、订阅域名预解析、Xray 的 XDRIVE 传输，自定义出站支持多个出站；
- WPF 项目更名为 v2rayN.Windows，订阅分组增加 Group / Subscription 类型和“订阅更新工作流”；
- 右键菜单加入“移除不安全的配置”（依据 Xray 的安全要求），单个日志文件限制为 20M。

## 主版本变化对用户意味着什么

版本号第一位数字变化，通常意味着打包方式、项目结构或默认行为有较大调整。这次可以从官方文字中看到三类影响：

1. **下载文件变了**：附件新增 aot、WebAPI 与 .exe 等文件，《发布文件介绍》也改为按新系列编写，旧教程中的文件选择方法可能失效。
2. **默认行为变了**：发布说明写到“将所有路由规则替换为最终的出站路由规则”，并加入“移除不安全的配置”，原有配置升级后的表现可能与之前不同。
3. **使用方式扩展了**：新增 WebUI / WebAPI，意味着出现了不依赖桌面界面的运行方式。

新系列转为正式版之前，普通用户可以继续使用正式版；想试用的话，用单独的便携版文件夹，不要覆盖日常使用的那一份。

## 不同版本之间的兼容性

### 客户端与内核

v2rayN 只是生成配置并启动内核，所以兼容性首先发生在“客户端版本 × 内核版本”之间。正式版锁定了 sing-box 的最高版本，源码的发布选择逻辑也会遵守这个上限；自行换上更新的内核，可能超出客户端适配的范围。

反过来，内核升级也会让旧配置失效：官方讨论区说明，较新的 Xray 内核移除了 `allowInsecure`（跳过证书验证），带这一参数的节点会让内核无法启动，详见故障排查页。内核概念见 [Xray](/network/xray/) 与 [sing-box](/clients/sing-box/)。

### 配置数据

Wiki 说明配置保存在 guiConfigs 文件夹：`guiNDB.db` 是存放配置的数据库，不要手动修改；`guiNConfig.json` 是参数文件，修改前要先退出程序。“备份和还原”功能的对象正是整个 guiConfigs 文件夹，非 Windows 系统备份时文件扩展名需写成 zip。

### 跨客户端

v2rayN 定义的 `v2rayn://` 内部分享链接可以携带协议标准之外的字段；[v2rayNG](/clients/v2rayng/) 的正式版发布说明写明支持导入这种链接。两个客户端版本差距较大时，个别字段是否被识别，要以各自的发布说明为准。

### 历史版本的安全问题

Wiki 注明某一段历史版本的“检查更新”功能存在可能被中间人攻击的安全问题，受影响范围以 Wiki 原文为准；仍在使用旧版本的读者应通过 [v2rayN下载渠道](/clients/v2rayn/download/) 手动获取新版。

## 升级前的准备

1. 用“备份和还原”功能，或在退出程序后直接复制 guiConfigs 文件夹做备份。
2. 阅读目标版本的发布说明，特别留意“移除”“锁定”“格式改为”这类字样。
3. 便携版可以解压到新文件夹试用，旧文件夹留作回退；官方 FAQ 提到多份同时运行需修改本地监听端口。
4. 官方曾在特定情况下要求“全新下载覆盖更新，不能直接在旧版上升级”，遇到类似说明时照做。
5. 升级后如果无法连接，先看核心日志判断是否为配置不兼容，再参考 [v2rayN故障排查](/clients/v2rayn/troubleshooting/)。软件整体介绍见 [v2rayN百科](/clients/v2rayn/)。

## 资料来源与局限

本页依据 GitHub Releases 发布说明原文、v2rayN 官方 Wiki、官方讨论区关于 allowInsecure 的说明、源码中的发布选择逻辑，以及 v2rayNG 正式版发布说明整理；面板数据来自本站 CLIENT-SOURCES.json。

局限：摘要只是对原文的归纳，本站没有安装或测试任何版本，预发布版内容可能继续变化；兼容性分析基于官方文字说明。版本号与发布时间以页面顶部的版本面板为准。
