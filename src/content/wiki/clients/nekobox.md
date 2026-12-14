---
url: /clients/nekobox/
title: "NekoBox是什么？已归档的 Android sing-box 客户端"
h1: "NekoBox 百科：NekoBoxForAndroid 的归档状态、功能与继续使用的风险"
description: "NekoBox for Android 是以 sing-box 为内核的 Android 代理客户端，2026-12-12 核对时 GitHub 显示其仓库已归档。本页说明它的协议与订阅格式、归档对用户意味着什么、Google Play 版本的风险，以及继续使用前要考虑的问题。"
keyword: NekoBox
secondary: [NekoBox是什么, NekoBox for Android, NekoBox归档]
section: 客户端百科
breadcrumb: NekoBox
parent: /clients/
published: 2026-12-12
updated: 2026-12-14
dataBlock: client-card
clientId: nekobox-android
related: [/clients/sing-box/, /clients/hiddify/, /clients/v2rayng/, /security/fake-clients/, /subscription/formats/]
sources:
  - label: "MatsuriDayo/NekoBoxForAndroid 项目 README（GitHub）"
    url: https://github.com/MatsuriDayo/NekoBoxForAndroid
  - label: "MatsuriDayo/NekoBoxForAndroid Releases（GitHub）"
    url: https://github.com/MatsuriDayo/NekoBoxForAndroid/releases
  - label: "项目归档说明页（仓库主页字段所指页面）"
    url: https://matsuridayo.github.io/project-archive/
  - label: "GitHub Docs：Archiving repositories"
    url: https://docs.github.com/en/repositories/archiving-a-github-repository/archiving-repositories
  - label: "NetWiki src/data/CLIENT-SOURCES.json（2026-12-12 读取，含归档状态与最后一个正式版的发布说明）"
faq: []
indexable: false
---

NekoBox for Android 是 GitHub 上 [MatsuriDayo/NekoBoxForAndroid](https://github.com/MatsuriDayo/NekoBoxForAndroid) 项目开发的 Android 代理客户端，README 把它介绍为“一款使用 sing-box 的 Android 通用代理软件”。2026-12-12 核对时，GitHub 显示该仓库已归档（只读），项目作者也发布了归档说明，正式结束开发。这意味着它不会再收到功能更新或安全修复，继续使用前需要清楚其中的风险。

## 项目与内核

NekoBox 的内核是 [sing-box](/clients/sing-box/)：README 的致谢部分把 SagerNet/sing-box 列为核心，Android 界面部分则参考了 shadowsocks-android 与 SagerNet 项目。最后一个正式版的发布说明还提到，项目使用的是另行维护的 sing-box 内核版本，并且不受 sing-box 社区支持；同一份说明把软件定位为 Android 端的节点调试工具，适合有一定基础和学习能力的用户。

README 的徽章标注最低 Android API 级别为 21，许可证为 GPL-3.0。项目主页与文档位于 matsuridayo.github.io。

## README 列出的协议与订阅格式

| 类别 | README 列出的内容 |
| --- | --- |
| 内置协议 | SOCKS（4 / 4a / 5）、HTTP(S)、SSH、Shadowsocks、VMess、Trojan、VLESS、AnyTLS、ShadowTLS、TUIC、Hysteria 1 / 2、WireGuard |
| 插件协议 | Trojan-Go、NaïveProxy、Mieru，需要另行安装对应插件 |
| 订阅格式 | 一些广泛使用的格式（如 Shadowsocks、ClashMeta 和 v2rayN），以及 sing-box 出站 |
| 解析范围 | 只解析出站，也就是节点；分流规则等信息会被忽略 |

最后一条很关键：导入 Clash Meta 等格式的订阅时，NekoBox 只取其中的节点，原配置里的规则不会生效。各类订阅格式的区别见[订阅格式](/subscription/formats/)。以上均为 README 的说法，本站未做验证。

## 仓库归档意味着什么

[GitHub 的文档](https://docs.github.com/en/repositories/archiving-a-github-repository/archiving-repositories)说明，归档后的仓库对所有用户只读：议题（issue）、拉取请求、评论和发布记录都不能再修改，其他人只能复刻（fork）或标星；仓库所有者可以取消归档。

项目的归档说明页（仓库主页字段所指向的页面）补充了背景：作者表示项目此前已基本停滞，最后一批改动打包成了项目的最后一个正式版本；作者已不再需要高强度使用这类工具，其他维护者也缺乏继续推进的动力，短期内没有恢复计划。

对用户而言，具体影响是：

- **没有后续更新**：内置的 sing-box 内核与 Android 组件停留在最后一个版本，之后发现的安全问题不会在本项目中修复；
- **协议与格式逐渐脱节**：上游协议和订阅格式的新变化不会再跟进，某些新订阅可能无法解析；
- **无法反馈问题**：议题区已只读，出了问题没有官方渠道可以报告；
- **系统兼容性不确定**：Android 系统升级后，应用能否继续正常运行无人维护。

已安装的应用不会因为归档而立即失效，但随着时间推移，风险只会增加。

## Google Play 版本与下载渠道

README 明确提醒：Google Play 上的版本自 2024 年 5 月起已被第三方控制，是非开源版本，请不要下载。项目列出的下载渠道只有 [GitHub Releases](https://github.com/MatsuriDayo/NekoBoxForAndroid/releases)。

因此，任何自称“NekoBox 官方”“NekoBox 最新版”的应用商店页面或网站，都应当谨慎对待，识别方法见[假冒客户端](/security/fake-clients/)。本页数据面板显示的是 GitHub 上最后一个正式版的信息，仓库归档后不会再变化。

## 关于“继续开发”的分支

归档说明页提到存在一些社区分支，但作者没有推荐其中任何一个。本站同样不把任何非官方分支列为 NekoBox 的“替代品”或“续作”：分支由谁维护、是否加入了额外代码、能维护多久，都需要使用者自己判断，且无法从原项目获得任何背书。

如果需要仍在维护的客户端，更稳妥的思路是从有明确官方渠道的项目中挑选，例如 sing-box 项目自己维护的 Android 官方客户端（见 sing-box 词条）、[Hiddify](/clients/hiddify/) 或 [v2rayNG](/clients/v2rayng/)，并逐一核对它们的官方发布渠道与订阅格式支持。这只是选择思路，不是本站的使用结论。

## 与机场订阅的兼容性

本站资料库收录的 34 家品牌中，没有一家在资料里提到 NekoBox；只有梯子云写到订阅可用于 sing-box，但这不能推断为 NekoBox 可用。NekoBox 的品牌兼容状态记为 unknown（品牌未提及）。兼容性表“其他客户端”一栏的“品牌称兼容”来自站长转告（2026-12-14），品牌没有列出具体软件，不能据此认定 NekoBox 可用。

## 资料来源与局限

本页信息来自 MatsuriDayo/NekoBoxForAndroid 的 README、GitHub Releases、仓库主页字段指向的归档说明页，以及 GitHub 关于仓库归档的官方文档；归档状态与最后一个正式版的发布说明来自 CLIENT-SOURCES.json（2026-12-12 读取）。协议与订阅格式为项目自述，本站未做验证。归档后应用在新系统上的表现，本站没有资料。
