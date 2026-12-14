---
url: /clients/flclash/
title: FlClash：基于 Flutter 的多平台 Mihomo 客户端
h1: FlClash 档案：仓库迁移、平台覆盖与官方发布渠道
description: FlClash 是内置 Mihomo（Clash Meta）内核、用 Flutter 构建的开源代理客户端，覆盖 Android、Windows、macOS 与 Linux，仓库已从 chen08209 转移到 concord-net。本页整理其技术构成、安装包、官方渠道、更新通道与订阅导入方式。
keyword: FlClash
secondary: [FlClash是什么, FlClash安卓版]
section: 客户端百科
breadcrumb: FlClash
parent: /clients/clash/
published: 2026-12-12
updated: 2026-12-12
dataBlock: client-card
clientId: flclash
related: [/clients/clash/, /clients/mihomo/, /clients/clash-verge-rev/, /clients/clash-party/, /clients/clash/download/]
sources:
  - label: concord-net/FlClash README（GitHub）
    url: https://github.com/concord-net/FlClash
  - label: concord-net/FlClash README_zh_CN（GitHub）
    url: https://github.com/concord-net/FlClash/blob/main/README_zh_CN.md
  - label: concord-net/FlClash Releases（GitHub）
    url: https://github.com/concord-net/FlClash/releases
  - label: 旧仓库地址 chen08209/FlClash（现跳转到 concord-net/FlClash）
    url: https://github.com/chen08209/FlClash
  - label: FlClash 官网（下载与更新日志）
    url: https://concord-net.github.io/FlClash
  - label: Mihomo 文档：三方工具/客户端
    url: https://wiki.metacubex.one/startup/client/client/
faq: []
indexable: false
---

FlClash 是一款开源、无广告的多平台代理客户端，README 的介绍是“基于 ClashMeta 的多平台代理客户端”。它用 Flutter 构建界面，内置 mihomo（Clash.Meta）内核，一个应用覆盖 Android、Windows、macOS 与 Linux。仓库原本在 chen08209/FlClash，现已转移到 concord-net 组织名下，旧地址会自动跳转。

## 仓库迁移：从 chen08209 到 concord-net

2026-12-12 本站打开旧地址 github.com/chen08209/FlClash 时，GitHub 自动跳转到 concord-net/FlClash；本站的客户端注册表也把前者登记为“原仓库”。迁移原因官方没有说明。

迁移后，一些旧地址仍在使用：README 中的 Homebrew 安装命令仍使用 `chen08209/tap`，自建 F-Droid 仓库也托管在 chen08209 的 GitHub Pages 上；Mihomo 文档的“三方工具/客户端”列表仍链接旧仓库地址，并把 FlClash 标为“维护中”。这些都属于同一个项目。

需要区分的是名称相近的其他项目，例如 Mihomo 文档同一列表里另有一个 FlClashX，它是独立的仓库，本页内容不适用于它。名称相近、来源不同的软件，是 [假冒客户端](/security/fake-clients/) 常见的切入点。

## 技术构成：Flutter、Go 内核与 Rust 库

README 的“从源码构建”部分写明，构建需要 Flutter、Go 与 Rust，Go 编写的内核和 Rust 库会在 Flutter 构建过程中一并编译。也就是说，FlClash 不是给现成内核套一个外壳，而是把 mihomo 内核编译进应用本身。内核的说明见 [Mihomo内核](/clients/mihomo/)。

README 列出的主要功能：

- mihomo 内核提供规则分流、代理组、延迟测试、系统代理与 TUN 模式；
- 配置可来自订阅链接或文件，带内置编辑器、覆写脚本，可自定义规则、代理和代理组；
- 实时查看连接、请求、DNS 查询与日志；
- 通过 WebDAV 或本地文件备份与恢复；
- Android 上有快捷设置磁贴、分应用代理与 Android TV 支持，桌面端有托盘菜单与全局快捷键；
- 以 GPL-3.0 许可证开源，无广告。

官网的更新日志中还有一条与隐私相关的记录：Android 版不再包含 Firebase 分析与崩溃报告。

## 支持平台与安装包

| 平台 | 安装包（README 与最新正式版附件） | 说明 |
| --- | --- | --- |
| Android | arm64、armv7、amd64 三种 APK | README 说明绝大多数手机选 arm64 |
| Windows | 安装程序或便携 zip，x64 与 ARM64 | ARM 笔记本选 ARM64 |
| macOS | DMG，Apple Silicon 与 Intel | README 提到 macOS 版未经苹果公证 |
| Linux | deb、rpm 与 AppImage，x64 与 ARM64 | GNOME 显示托盘图标需额外扩展 |

FlClash 是本站 Clash 专题中唯一同时提供 Android 与桌面安装包的图形客户端，没有 iOS 版本。

每个版本附带一份 `SHA256SUMS` 汇总文件，官网下载区也列出了它；部分附件以 `FlClash-dev-` 开头，README 没有解释其用途。macOS 版未经公证，首次打开会被系统拦截，README 给出了处理方法；这类系统提示只应在确认文件来自官方发布页之后再处理。附件命名与校验方式见 [Clash下载渠道](/clients/clash/download/)。

## 官方渠道与更新通道

- **GitHub Releases**：concord-net/FlClash 的发布页。
- **官网**：concord-net.github.io/FlClash（仓库主页字段指向它），会根据访问设备预选对应文件，并展示更新日志。
- **自建 F-Droid 仓库**与 **Homebrew**：均由 README 列出。
- README 还列出一个 Telegram 频道用于公告，问题与功能请求则提交到 GitHub Issues。

近期发布记录中，正式版之间穿插着带 `-pre`、`-rs` 后缀的预发布版；官网更新日志提到，应用设置里可以选择接收正式版还是预发布版更新，并且可以在应用内下载、安装更新。读版本面板时注意区分两者，详见 [Clash版本记录](/clients/clash/releases/)。

## 订阅导入与兼容性

README 说明，打开 `clash://install-config?url=<经 URL 编码的订阅链接>` 形式的链接即可把订阅导入 FlClash，`clashmeta://` 与 `flclash://` 开头的链接同样可用。Android 端还可以通过 Tasker 等自动化应用调用启动、停止、切换代理的动作。

资料库 34 家品牌的资料只写“支持导入 Clash 等兼容客户端”，没有一家点名 FlClash，本站也没有验证记录，不能把品牌说法直接套用到 FlClash 上。订阅机制见 [Clash订阅兼容性](/clients/clash/subscription/)；同类桌面客户端可对比 [Clash Verge Rev](/clients/clash-verge-rev/)，家族关系见 [Clash百科](/clients/clash/)。

## 资料来源与局限

- 项目介绍、功能、平台、构建方式与渠道引用自 FlClash 的 README 与官网；仓库迁移依据 GitHub 跳转与本站客户端注册表。
- 附件与校验文件信息来自 2026-12-12 读取的最新正式版；`-rs` 后缀与 `FlClash-dev-` 附件的含义官方未说明。
- 品牌兼容性资料未提及 FlClash；版本号与发布时间以本页数据卡片为准。
