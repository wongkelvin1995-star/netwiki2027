---
url: /clients/v2rayn/download/
title: v2rayN下载：官方渠道、安装包命名与校验方法
h1: v2rayN 下载渠道档案：如何辨认 GitHub Releases 里的官方附件
description: v2rayN下载只有一个官方渠道：2dust/v2rayN 仓库的 GitHub Releases。本页解释发布附件按系统、架构和界面类型的命名规律，安装包是否自带内核，运行环境要求，GPG 签名与 SHA-256 校验习惯，以及假冒下载站的常见特征。
keyword: v2rayN下载
secondary: [v2rayN官方下载, v2rayN安装包, v2rayN下载地址]
section: 客户端百科
breadcrumb: 下载渠道
parent: /clients/v2rayn/
published: 2026-12-12
updated: 2026-12-12
dataBlock: v2rayn-download
related: [/clients/v2rayn/, /clients/v2rayn/releases/, /security/fake-clients/, /clients/v2rayng/, /clients/v2rayn/troubleshooting/]
sources:
  - label: 2dust/v2rayN 项目 README（下载、支持平台、GPG 签名校验）
    url: https://github.com/2dust/v2rayN
  - label: 2dust/v2rayN GitHub Releases
    url: https://github.com/2dust/v2rayN/releases
  - label: 当前正式版发布页与附件列表（GitHub，2026-12-12 核对）
    url: https://github.com/2dust/v2rayN/releases/tag/7.25.6
  - label: 当前预发布版发布页与附件列表（GitHub，2026-12-12 核对）
    url: https://github.com/2dust/v2rayN/releases/tag/8.0.4
  - label: v2rayN Wiki：发布文件介绍
    url: https://github.com/2dust/v2rayN/wiki/Release-files-introduction
  - label: v2rayN Wiki：常见问题（.NET 依赖、Windows 7、Windows arm64）
    url: https://github.com/2dust/v2rayN/wiki/Faq
  - label: v2rayN 构建脚本 build.yml（dotnet publish 自包含参数）
    url: https://github.com/2dust/v2rayN/blob/master/.github/workflows/build.yml
  - label: v2rayN 源码：简体中文界面资源 ResUI.zh-Hans.resx
    url: https://github.com/2dust/v2rayN/blob/master/v2rayN/ServiceLib/Resx/ResUI.zh-Hans.resx
  - label: 本站 CLIENT-SOURCES.json（GitHub Releases API 读取的附件信息）
faq:
  - q: v2rayN 的下载包里已经带有内核吗？
    a: 带有一部分。官方《发布文件介绍》写明发布包内含 Xray、sing-box 和 mihomo 三个内核文件；hysteria2、naiveproxy 等其他内核需要使用者自行从各自的官方仓库获取，再放进程序目录下的 bin 文件夹。
  - q: v2rayN 文件名里的 desktop 和 aot 分别是什么意思？
    a: 在 Windows 附件中，不带 desktop 的是 WPF 界面版本，带 desktop 的是 Avalonia UI 界面版本；aot 表示采用 AOT 编译的版本，本站核对时只出现在预发布版的附件里，选择前应先看该发布的说明。
indexable: false
---

v2rayN下载的官方渠道只有一个：开发者 2dust 的 GitHub 仓库 2dust/v2rayN 的 Releases 页面，README 的“下载”一节只给出了这个地址。本站不提供镜像、网盘或任何替代下载地址；当前正式版和预发布版的版本号与发布页入口见本页数据面板。

## 官方渠道只有 GitHub Releases

