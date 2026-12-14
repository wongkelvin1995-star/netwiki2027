---
url: /clients/v2rayn/
title: v2rayN是什么？桌面客户端、内核与订阅兼容性
h1: v2rayN 百科：跨平台桌面图形客户端、内核与发布渠道
description: v2rayN是开发者2dust维护的开源桌面图形客户端。本页依据官方README与Wiki，说明它支持的Windows、Linux、macOS平台与架构，可调用的Xray、sing-box等内核，正式版与预发布版的区别，订阅导入概念，与v2rayNG的关系以及下载安全要点。
keyword: v2rayN
secondary: [v2rayN是什么, v2rayN客户端, v2rayN支持平台]
section: 客户端百科
breadcrumb: v2rayN
parent: /clients/
published: 2026-12-12
updated: 2026-12-14
dataBlock: client-card
clientId: v2rayn
related: [/clients/v2rayn/download/, /clients/v2rayn/releases/, /clients/v2rayn/subscription/, /clients/v2rayn/troubleshooting/, /clients/v2rayng/, /network/xray/]
sources:
  - label: 2dust/v2rayN 项目 README（GitHub）
    url: https://github.com/2dust/v2rayN
  - label: 2dust/v2rayN GitHub Releases（正式版与预发布版附件列表）
    url: https://github.com/2dust/v2rayN/releases
  - label: v2rayN Wiki 首页
    url: https://github.com/2dust/v2rayN/wiki
  - label: v2rayN Wiki：发布文件介绍
    url: https://github.com/2dust/v2rayN/wiki/Release-files-introduction
  - label: v2rayN Wiki：支持的核心列表
    url: https://github.com/2dust/v2rayN/wiki/List-of-supported-cores
  - label: v2rayN Wiki：常见问题
    url: https://github.com/2dust/v2rayN/wiki/Faq
  - label: v2rayN Wiki：订阅功能说明
    url: https://github.com/2dust/v2rayN/wiki/Description-of-subscription
  - label: v2rayN Wiki：系统代理和路由说明
    url: https://github.com/2dust/v2rayN/wiki/Description-of-system-proxy-routing
  - label: v2rayN Wiki：重要界面功能介绍
    url: https://github.com/2dust/v2rayN/wiki/Description-of-some-ui
  - label: v2rayN Wiki：未做界面设置的参数说明
    url: https://github.com/2dust/v2rayN/wiki/Description-of-some-parameters
  - label: v2rayN 源码：SubscriptionHandler.cs（订阅获取与订阅转换逻辑）
    url: https://github.com/2dust/v2rayN/blob/master/v2rayN/ServiceLib/Handler/SubscriptionHandler.cs
  - label: 2dust/v2rayNG 项目 README（GitHub）
    url: https://github.com/2dust/v2rayNG
  - label: 2dust/v2rayNG 正式版发布说明（支持导入 v2rayn:// 内部分享链接）
    url: https://github.com/2dust/v2rayNG/releases/tag/2.3.15
  - label: V2Fly 官网：工具列表（第三方图形客户端）
    url: https://www.v2fly.org/awesome/tools.html
  - label: 本站 CLIENT-SOURCES.json（2026-12-12 经 GitHub API 读取的许可证、发布附件与平台字段）
faq:
  - q: v2rayN 和 V2Ray 是同一个软件吗？
    a: 不是。V2Ray 是 Project V 的代理内核，由 V2Fly 社区维护；v2rayN 是 2dust 开发的第三方图形客户端，负责管理节点与订阅并调用 Xray、sing-box 等内核，V2Fly 官网也把它归为第三方客户端。
  - q: v2rayN 有手机版吗？
    a: v2rayN 只发布 Windows、Linux、macOS 三个桌面系统的版本。README 指出手机版是同一开发者的 v2rayNG，它只面向 Android；官方 README 中没有任何 iPhone 或 iPad 版本。
  - q: v2rayN 是开源软件吗，使用要付费吗？
    a: v2rayN 的源代码公开在 GitHub，许可证为 GPL-3.0，README 中没有付费版本或内购说明。软件不附带节点，订阅地址需要使用者自行填写，所以“软件免费”不等于“能直接连接”。
  - q: v2rayN 便携版的配置保存在哪里？
    a: 官方 Wiki 说明 zip 格式包是便携版，配置存放在解压后的程序文件夹内（guiConfigs 目录），复制多份可以互相独立运行；Linux 与 macOS 的安装包则把数据放在系统规定的用户目录中。
---

v2rayN 是开发者 2dust 在 GitHub 上维护的开源桌面图形客户端（GUI），官方 README 对它的定位是“适用于 Windows、Linux 和 macOS 的图形客户端，支持 Xray、sing-box 等内核”。它本身负责管理节点、订阅、路由与系统代理设置，真正处理代理流量的是它调用的内核程序。手机端对应的是同一开发者的 v2rayNG。

