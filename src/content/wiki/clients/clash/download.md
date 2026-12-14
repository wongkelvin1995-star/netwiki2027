---
url: /clients/clash/download/
title: Clash下载：官方发布渠道与安装包识别
h1: Clash 家族下载渠道档案：发布页、附件命名与校验
description: Clash下载应该去哪里？本页整理 Mihomo、Clash Verge Rev、Clash Party、FlClash 的官方发布渠道，解释发布附件如何对应系统与 CPU 架构、哪些项目提供哈希校验文件，以及识别假冒下载站的要点。本站不托管安装包。
keyword: Clash下载
secondary: [Clash官方下载渠道, Clash安装包校验]
section: 客户端百科
breadcrumb: Clash下载
parent: /clients/clash/
published: 2026-12-12
updated: 2026-12-12
dataBlock: clash-download
related: [/clients/clash/, /clients/clash/releases/, /security/fake-clients/, /clients/mihomo/, /clients/flclash/]
sources:
  - label: MetaCubeX/mihomo Releases（GitHub）
    url: https://github.com/MetaCubeX/mihomo/releases
  - label: Mihomo 文档：安装（预编译二进制文件）
    url: https://wiki.metacubex.one/startup/
  - label: Mihomo 文档：常见问题（我应该下载哪一个文件）
    url: https://wiki.metacubex.one/startup/faq/
  - label: clash-verge-rev/clash-verge-rev Releases（GitHub）
    url: https://github.com/clash-verge-rev/clash-verge-rev/releases
  - label: Clash Verge Rev 文档：下载、安装与卸载
    url: https://clash-verge-rev.github.io/install.html
  - label: mihomo-party-org/clash-party Releases（GitHub）
    url: https://github.com/mihomo-party-org/clash-party/releases
  - label: Clash Party 官网：安装指南
    url: https://clashparty.org/docs/install
  - label: concord-net/FlClash README（GitHub）
    url: https://github.com/concord-net/FlClash
  - label: FlClash 官网（README 链接）
    url: https://concord-net.github.io/FlClash
  - label: GitHub Changelog：Releases now expose digests for release assets
    url: https://github.blog/changelog/2025-06-03-releases-now-expose-digests-for-release-assets/
faq:
  - q: 下载好的 Clash 客户端安装包，怎样确认没有被改动过？
    a: 计算文件的 SHA256，与项目提供的 .sha256 或 SHA256SUMS 文件比对；没有这类文件时，可与 GitHub 发布页为附件显示的摘要比对。一致只说明文件与发布页上的相同，不代表软件没有缺陷。
  - q: Mihomo 的发布页为什么有一百多个文件？
    a: 因为它按操作系统、CPU 架构和编译方式分别打包。文件名依次写明程序名、系统、架构，再加上 v1/v2/v3 指令集等级、goXXX 编译版本等标记，按设备对号入座即可，不需要全部下载。
indexable: false
---

Clash下载只有一个可靠答案：到各项目 GitHub 仓库的 Releases 页面获取。Clash Verge Rev 的文档写明它“目前仅通过 GitHub Release 发布”；原版 Clash 内核与 Clash for Windows 的发布仓库在 2026-12-12 查询时已经无法访问，任何自称提供它们下载的网站都无法核实来源。NetWiki 只整理渠道和识别方法，不托管、不镜像任何安装包。

## 各项目的官方发布渠道