README 的 Download 部分写的是“在这里下载最新版本”，链接到 [2dust/v2rayN 的 Releases 页面](https://github.com/2dust/v2rayN/releases)。README 没有列出应用商店、官方网盘或其他分发站点，所以搜索“v2rayN下载”时出现的其他站点，都不属于 README 认可的渠道。

Releases 页面上同时存在两类发布：正式版，以及标记为 Pre-release 的预发布版。只想使用正式版的读者，应找没有 Pre-release 标记、带 Latest 标签的那一条，而不是直接打开列表最上方的发布。两条线的区别见 [v2rayN版本记录](/clients/v2rayn/releases/)。

v2rayN 只有桌面版本。README 提示手机版是 [v2rayNG](/clients/v2rayng/)，它在自己的仓库单独发布，不要在本仓库的附件里寻找 Android 安装包。

## 发布附件的命名规律

附件文件名大致遵循“v2rayN-系统-架构-变体.扩展名”的结构。下表根据本站核对的正式版附件列表与官方《发布文件介绍》整理：

| 文件名位置 | 取值示例 | 含义 |
| --- | --- | --- |
| 系统 | windows、linux、macos | 目标操作系统；linux-rhel 表示面向 Fedora / Red Hat 的 rpm 包 |
| 架构 | 64、86、arm64、riscv64、loong64 | 64 指 x64，86 指 x86 |
| 界面变体 | 无后缀、desktop | Windows 上无后缀为 WPF 界面，desktop 为 Avalonia UI 界面 |
| 扩展名 | zip、deb、rpm、dmg | zip 为便携版；deb 用于 Debian / Ubuntu，rpm 用于 Fedora / Red Hat；dmg 为 macOS 安装包 |
| 签名文件 | .sig、public-key.asc | 每个安装包对应一个签名文件，另附一份公钥 |

按 Wiki 的说明，zip 包解压后即可运行，数据保存在程序所在文件夹；非 zip 格式属于安装版，数据保存在系统规定的用户目录中。

预发布版的附件与正式版并不相同。本站核对的预发布版附件中新增了带 aot 的包（Wiki 注明为 AOT 编译版本）、Windows 的 .exe 文件，以及带 WebAPI 的包（发布说明称新增了无头 WebAPI 与 WebUI 功能）。《发布文件介绍》目前没有解释 .exe 文件的用途，选择前应以发布页说明为准。

旧教程里出现的文件名也不能照搬：较早的发布曾提供名称带 Core 的压缩包，之后又出现过带 SelfContained、AppImage 的附件，这些名称在本站核对的当前正式版附件中都已经不存在。

## 安装包里有没有内核

当前附件的文件名中已经没有“带内核 / 不带内核”的区分。官方《发布文件介绍》的说法是：发布包中含部分内核文件（Xray、sing-box、mihomo），方便直接使用；其他内核需要自己下载。

| 内核 | 是否随发布包提供 | 相关词条 |
| --- | --- | --- |
| Xray | 是 | [Xray](/network/xray/) |
| sing-box | 是 | [sing-box](/clients/sing-box/) |
| mihomo | 是 | [Mihomo内核](/clients/mihomo/) |
| v2fly、hysteria2、naiveproxy、tuic 等 | 否，需自行获取后放入 bin 文件夹 | — |

对 Windows 用户，Wiki 另给出了由 2dust 维护的其他内核压缩包仓库地址。无论来源如何，单独下载的内核都应来自该内核项目的官方发布页。

## 运行环境与系统要求

- **系统版本**：Wiki 列出的最低要求是 Windows 10、macOS 13.6，以及 Debian 12、Ubuntu 24.04、Fedora 36、Red Hat 9 及以上的发行版。这一页按新主版本系列编写，使用旧系统的读者应先核对。
- **.NET 运行环境**：官方 FAQ 的 Windows 7 条目提到 v2rayN 依赖 .NET；而仓库构建脚本以 .NET 自包含（self-contained）方式发布，README 和《发布文件介绍》都没有把安装运行库列为前置步骤。
- **Windows 7 与 arm64**：FAQ 对两者的态度都是“理论上可以”，Windows 7 还需要各内核的特殊构建，arm64 则因系统支持不佳而不能保证可用。
- **macOS 提示“已损坏”**：Wiki 说明 dmg 安装包没有签名，安装后系统会提示应用已损坏，处理办法写在《发布文件介绍》中。这一提示本身不能证明文件被篡改，也不能证明文件是正版，仍需做下面的校验。

## 校验下载文件的习惯

1. **GPG 签名**：README 说明发布文件使用 GPG 签名，可用于校验真实性与完整性，预防镜像站、运营商或 CDN 劫持，并公布了公钥指纹。核对时以 README 中的指纹为准，不要相信第三方页面转贴的指纹。
2. **SHA-256 摘要**：本站通过 GitHub Releases API 读取附件信息时，可以看到每个文件都带有 sha256 摘要。下载后在本地计算同一算法的哈希值并逐字比对，可以发现下载不完整或被替换的文件。
3. **对照附件列表**：每次完成v2rayN下载后，手里的文件名应能在对应发布页的附件列表中找到，大小也应一致；对不上的文件不要运行。

```text
发布页附件：v2rayN-示例系统-示例架构.zip   sha256:（64 位十六进制字符串）
本地文件：  同名文件                       本地计算得到的 SHA-256
判断：      两串字符完全一致才算通过
```

## 假冒下载站的常见特征

- 域名不是 github.com，却自称“v2rayN 官网”“中文官网”“官方下载站”。
- 声称提供“汉化版”“内置节点版”“免费加速版”；而官方仓库的界面资源本身已包含简体中文。
- 要求先注册、付费、关注公众号或输入邀请码才能下载。
- 文件通过网盘、群文件转发，无法对应到任何一次官方发布，或文件名与官方命名规律不符。
- 要求关闭安全软件、以管理员身份运行来源不明的安装程序。

遇到以上特征时应停止下载，更多识别方法见 [假冒客户端](/security/fake-clients/)。下载后如果出现无法启动、内核缺失等情况，可参考 [v2rayN故障排查](/clients/v2rayn/troubleshooting/)；软件整体定位见 [v2rayN百科](/clients/v2rayn/)。

## 资料来源与局限

本页依据 2dust/v2rayN 的 README、GitHub Releases 页面及本站经 GitHub API 读取的正式版与预发布版附件列表、官方 Wiki 的《发布文件介绍》和常见问题，以及仓库中的构建脚本整理。历史文件名来自 GitHub API 返回的旧版本附件列表。

局限：附件命名会随版本变化，《发布文件介绍》按新主版本系列编写，与当前正式版不完全一致；预发布版中 .exe 文件的用途官方暂未说明。本站没有运行或测试过任何安装包，只核对了文件名与官方文字说明。版本号、发布时间与附件入口以本页数据面板和 GitHub 发布页为准。