## v2rayN 的身份：开发者、许可与定位

| 项目 | 资料 |
| --- | --- |
| 开发者 | GitHub 个人账号 2dust |
| 官方仓库 | 2dust/v2rayN |
| 开源许可 | GPL-3.0（GitHub 仓库许可证字段） |
| 软件类型 | 桌面图形客户端，需要搭配内核运行 |
| 官方文档 | 仓库 Wiki（以中文为主） |
| 手机端 | v2rayNG（README 明确指向） |

这款客户端不是 V2Ray 官方项目的一部分。名字里的“v2ray”来自它最早服务的内核家族，如今官方 Wiki 登记的可用内核已经覆盖 Xray、v2fly、mihomo、sing-box 等多个系列。V2Fly 官网在“第三方图形客户端”列表中收录了它，这也说明了两者的关系：它是第三方客户端，而不是 [V2Ray](/network/v2ray/) 核心本身。

README 与 Wiki 中没有出售节点或提供订阅的内容，订阅地址需要使用者自己填写；README 也没有付费版本的说明。

## 支持的平台与设备架构

README 用一张表列出了官方支持的平台与 CPU 架构：

| 平台 | x64 | x86 | arm64 | riscv64 | loong64 |
| --- | --- | --- | --- | --- | --- |
| Windows | 支持 | 支持 | 支持 | — | — |
| Linux | 支持 | 支持 | 支持 | 支持 | 支持 |
| macOS | 支持 | — | 支持 | — | — |

阅读这张表时有三点需要注意：

1. 本页数据面板里的“支持平台”是本站根据当前正式版发布附件的文件名判断的，只能说明“发布了哪些系统的安装包”，不能代替官方声明。
2. README 把 Linux x86 标为支持，但本站核对的正式版与预发布版附件中都没有看到 Linux x86 的文件；需要这一架构的读者应以发布页的实际附件为准。
3. 官方 FAQ 对 Windows arm64 的说法是“理论上可以”，同时说明 Windows 对 arm64 的支持一直不好，不能保证一定能用。

最低系统要求写在 Wiki 的《发布文件介绍》页：Windows 10 及以上；Linux 列出 Debian 12、Ubuntu 24.04、Fedora 36、Red Hat 9 及以上的发行版；macOS 13.6 及以上。这一页标注为按新主版本系列编写，与当前正式版的附件并不完全一致，使用较旧系统的读者升级前应先核对。Windows 7 在官方 FAQ 中属于“理论上可以”，但需要自行处理 .NET 运行环境和各内核的特殊构建。

Windows 发布包还分两种界面实现：文件名不带 desktop 的是 WPF 界面，带 desktop 的是 Avalonia UI 界面。设备与文件的对应关系放在 [v2rayN下载渠道](/clients/v2rayn/download/) 页说明。

## 图形界面与内核：谁在真正转发流量

理解 v2rayN 的关键，是把“客户端”和“内核”（core）分开看。客户端负责生成配置文件、启动内核、设置系统代理和展示日志；连接远程服务器、加解密与按规则分流由内核完成。官方 FAQ 也把问题分成“v2rayN 问题”和“核心问题”两类，日志分开存放。