| 项目 | 官方发布位置 | 仓库链接的文档站 | 官方文档列出的其他渠道 |
| --- | --- | --- | --- |
| Mihomo（内核） | [GitHub Releases](https://github.com/MetaCubeX/mihomo/releases) | `wiki.metacubex.one` | 文档“安装”页提供按系统筛选的二进制文件列表 |
| Clash Verge Rev | [GitHub Releases](https://github.com/clash-verge-rev/clash-verge-rev/releases) | `clash-verge-rev.github.io`（仓库主页字段为 `www.clashverge.dev`，内容相同） | WinGet；Scoop 被文档标注为社区维护，官方不为下游渠道的问题提供支持；Arch 系可用 AUR 包 |
| Clash Party | [GitHub Releases](https://github.com/mihomo-party-org/clash-party/releases) | `clashparty.org` | 官网安装指南的 Windows 部分列出手动安装与 WinGet 两种方式；官网下载按钮指向 GitHub 发布页 |
| FlClash | [GitHub Releases](https://github.com/concord-net/FlClash/releases) | `concord-net.github.io/FlClash` | README 列出自建 F-Droid 仓库与 Homebrew 安装方式 |
| Clash / Clash for Windows | 仓库无法访问（API 返回 404） | 无 | 本站不提供替代地址 |

部分项目的 README、文档首页和发布说明里夹带第三方服务的推广内容，那些链接不是软件的下载渠道，本站不转载。各项目的定位与关系见 [Clash百科](/clients/clash/)。

## 发布附件怎样对应系统与 CPU

下面的命名规律来自 2026-12-12 各项目最新正式版的真实附件列表，`<版本>` 表示版本号位置。

**Mihomo** 的文件名形如 `mihomo-<系统>-<架构>-<标记>-<版本>`。系统有 android、darwin（即 macOS）、freebsd、linux、windows；架构有 386、amd64、arm64、armv7、riscv64、loong64 等。官方文档的常见问题页解释了附加标记：`v1/v2/v3` 只出现在 amd64 上，表示 CPU 指令集等级；`goXXX` 表示用较旧的 Go 版本编译，用于兼容特定系统；`abi1/abi2` 对应龙芯 loongarch64 的 ABI 版本。Windows 附件是 `.zip`，其他多为 `.gz`，Linux 另有 `.deb`、`.rpm`、`.pkg.tar.zst`。它是内核程序，不带图形界面，详见 [Mihomo内核](/clients/mihomo/)。

**Clash Verge Rev** 的 Windows 安装包分 `x64-setup.exe` 与 `arm64-setup.exe`；带 `fixed_webview2` 的是内置 WebView2 运行环境的版本，文档说明它体积更大，只在系统缺少且无法安装 WebView2 时使用。macOS 用 `aarch64.dmg`（Apple 芯片）和 `x64.dmg`（Intel 芯片）；Linux 有 `amd64/arm64/armhf.deb` 与 `x86_64/aarch64/armhfp.rpm`。发布说明与文档都写明已不再支持 Windows 7。

**Clash Party** 的文件名形如 `clash-party-<系统>-<版本>-<架构>`，安装版以 `-setup.exe` 结尾，便携版以 `-portable.7z` 结尾。`windows` 对应 Windows 10/11，`win7` 是给 Windows 7/8 的单独构建；macOS 有 `macos` 与面向较旧系统的 `catalina` 两套 PKG；架构标记中 `ia32` 是 32 位，`x64` 是 64 位。同一发布里还保留了一套以旧名 `mihomo-party-` 开头的同版本附件，官方未说明用途。

**FlClash** 的文件名形如 `FlClash-<版本>-<系统>-<架构>`：Android 有 arm64、armv7、amd64 三种 APK（README 说明绝大多数手机选 arm64），Windows 有安装版与便携 zip，macOS 为 DMG，Linux 有 AppImage、deb、rpm。部分附件以 `FlClash-dev-` 开头，README 没有解释其用途，本站不作推测。

## 校验：哈希文件与签名

| 项目 | 发布页提供的校验材料 |
| --- | --- |
| Clash Party | 每个安装包旁有同名 `.sha256` 文件 |
| FlClash | 每个版本有一份 `SHA256SUMS` 汇总文件，官网下载区也列出 |
| Clash Verge Rev | 部分附件旁有 `.sig` 文件和 `latest.json`，发布说明未解释普通用户如何用它们手动校验 |
| Mihomo | 未单独提供哈希文件 |

GitHub 官方更新日志说明，平台会为上传到 Releases 的附件自动计算并显示 SHA256 摘要（digest），上传后不可更改。因此即使项目没有附带哈希文件，也可以把下载文件的 SHA256 与发布页显示的摘要对比。

哈希一致只能说明“你拿到的文件与发布页上的是同一个”，不代表软件本身没有缺陷。另外，FlClash 的 README 提到其 macOS 版本未经苹果公证（notarized），首次打开会被系统拦截；这类系统提示只应在确认文件来自官方发布页之后再处理。

## NetWiki 为什么不托管、不镜像安装包

一是来源单一：安装包只存在于项目自己的发布页，读者不必判断“镜像是否与原版一致”。二是时效：这些项目发布频繁，镜像很容易停留在旧版本。三是责任边界：本站是资料库，不是软件分发方，也不与任何项目存在授权或隶属关系。所以本站的 Clash下载页面只给出通往官方发布页的路径，而不是文件本身。版本号与发布时间由数据面板从 GitHub 读取，历史变化见 [Clash版本记录](/clients/clash/releases/)。

## 假冒下载站的常见特征

搜索“Clash下载”得到的结果里，可能混有名称相近的第三方站点。判断时可以对照以下特征：

- 域名没有出现在项目 README 或仓库主页字段里，却自称“官网”“中文官网”。
- 提供已经无法访问的项目（如 Clash for Windows）的“最新版”，或版本号比 GitHub 发布页还新。
- 安装包只放在网盘、群文件里，或者要求付费、注册后才能下载开源软件。
- 宣传“内置免费节点”“去广告修改版”，或要求先关闭杀毒软件、系统安全提示再安装。
- 文件名与官方附件的命名规律对不上，或者只有一个“通用安装包”。

遇到这些情况，回到 GitHub 发布页重新获取，更多案例见 [假冒客户端](/security/fake-clients/)。各客户端的具体档案可查看 [Clash Verge Rev](/clients/clash-verge-rev/)、[Clash Party](/clients/clash-party/) 与 [FlClash](/clients/flclash/)。

## 资料来源与局限

- 渠道信息来自各项目 README、官方文档站与 GitHub Releases 页；附件命名规律来自 2026-12-12 读取的最新正式版附件列表，后续版本可能调整命名。
- `.sig`、`latest.json` 与 `FlClash-dev-` 附件的用途，官方发布说明未解释，本站未作推测。
- 本页不是安装教程；安装、权限与系统设置问题请以各项目文档为准。
- 当前正式版本与平台信息以本页数据面板为准，正文不写具体版本号。
