---
url: /security/fake-clients/
title: 假冒客户端识别：安装包来源、校验与签名
h1: 假冒客户端防范：把安装包追溯到官方发布页
description: 假冒客户端指冒用 Clash、v2rayN、Shadowrocket 等名称的仿冒下载站和重新打包的安装包。本页说明如何把安装包追溯到 GitHub Releases 或 App Store 商品页，如何用 SHA-256、GPG 与系统签名信息核对文件，以及如何识别来源不明的Clash安装包。
keyword: 假冒客户端
secondary: [仿冒下载站, 安装包校验, 如何识别来源不明的Clash安装包]
section: 网络安全
breadcrumb: 假冒客户端
parent: /security/
published: 2026-12-12
updated: 2026-12-12
dataBlock: none
related: [/clients/clash/download/, /clients/v2rayn/download/, /clients/shadowrocket/download/, /clients/clash/, /security/]
sources:
  - label: 2dust/v2rayN 项目 README（GitHub，含 GPG 签名校验说明）
    url: https://github.com/2dust/v2rayN
  - label: 2dust/v2rayNG 项目 README（GitHub）
    url: https://github.com/2dust/v2rayNG
  - label: clash-verge-rev/clash-verge-rev 项目 README（GitHub）
    url: https://github.com/clash-verge-rev/clash-verge-rev
  - label: concord-net/FlClash 项目 README（GitHub）
    url: https://github.com/concord-net/FlClash
  - label: Shadowrocket App Store 商品页（美国区）
    url: https://apps.apple.com/us/app/shadowrocket/id932747118
  - label: Microsoft Learn：Get-FileHash
    url: https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/get-filehash
  - label: Microsoft Learn：Get-AuthenticodeSignature
    url: https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.security/get-authenticodesignature
  - label: Apple 支持：Safely open apps on your Mac
    url: https://support.apple.com/en-us/102445
faq:
  - q: 网上还能搜到 Clash for Windows 的“最新版”，可以下载吗？
    a: 不建议。本站 2026-12-12 查询时，GitHub API 对 Clash for Windows 原仓库返回 404，原始发布渠道已不可访问，所谓“最新版”无从追溯。本站不提供替代下载地址，仍在维护的项目见 Clash 百科。
indexable: false
---

假冒客户端，指冒用知名客户端名称、图标或说明的下载站和安装包，既包括完全仿冒的程序，也包括在开源版本基础上重新打包的版本。识别的核心只有一条：能否把手里的安装包追溯到项目的原始发布渠道，也就是 GitHub 仓库的 Releases 页或 App Store 商品页。追溯不到的，名字再像也不应安装。

## 常见形态

假冒客户端常见的形态有以下几种：

- **仿冒下载站**：域名和页面风格与项目相似，常出现在搜索结果或广告位，提供“中文版”“官方版”下载。
- **重新打包的安装包**：在开源版本上改动，夹带其他程序、预置订阅或修改默认设置。
- **网盘与群文件分发**：所谓“免安装版”“绿色版”“内置节点版”。资料库 34 家品牌的资料都写明，网盘分发的客户端不是官方渠道。
- **冒名的品牌客户端**：仿冒机场品牌自己的官方客户端，诱导登录以骗取账号。
- **来源不明的 IPA、APK**：绕开应用商店分发的 iOS 或 Android 安装包。

## 第一步：找到真正的发布源头

