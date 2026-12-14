---
title: v2rayN和v2rayNG有什么区别？平台、内核与发布方式
h1: v2rayN 与 v2rayNG 有哪些不同：同一开发者的电脑版与安卓版对照
description: v2rayN和v2rayNG区别在哪里？两者都由2dust开发，但一个是Windows、Linux、macOS电脑版，一个是Android手机版。本文依据两个项目的README、Wiki与发布记录，对照平台、内核、安装包、签名校验、版本节奏和品牌兼容资料。
keyword: v2rayN和v2rayNG区别
secondary: [v2rayN与v2rayNG对比, v2rayNG和v2rayN是同一个软件吗, 2dust客户端]
category: v2rayN 知识
publishDate: 2026-12-12
updatedDate: 2026-12-14
plan: 18
related: [/clients/v2rayn/, /clients/v2rayng/, /clients/v2rayn/releases/, /articles/gui-client-vs-core/]
sources:
  - label: 2dust/v2rayN 项目 README（GitHub）
    url: https://github.com/2dust/v2rayN
  - label: v2rayN Wiki：List of supported cores 与 Release files introduction
    url: https://github.com/2dust/v2rayN/wiki/Release-files-introduction
  - label: 2dust/v2rayNG 项目 README（GitHub）
    url: https://github.com/2dust/v2rayNG
  - label: v2rayNG Wiki：Release files introduction for Android
    url: https://github.com/2dust/v2rayNG/wiki/Release-files-introduction-for-Android
  - label: XTLS/Xray-core 项目 README（GitHub，GUI 客户端清单）
    url: https://github.com/XTLS/Xray-core
  - label: 本站 CLIENT-SOURCES.json（GitHub Releases API，2026-12-12 读取）
  - label: 站长资料库 providers.json（34 家品牌兼容资料，2026-12-09）
indexable: false
---

v2rayN 和 v2rayNG 出自同一位开发者 2dust，但它们是两个独立的项目：v2rayN 是 Windows、Linux、macOS 的电脑版图形客户端，v2rayNG 是 Android 手机版。两个项目的 README 互相指向对方（“v2rayN 是电脑版，手机版请访问 v2rayNG”），名字相近、发布方式相似，但能调用的内核、安装包形式和版本号都要分开看，v2rayN和v2rayNG区别的关键就在这几项。

## 一张表看清差异

| 对比项 | v2rayN | v2rayNG |
| --- | --- | --- |
| 平台 | Windows、Linux、macOS | Android |
| README 写明的内核 | Xray、sing-box 及其他（Wiki 共列出 11 个） | Xray core 与 v2fly core |
| 处理器架构 | Windows：x64、x86、arm64；Linux：另含 riscv64、loong64；macOS：x64、arm64 | 按架构分包：arm64-v8a、armeabi-v7a、x86_64、x86，另有 universal 通用包 |
| 安装包形式 | zip 便携包与安装包两类 | 标准 APK 与按 F-Droid 规范构建的 APK |
| 许可证 | GPL-3.0 | GPL-3.0 |
| 发布文件校验 | GPG 签名 | GPG 签名 |
| 发布渠道 | GitHub Releases | GitHub Releases |

两个 README 列出的 GPG 公钥指纹相同，可见两者由同一签名密钥发布。项目档案分别见[v2rayN百科](/clients/v2rayn/)与[v2rayNG](/clients/v2rayng/)词条。

## 内核范围：电脑版更宽

在 v2rayN和v2rayNG区别中，这一项最实质。v2rayN 的 Wiki 把可用内核分为 V2ray、Clash、sing_box 和“其他”四个系列，共 11 个，并说明发布包中带有 Xray、sing-box、mihomo 三种内核文件，其他内核需要自行下载。

v2rayNG 的 README 只写明支持 Xray core 与 v2fly core。README 没有写到的内核，不应假定 v2rayNG 也支持；同一份订阅里，某些节点在电脑端可以通过其他内核使用，在手机端未必可用，需要分别确认。两个被点名的内核，分别见[Xray](/network/xray/)与[V2Ray](/network/v2ray/)词条。

内核与图形客户端为什么是两层，另见[客户端与内核的区别](/articles/gui-client-vs-core/)。

## 安装包怎么区分