Wiki《[支持的核心列表](https://github.com/2dust/v2rayN/wiki/List-of-supported-cores)》登记的内核如下：

| 系列 | 内核 |
| --- | --- |
| V2Ray 系列 | Xray core、v2fly core |
| Clash 系列 | mihomo core |
| sing-box 系列 | sing-box core |
| 其他 | hysteria2、naiveproxy、tuic、juicity、brook、overtls、shadowquic |

《发布文件介绍》说明，发布包内已经包含 Xray、sing-box 和 mihomo 三个内核，其余内核需要使用者自行下载后放入程序的 bin 文件夹。启动时，程序先看当前配置条目指定的内核类型，未指定时再使用“Core 类型设置”中的选择。

这意味着同一个客户端里，不同节点可能交给不同内核运行。某个协议能否使用，取决于对应内核是否支持，以及客户端是否为它生成了正确的配置。内核概念可分别参考 [Xray](/network/xray/) 与 [sing-box](/clients/sing-box/) 词条。

系统代理方面，Wiki 列出四种模式：清除系统代理、自动配置系统代理、不改变系统代理、PAC 模式。另有 TUN 模式，其协议栈、MTU 等参数在 Wiki 的“Tun 模式设置”中有说明；Wiki 在“开机启动”说明里提到，以管理员权限启动的主要作用就是可以启用 TUN 模式。

## 正式版与预发布版两条发布线

全部安装包都发布在 GitHub Releases。GitHub 允许发布者把某次发布标记为 Pre-release（预发布版），其余为正式版。本站读取发布列表时，两条线同时存在：正式版停留在较早的一次发布，之后新主版本系列的多次发布全部标记为预发布版。

判断“最新正式版”时，只看没有 Pre-release 标记的那一条；GitHub 页面上的 Latest 标签和 latest 接口也只指向正式版。预发布版可能包含新功能，也可能带来配置格式和打包方式的变化，不应被当成最新正式版。

当前两条线的具体版本号与发布时间见本页版本面板；发布说明摘要与升级兼容性分析见 [v2rayN版本记录](/clients/v2rayn/releases/)。

## 订阅导入是怎么回事

在 v2rayN 里，“订阅”是一个可以正常访问的 http 或 https 地址。更新订阅时，客户端下载这个地址返回的内容并解析成配置列表。官方《订阅功能说明》列出的订阅协议包括 VMess、Shadowsocks、SOCKS、VLESS、Trojan、Hysteria2、TUIC、WireGuard 和 AnyTLS，内容格式为协议标准分享链接或 v2rayN 内部格式。

《重要界面功能介绍》还说明了几个影响兼容性的细节：

- 内容可以是明文，也可以是 Base64 编码，程序会先后尝试两种方式解析。
- 获取订阅时默认发送 `v2rayN/版本号` 形式的 User-Agent，很多订阅后台会根据这个值决定返回什么内容。
- 内容不是分享链接时，还会尝试识别为 sing-box、v2ray 的配置或 Clash、Hysteria 的完整配置，作为“自定义配置”处理。

所以“能不能导入”要看订阅地址实际返回的内容。本站品牌资料库中没有任何一家品牌的资料提到 v2rayN；2026-12-14 站长告知已联系 34 家品牌的客服确认订阅可导入 v2rayN，兼容状态因此记为“品牌称兼容”（品牌的说法，本站未实际验证），订阅需购买后联系客服申请。解释见 [v2rayN订阅兼容性](/clients/v2rayn/subscription/) 与 [客户端兼容性表](/compatibility/)。

## 与 v2rayNG 的关系

README 写明：v2rayN 是电脑版，手机版请访问 v2rayNG。两者由同一开发者维护，许可证同为 GPL-3.0，两个 README 公布的是同一个 GPG 公钥指纹。区别在于平台与内核：[v2rayNG](/clients/v2rayng/) 只面向 Android，README 写的是支持 Xray core 和 v2fly core；桌面端则面向三大桌面系统，还能调用 sing-box、mihomo 等内核。

两者在配置交换上有交集。桌面端定义了 `v2rayn://` 内部分享链接，用于备份配置以及分享协议标准之外的字段；v2rayNG 正式版的发布说明也写明支持导入这种链接。

## 获取渠道与安全提醒

README 给出的下载地址只有 [2dust/v2rayN 的 Releases 页面](https://github.com/2dust/v2rayN/releases)。README 还说明发布文件使用 GPG 签名，用于校验真实性与完整性、防范镜像站、运营商或 CDN 劫持，并公布了公钥指纹；附件中可以看到每个安装包对应的 `.sig` 签名文件和公钥文件。

几条与安全相关的使用习惯：

- 只从官方仓库的 Releases 获取安装包，不使用网盘、群文件或各种“绿色版”“整合版”二次分发包，常见特征见 [假冒客户端](/security/fake-clients/)。
- 订阅地址相当于账号凭据，不要截图外传；如果在订阅分组里设置了订阅转换，订阅地址会被发送给转换服务。
- 遇到连接问题时，先区分客户端问题与内核问题，再查看对应日志，思路见 [v2rayN故障排查](/clients/v2rayn/troubleshooting/)。
- 使用任何代理工具都应遵守所在地法律法规与相关服务条款。

## 资料来源与局限

本页的功能、平台和内核信息来自 2dust/v2rayN 的 README、官方 Wiki（发布文件介绍、支持的核心列表、常见问题、订阅功能说明、系统代理和路由说明、重要界面功能介绍、参数说明）以及 GitHub Releases 附件列表；v2rayNG 部分来自其 README；“第三方客户端”定位参考 V2Fly 官网的工具列表。许可证与平台字段来自本站 CLIENT-SOURCES.json。

局限：Wiki 的部分页面按新主版本系列编写，与当前正式版可能存在差异；README 平台表与实际附件不一致之处已在正文注明。本站没有对该客户端做过任何连接测试，品牌兼容性目前为“品牌称兼容”，依据是站长联系品牌客服后的确认（2026-12-14），没有实际验证记录。版本号和发布时间一律以页面顶部的版本面板为准。