| 客户端 | 原始发布渠道 | 需要注意的事实 |
| --- | --- | --- |
| v2rayN | [GitHub Releases](https://github.com/2dust/v2rayN/releases) | README 说明发布文件使用 GPG 签名，并给出公钥指纹 |
| Clash Verge Rev | [GitHub Releases](https://github.com/clash-verge-rev/clash-verge-rev/releases) | README 区分 Stable 正式版与 AutoBuild 滚动更新版 |
| FlClash | [GitHub Releases](https://github.com/concord-net/FlClash/releases) | README 另列项目网站、F-Droid 仓库（附指纹）与 Homebrew；仓库已从 chen08209/FlClash 转移 |
| Shadowrocket | [App Store 商品页](https://apps.apple.com/us/app/shadowrocket/id932747118) | 商品页显示开发者为 Shadow Launch Technology Limited |
| Clash for Windows、原版 Clash 内核 | 无 | 2026-12-12 查询时 GitHub API 对两个仓库都返回 404，本站不提供替代下载地址 |
| 原版 Clash Verge | 不再更新 | GitHub 显示仓库已归档，延续开发的是 [Clash Verge Rev](/clients/clash-verge-rev/) |

各客户端更完整的渠道说明，见[Clash下载渠道](/clients/clash/download/)、[v2rayN下载渠道](/clients/v2rayn/download/)与[Shadowrocket下载渠道](/clients/shadowrocket/download/)。

## 第二步：核对文件本身

**哈希值**：微软文档说明，Get-FileHash 默认使用 SHA256 计算文件哈希；文件内容哪怕只改动一个字符，哈希值也会改变。如果项目在发布页公布了哈希值，可以拿计算结果与之比对；项目没有公布时，这一步就无从比对。

```powershell
Get-FileHash .\example-setup.exe -Algorithm SHA256
Get-AuthenticodeSignature .\example-setup.exe
```

上面的文件名为示例。第二条命令用于读取 Windows 可执行文件的 Authenticode 签名信息，文件未签名时相关字段为空。开源项目是否做这类签名因项目而异，“未签名”本身不等于假冒，但“签名者与项目无关”是明显的警示。

**GPG 签名**：v2rayN 与 v2rayNG 的 README 说明，发布文件使用 GPG 签名，用于校验真实性和完整性，防止镜像站、运营商或 CDN 劫持；公钥指纹以 README 原文为准。

**macOS 的系统提示**：Apple 支持文档说明，App Store 之外的软件会检查是否来自已识别的开发者，并要求经过公证。需要注意，[FlClash](/clients/flclash/) 的 README 自己写明其 macOS 版未经公证，首次打开会被系统拦截。所以“被拦截”与“没被拦截”都不能单独证明真伪，判断依据仍然是来源。

## 如何识别来源不明的Clash安装包

Clash 系列是假冒客户端的重灾区，原因是名称混乱：原版 Clash 内核与 Clash for Windows 的仓库已经无法访问，原版 Clash Verge 已归档，仍在开发的多是基于 Mihomo 内核的新项目，各项目的关系见[Clash百科](/clients/clash/)。出现下面任一特征，都应视为来源不明：

1. 自称“Clash for Windows 最新版”或“原版 Clash 官方下载”——它们的原始仓库已不可访问，无从追溯。
2. 下载链接不指向上表中的 GitHub 仓库，而是网盘、短链接或陌生域名。
3. 文件名、文件类型与 Releases 页列出的发布文件对不上。
4. 安装包自带订阅、“免费节点”，或要求先注册某个机场账号。
5. 页面自称“官方中文版”，但项目本身并没有这样的发布。

## 品牌官方客户端同样只走官方入口

资料库 34 家品牌的资料都写明，官方客户端的下载渠道仅限官网（其中 1 家写作“仅限官网用户中心”）；部分品牌的 iOS 端通过名为 Nextin 的应用登录，获取方式以品牌说明为准。资料库收录的 2026-11-06 通知也建议只通过官方网站的下载入口获取客户端。冒名的品牌客户端同样属于假冒客户端，收到自称客服私下发来的安装包时，先通过官网公布的渠道确认对方身份。更多威胁类型见[网络安全](/security/)总览。

## 资料来源与局限

- 发布渠道与签名说明来自 v2rayN、v2rayNG、Clash Verge Rev、FlClash 的 README 与 Shadowrocket 的 App Store 商品页；仓库 404 与归档状态来自本站 2026-12-12 读取的 GitHub API 结果（src/data/CLIENT-SOURCES.json）。
- 哈希与签名命令的说明来自 Microsoft Learn，macOS 安全机制来自 Apple 支持文档，均为 2026-12-12 打开。
- 各项目是否公布哈希值、是否做系统签名会随版本变化，以发布页为准；版本信息见各客户端页面的数据面板。
