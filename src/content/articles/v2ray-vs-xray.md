---
title: V2Ray和Xray区别：同源内核为何分化，对客户端有何影响
h1: V2Ray 与 Xray 的区别：同一祖先、两个独立演进的内核项目
description: V2Ray和Xray区别在哪里？本文依据 v2fly 与 Project X 的官方 README 和文档首页，梳理两者的分叉关系、维护方、许可证、功能侧重点与配置兼容性，并说明 v2rayN、v2rayNG 等客户端与这两个内核的关系。
category: v2rayN 知识
keyword: V2Ray和Xray区别
secondary: [Xray与V2Ray的关系, v2fly和Xray, Xray是不是V2Ray新版]
publishDate: 2026-12-12
updatedDate: 2026-12-14
related: [/network/v2ray/, /network/xray/, /clients/v2rayn/, /clients/v2rayng/]
plan: 19
sources:
  - label: v2fly/v2ray-core 项目 README（GitHub）
    url: https://github.com/v2fly/v2ray-core
  - label: v2ray/v2ray-core 旧仓库 README（GitHub，首行注明迁移至 v2fly）
    url: https://github.com/v2ray/v2ray-core
  - label: Project V 官方文档首页（v2fly.org）
    url: https://www.v2fly.org/
  - label: XTLS/Xray-core 项目 README（GitHub）
    url: https://github.com/XTLS/Xray-core
  - label: Project X 官方文档首页（xtls.github.io）
    url: https://xtls.github.io/
  - label: 2dust/v2rayN 项目 README（GitHub）
    url: https://github.com/2dust/v2rayN
  - label: 2dust/v2rayNG 项目 README（GitHub）
    url: https://github.com/2dust/v2rayNG
indexable: false
---

V2Ray 和 Xray 的区别，可以先用一句话概括：两者都是不带图形界面的代理内核（core），Xray-core 最初从 v2fly 社区维护的 v2ray-core 分叉而来，此后由 Project X 独立开发，已经不是同一个软件。Xray 官方文档明确提醒，不应再把它视为与 v2ray-core 完全兼容的替代品。对普通用户来说，这个区别主要体现在两处：客户端调用的是哪个内核，以及配置能不能互相套用。

## 两个项目的基本档案