v2rayN 的发布文件介绍页说明：zip 是便携包，解压即可运行，数据保存在所在文件夹；非 zip 的是安装包，数据保存在系统规定的用户目录。最低系统要求也写在这一页，以页面当前内容为准。

v2rayNG 的发布文件介绍页说明：标准 APK 按处理器架构区分，arm64-v8a 适用于近年的主流手机，universal 包含全部架构、体积约为单架构包的两倍；按 F-Droid 规范构建的版本与标准版的区别只在包名，面向部分特殊系统的设备。README 的徽章标注 Android API 24+。

## 分流规则数据：各管各的

分流规则通常依赖 geoip、geosite 这类数据文件。v2rayNG 的 README 说明，geoip.dat 与 geosite.dat 位于应用的数据目录（部分设备路径可能不同）；应用内的下载功能会获取 Loyalsoldier/v2ray-rules-dat 仓库中的增强版本，但这一步需要一个可用的代理，也可以手动导入或换用第三方数据文件。

v2rayN 的 Wiki 则在内核列表之后单独列出 GEO 数据来源，包括 Loyalsoldier/v2ray-rules-dat 与 2dust/sing-box-rules。规则文件分别保存在电脑和手机上，需要各自更新；电脑端更新了规则，不代表手机端也已更新。

## 版本号互不相通，预发布版都很多

两个项目各自编号、各自发布，v2rayN 的版本号与 v2rayNG 的版本号之间没有对应关系，不能拿一边的版本去判断另一边新旧。

它们有一个共同点：预发布版很多。按 CLIENT-SOURCES.json（2026-12-12 读取），两个项目最近的 8 次发布中，各有 6 次标记为 Pre-release，而且当前都同时存在正式版和更新的预发布版。核对时要分清两者，不要把预发布版当成最新正式版。v2rayN 的发布历史整理在[v2rayN版本记录](/clients/v2rayn/releases/)。

两边当前正式版的发布说明也有交集：都提到为订阅更新添加自定义 HTTP 标头；v2rayNG 的发布说明还写到支持导入 v2rayN 的内部分享格式（v2rayn://）。

## 品牌兼容资料：两者都是空白

站长资料库（2026-12-09）收录的 34 家机场品牌中，没有一家在资料中提到 v2rayN 或 v2rayNG。资料库中有 22 家列出了协议名称，但本站不根据协议名称推断任何客户端可以使用。2026-12-14，站长告知本站已联系这 34 家品牌的客服，确认订阅可以导入 v2rayN 与 v2rayNG，两者在本站的兼容状态因此改记为“品牌称兼容”，依据写明为站长联系确认；订阅链接需购买后联系客服申请。

如果你打算在电脑上用 v2rayN、在手机上用 v2rayNG，需要分别向品牌确认订阅是否适用。电脑端的订阅格式与导入问题，见[v2rayN订阅兼容性](/clients/v2rayn/subscription/)。

## 怎么选：看设备，不看名字

归根到底，v2rayN和v2rayNG区别首先是平台区别：

- **Windows、Linux、macOS 电脑**：对应 v2rayN。
- **Android 手机、平板或部分电视盒子**：对应 v2rayNG，按设备架构选包，不确定时可选 universal 包。
- **iPhone、iPad**：两个项目的 README 都没有列出 iOS 版本，需要看其他客户端。

最后，两个项目的 README 都把 GitHub Releases 列为下载位置，并说明发布文件经过 GPG 签名，可以用来校验文件的真实性与完整性。本站的下载类页面也只指向这一原始渠道。

## 资料来源与局限

- 平台、内核、架构、安装包和签名信息来自两个项目的 GitHub README 与 Wiki 页面，本文只写在这些页面中核对到的内容。Wiki 的发布文件说明会随发布线调整，下载时以对应 Release 页面的附件为准。
- 发布节奏与发布说明摘录来自 CLIENT-SOURCES.json（2026-12-12 读取）。正文不写版本号和发布日期，当前正式版与预发布版以本站版本面板为准。
- 品牌兼容资料来自站长资料库 providers.json（2026-12-09）与站长联系品牌客服后的确认（2026-12-14），状态均为“品牌称兼容”，本站没有验证过任何品牌订阅在这两个客户端中的导入情况。
