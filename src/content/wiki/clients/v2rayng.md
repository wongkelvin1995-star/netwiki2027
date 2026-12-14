---
url: /clients/v2rayng/
title: v2rayNG是什么？Android客户端、内核与发布渠道
h1: v2rayNG 百科：2dust 开发的 Android 图形客户端档案
description: v2rayNG是v2rayN开发者2dust维护的Android开源客户端。本页依据官方README、Wiki与发布说明，介绍它支持的Xray与v2fly内核、GitHub Releases安装包的架构命名与F-Droid变体、VPN与仅代理两种模式、近期功能变化，以及与桌面端v2rayN的区别。
keyword: v2rayNG
secondary: [v2rayNG是什么, v2rayNG安卓客户端, v2rayNG安装包]
section: 客户端百科
breadcrumb: v2rayNG
parent: /clients/v2rayn/
published: 2026-12-12
updated: 2026-12-14
dataBlock: client-card
clientId: v2rayng
related: [/clients/v2rayn/, /network/xray/, /network/v2ray/, /compatibility/, /security/fake-clients/]
sources:
  - label: 2dust/v2rayNG 项目 README（GitHub）
    url: https://github.com/2dust/v2rayNG
  - label: 2dust/v2rayNG GitHub Releases
    url: https://github.com/2dust/v2rayNG/releases
  - label: v2rayNG Wiki：发布文件说明（Android）
    url: https://github.com/2dust/v2rayNG/wiki/Release-files-introduction-for-Android
  - label: v2rayNG Wiki：Mode（VPN 模式与仅代理模式）
    url: https://github.com/2dust/v2rayNG/wiki/Mode
  - label: v2rayNG 当前正式版发布说明（GitHub，2026-12-12 核对）
    url: https://github.com/2dust/v2rayNG/releases/tag/2.3.15
  - label: v2rayNG 当前预发布版发布说明（GitHub，2026-12-12 核对）
    url: https://github.com/2dust/v2rayNG/releases/tag/2.4.5
  - label: 2dust/v2rayN 项目 README（电脑版与手机版的对应关系）
    url: https://github.com/2dust/v2rayN
  - label: v2rayN Wiki：支持的核心列表
    url: https://github.com/2dust/v2rayN/wiki/List-of-supported-cores
  - label: XTLS/Xray-core README（GUI Clients 列表）
    url: https://github.com/XTLS/Xray-core
  - label: 本站 CLIENT-SOURCES.json（许可证与发布附件平台字段）
faq: []
indexable: false
---

v2rayNG 是开发者 2dust 维护的 Android 图形客户端，README 对它的定位是“适用于 Android 的 V2Ray 客户端，支持 Xray core 和 v2fly core”。它与桌面端 v2rayN 出自同一开发者，但只面向 Android，README 给出的下载渠道是 GitHub Releases。版本号、发布时间与平台字段见本页版本面板。

## 基本档案

| 项目 | 资料 |
| --- | --- |
| 开发者 | GitHub 个人账号 2dust |
| 官方仓库 | 2dust/v2rayNG |
| 开源许可 | GPL-3.0（GitHub 仓库许可证字段） |
| 平台 | Android；README 徽章标注最低 API 级别为 24 |
| README 写明的内核 | Xray core、v2fly core |
| 桌面版 | v2rayN（两个 README 互相指向） |

Xray-core 的 README 在“GUI Clients”的 Android 分类中列出了 v2rayNG。本页数据面板的平台字段由本站根据正式版附件文件名判断，结果只有 Android。

## 内核：Xray 与 v2fly

README 的开发说明提到，v2rayNG 的 Android 项目依赖一个 aar 库，这个库可以由 Go 项目 AndroidLibXrayLite 或 AndroidLibV2rayLite 编译得到。也就是说，内核以库的形式集成在应用里，这与桌面端把独立内核文件放进 bin 文件夹的方式不同。概念上分别对应 [Xray](/network/xray/) 与 [V2Ray](/network/v2ray/)。

集成方式带来一个实际影响：内核更新需要随应用一起发布。本站核对的正式版发布说明就附带了一条“紧急安全更新 Xray-core”的链接，说明应用版本与所含内核版本是绑定的。

分流用的 geoip.dat 与 geosite.dat 存放在应用的数据目录中。README 说明应用内的下载功能会获取 Loyalsoldier/v2ray-rules-dat 仓库的增强版本，这一步需要已有可用的代理；也可以手动导入。

## 发布渠道与安装包命名