| 项目 | V2Ray | Xray |
| --- | --- | --- |
| 所属项目名 | Project V | Project X |
| 当前代码仓库 | v2fly/v2ray-core | XTLS/Xray-core |
| 官方文档站 | [www.v2fly.org](https://www.v2fly.org) | xtls.github.io |
| 许可证 | MIT（README 标注） | MPL-2.0（README 标注） |
| README 中的自述 | 帮助用户搭建自己网络的一组工具 | 源自 XTLS 协议的一组网络工具，包括 Xray-core 与 REALITY |
| 版本信息 | 见 [V2Ray](/network/v2ray/) 词条的版本面板 | 见 [Xray](/network/xray/) 词条的版本面板 |

表中“自述”一栏是对两份 README 首段的转述。本站 2026-12-12 通过 GitHub API 读取时，两个仓库都没有被标记为归档，并且都有近期提交，所以“V2Ray 已经停止维护”的说法与仓库状态不符。

## 分叉关系：从 v2ray 到 v2fly，再到 Xray

V2Ray 的历史仓库 v2ray/v2ray-core 仍然可以访问，但它的 README 首行就写明已迁移到 v2fly/v2ray-core。因此今天说“V2Ray 内核”，一般指的是 v2fly 社区维护的这一份代码。

Xray-core 的 README 在致谢部分写明，它的第一个发布版本是从 v2fly-core 的某个提交分叉出来的，之后累积了大量改动。Xray 文档首页的表述更直接：它源自 v2ray-core，但已经长期独立演进。

由此可以得出两个判断：

1. Xray 不是 V2Ray 的“新版本”或“升级包”，而是另一个项目，有自己的维护者、版本节奏和许可证。
2. 两者共享早期代码，所以入站、出站、路由等概念看起来相似，但不能据此推断细节完全一致。

## 功能侧重点：两份官方文档各自强调什么

Project V 文档首页列出的能力包括：一个进程可同时支持多个入站和出站协议；按区域或域名分流的定制化路由；支持 Socks、HTTP、Shadowsocks、Trojan、VMess、VLESS 等协议，每个协议可单独选择 TCP、mKCP、QUIC、gRPC、WebSocket 等传输方式；按探测策略和加权算法做负载均衡。平台方面写明原生支持 Windows、macOS 和 Linux，移动平台由第三方提供支持。

Project X 文档首页则把重点放在 XTLS 系列能力上：写明提供完整的 VLESS、XTLS Vision 与 REALITY 支持，介绍 XUDP、XHTTP 等项目自有设计，并支持按域名、IP、端口、协议、进程或用户进行路由。

需要注意的是，两边都列出了 VLESS 这类协议名称，但“都支持某协议”不等于“同一份配置在两边都能运行”。协议之外还有传输层、加密与流控参数；Xray 文档重点介绍的 XTLS 流控与 REALITY，在 Project V 文档首页的功能列表里没有对应条目。

## 配置能不能通用

Xray 文档首页的说法是：部分配置结构和使用习惯与 v2ray-core 接近，但环境变量、API 前缀及诸多特性已经不同。这对普通用户有三层含义：

- 网上找到的 V2Ray 配置片段，放进 Xray 不一定能启动，反之亦然；出现报错时，先确认当前用的是哪个内核。
- 涉及 XTLS、REALITY 等字段的配置，只能对照 Xray 文档理解，不能套用 V2Ray 文档。
- 客户端切换内核后，原本可用的节点可能启动失败或连接异常，这可能是内核差异造成的，不一定是订阅本身出了问题。

本站不提供具体配置写法，只强调一点：判断“能不能用”的依据，应是对应内核的官方文档与运行日志，而不是协议名称。

## 对客户端用户意味着什么

很多人第一次看到这两个词，是在 v2rayN、v2rayNG 这类客户端里，V2Ray 和 Xray 的区别也最常在这里引起困惑。名字里带“v2ray”，并不代表只使用 V2Ray 内核：

- [v2rayN百科](/clients/v2rayn/) 对应的 2dust/v2rayN 项目，README 写明它是面向 Windows、Linux、macOS 的图形客户端，支持 Xray、sing-box 及其他内核。
- [v2rayNG](/clients/v2rayng/) 的 README 写明，它是 Android 客户端，支持 Xray 内核与 v2fly 内核。
- Xray-core 的 README 在图形客户端列表里收录了 v2rayN、v2rayNG 等项目，又在“支持 VLESS、XTLS、REALITY 等”的另一份名单中列出 Shadowrocket、Loon、Quantumult X 等 App Store 应用。这些名单由 Xray 项目方维护，本站没有逐一验证。

所以，客户端名称、内核名称、协议名称是三层不同的东西，图形客户端与内核如何分工见 [客户端和内核的区别](/articles/gui-client-vs-core/)。机场品牌资料里的兼容性说法又是第四层：本站资料库收录的 34 家品牌中，没有任何一家的资料提到 v2rayN 或 v2rayNG（v2rayN 一栏的“品牌称兼容”来自站长 2026-12-14 联系品牌客服后的确认），本站也不会因为某个品牌使用某种协议，就推断 v2rayN 一定可用。各品牌的标注状态见[客户端兼容性表](/compatibility/)。

## 关于 V2Ray 和 Xray 区别的三个常见误解

| 常见说法 | 依据官方资料的实际情况 |
| --- | --- |
| Xray 是 V2Ray 的升级版 | 两者是独立项目，Xray 从 v2fly 代码分叉后独立演进 |
| V2Ray 已经没人维护 | 2026-12-12 读取时 v2fly/v2ray-core 未归档，近期仍有提交 |
| 名字带 v2ray 的客户端只能用 V2Ray 内核 | v2rayN 的 README 写明支持 Xray 与 sing-box 等内核 |

如果在客户端里看到内核选项，可以理解为“同一个界面背后换了不同的引擎”。客户端版本以 [v2rayN版本记录](/clients/v2rayn/releases/) 和各词条的数据面板为准，本文不写版本号。

## 资料来源与局限

- 功能与定位描述来自 v2fly/v2ray-core、v2ray/v2ray-core、XTLS/Xray-core、2dust/v2rayN、2dust/v2rayNG 的 GitHub README，以及 [www.v2fly.org](https://www.v2fly.org) 与 xtls.github.io 两个官方文档首页，均于 2026-12-12 打开。
- 分叉关系依据 Xray-core README 的致谢说明与 Xray 文档首页；本文没有比对两份源代码，也不评价两者的性能或安全性高低。
- 仓库维护状态来自本站 2026-12-12 通过 GitHub API 读取的记录，之后可能变化。
- Xray README 中的客户端名单属于项目方自述，不代表本站已验证兼容；品牌兼容性只按品牌资料表述，本站目前没有“已实际验证”的记录。
- 使用任何网络工具，都应遵守所在地法律法规与服务条款。