README 的下载部分只给出 [v2rayNG 的 GitHub Releases](https://github.com/2dust/v2rayNG/releases)，没有列出任何应用商店链接。因此在应用商店中看到同名应用时，无法从 README 确认它与官方仓库的关系。

官方 Wiki《发布文件说明》把安装包按 CPU 架构拆分：

| 文件名中的架构 | 适用设备（Wiki 说明） |
| --- | --- |
| arm64-v8a | 近几年上市的大多数 64 位 ARM 手机和平板，Wiki 列为首选 |
| armeabi-v7a | 较老的 32 位 ARM 手机、低配设备、部分电视盒子 |
| x86_64 | 64 位 x86 设备，例如电脑上的 Android 模拟器 |
| x86 | 32 位 x86 设备或模拟器 |
| universal | 包含所有架构，不确定设备架构时使用，体积约为单架构包的 2 倍 |

文件名带 `-fdroid` 的是另一组变体，Wiki 说明它与标准版“只是包名不同”，为部分特殊系统设备准备，同样提供上述五种架构。每个 APK 都有对应的 `.sig` 签名文件，附件中还有一份公钥 `v2rayN-public-key.asc`，发布页另提供 SHA-256 哈希值用于比对。来源不明的 APK 风险见 [假冒客户端](/security/fake-clients/)。

Releases 页面同样存在预发布版，判断最新正式版的方法与桌面端相同：只看没有 Pre-release 标记的发布。

## 两种运行模式

Wiki 的 Mode 页面介绍了两种模式：

- **VPN 模式**：使用 Android 的系统 VPN 通道；Wiki 在对比中提到，只有切换到仅代理模式，其他应用才能使用系统 VPN。
- **仅代理模式（Proxy only）**：只在本机开放 SOCKS 与 HTTP 代理端口。Wiki 列出的优点是少一层 DNS 处理、耗电与内存占用更少、其他应用可以占用系统 VPN；缺点是需要在各应用或 Wi-Fi 设置中手动配置代理。

关于透明代理，Wiki 的回答是可以在 root 设备上借助其他工具和自定义配置自行尝试，并注明这种做法未经测试。

## 近期发布说明里的变化

以下归纳自本站核对时的发布说明原文，不代表本站验证过这些功能：

- **当前正式版**：界面迁移到 Jetpack Compose；订阅分组可组合“更新订阅、更新后自动测试、删除无效、自动排序”作为后台任务；新增 TCP ping 测试；支持导入 v2rayN 的 `v2rayn://` 内部分享链接；订阅更新可添加自定义 HTTP 请求头；订阅分组中显示流量、到期时间等使用信息。
- **当前预发布版**：新增 MASQUE（含 WARP）协议支持，支持从 JSON 导入自定义出站配置，重构 Android TV 界面，支持从剪贴板和二维码中的网址导入路由规则集，并加入 xdrive 传输支持。

## 与 v2rayN 的区别

| 对比项 | v2rayNG | v2rayN |
| --- | --- | --- |
| 平台 | Android | Windows、Linux、macOS |
| 官方列出的内核 | Xray core、v2fly core | Xray、v2fly、sing-box、mihomo 及其他 |
| 内核形态 | 以 aar 库集成在应用内 | 独立内核文件，部分随发布包提供 |
| 安装包拆分方式 | 按 CPU 架构与 F-Droid 变体 | 按系统、架构与界面类型 |

两者的共同点是同一开发者、同为 GPL-3.0 许可、README 公布同一个 GPG 公钥指纹，并且可以通过 `v2rayn://` 内部分享链接交换配置。桌面端的完整档案见 [v2rayN百科](/clients/v2rayn/)，更深入的横向比较留给 [原创研究文章](/articles/)。

本站品牌资料库中没有任何品牌的资料提到 v2rayNG；2026-12-14 站长告知已联系 34 家品牌的客服确认订阅可导入 v2rayNG，兼容状态因此记为“品牌称兼容”（品牌的说法，本站未实际验证），订阅需购买后联系客服申请。详见 [客户端兼容性表](/compatibility/)。使用任何代理工具都应遵守所在地法律法规与服务条款。

## 资料来源与局限

本页依据 2dust/v2rayNG 的 README、官方 Wiki（发布文件说明、Mode）、GitHub Releases 上当前正式版与预发布版的发布说明，以及 v2rayN README、v2rayN 支持的核心列表和 Xray-core README 中的客户端列表整理。许可证与平台信息取自本站 CLIENT-SOURCES.json。

局限：v2rayNG 的 Wiki 页面较少，许多功能只能从发布说明中得知；README 没有写明最低 Android 系统版本的文字说明，只有 API 级别徽章。本站没有安装或测试过 v2rayNG。具体版本信息请看页面顶部的数据面板。
