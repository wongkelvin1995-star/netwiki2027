---
url: /network/v2ray/
title: V2Ray是什么？Project V与v2ray-core概念解析
h1: V2Ray 百科：Project V、v2fly 社区仓库与 VMess 协议
description: V2Ray是Project V网络工具集的核心程序，现由V2Fly社区在GitHub仓库v2fly/v2ray-core维护。本页依据官方README与v2fly.org文档，解释它的入站、出站与路由概念，VMess等协议，仓库沿革，与Xray的关系，以及v2rayN等客户端为何不等于V2Ray本身。
keyword: V2Ray
secondary: [Project V, v2ray-core, V2Ray内核]
section: 网络百科
breadcrumb: V2Ray
parent: /network/
published: 2026-12-12
updated: 2026-12-12
dataBlock: client-card
clientId: v2ray-core
related: [/network/xray/, /clients/v2rayn/, /clients/v2rayng/, /network/proxy/, /subscription/formats/]
sources:
  - label: v2fly/v2ray-core 项目 README（GitHub）
    url: https://github.com/v2fly/v2ray-core
  - label: v2ray/v2ray-core 原仓库 README（“Move To” 迁移说明）
    url: https://github.com/v2ray/v2ray-core
  - label: v2fly/v2ray-core GitHub Releases
    url: https://github.com/v2fly/v2ray-core/releases
  - label: V2Fly 官网首页（Project V 功能概述与授权）
    url: https://www.v2fly.org/
  - label: V2Fly 文档：下载安装（平台支持与安装包校验）
    url: https://www.v2fly.org/guide/install.html
  - label: V2Fly 文档：新手上路（配置结构与命令行用法变化）
    url: https://www.v2fly.org/guide/start.html
  - label: V2Fly 文档：常见问题（开发者、项目授权）
    url: https://www.v2fly.org/guide/faq.html
  - label: V2Fly 文档：VMess 协议
    url: https://www.v2fly.org/config/protocols/vmess.html
  - label: V2Fly 官网：工具列表（第三方图形客户端）
    url: https://www.v2fly.org/awesome/tools.html
  - label: v2rayN Wiki：支持的核心列表与发布文件介绍
    url: https://github.com/2dust/v2rayN/wiki/List-of-supported-cores
  - label: 2dust/v2rayNG 项目 README
    url: https://github.com/2dust/v2rayNG
  - label: XTLS/Xray-core README（Credits：分叉来源）
    url: https://github.com/XTLS/Xray-core
  - label: 本站 CLIENT-SOURCES.json（许可证、发布列表与平台字段）
faq: []
indexable: false
---

V2Ray 是 Project V 的核心程序，一个按配置文件运行的代理平台；官方 README 把 Project V 描述为“帮助你构建自己的计算机网络的一组网络工具”。目前维护中的源代码仓库是 V2Fly 社区的 v2fly/v2ray-core，原 v2ray/v2ray-core 仓库的 README 已写明迁移到该地址。v2rayN、v2rayNG 等名字里带“v2ray”的软件是第三方图形客户端，并不是 V2Ray 本身。

## Project V、V2Ray 与 V2Fly

这三个名字经常混用，但指向不同层面：

| 名称 | 指什么 | 依据 |
| --- | --- | --- |
| Project V | 整个网络工具集的项目名 | v2fly/v2ray-core README 标题 |
| V2Ray | 工具集中的核心程序，即 v2ray-core | V2Fly 官网与文档 |
| V2Fly | 维护代码、文档与官网 v2fly.org 的社区 | 官网页脚与 GitHub 组织 v2fly |

V2Fly 官网的常见问题写到，Project V 的开发者倾向于保持匿名，尽可能不透露身份信息。授权方面，核心代码与官方安装包使用 MIT 协议，官网文字内容另以知识共享许可授权。

## 仓库沿革与发布方式

原仓库 v2ray/v2ray-core 的 README 第一行写着“Move To”，指向 [v2fly/v2ray-core](https://github.com/v2fly/v2ray-core)；V2Fly 官网的项目授权说明也把 v2fly/v2ray-core 列为源代码仓库。因此今天说“V2Ray 内核”，一般指 v2fly 组织发布的版本。

预编译的 ZIP 压缩包发布在 GitHub Releases。按本站读取的发布列表，正式版之后的多次发布都标记为 Pre-release，正式版与预发布版的版本号见本页面板。官方安装页还列出几种获取方式与校验办法：

- 平台：Windows、macOS、Linux、FreeBSD、OpenBSD 等；面板中的平台字段则由本站根据正式版附件文件名判断。
- 包管理器与容器：Scoop、Homebrew、部分 Linux 发行版的软件仓库，以及官方 Docker 镜像。
- 校验：每个压缩包附有 `.dgst` 摘要文件（SHA1 / SHA256），并提供可复现构建项目。

文档也有新旧之分：官网同时维护“配置文档”和一套标注为仍在编写中（WIP）的新版配置文档；新手上路页说明，不同大版本之间的命令行用法发生过变化。照着旧教程操作前，应先确认它对应哪一代配置格式。

## 工作方式：入站、出站与路由

V2Fly 官网首页概括了 V2Ray 的几项核心能力：

- **多入口多出口**：一个 V2Ray 进程可同时运行多个入站（inbound）和出站（outbound）协议，各自独立工作。
- **定制化路由**：入站流量可按配置从不同出口发出，例如按区域或域名分流。
- **多协议**：支持 Socks、HTTP、Shadowsocks、Trojan、VMess、VLESS 等，每个协议可单独设置 TCP、mKCP、QUIC、gRPC、WebSocket 等传输方式。
- **负载均衡**与**伪装**：流量可按策略分发到多个出口；节点可以伪装成正常的 [HTTPS](/network/https/) 网站。

下面是按官方新手上路页结构简化的客户端配置示意，只用于说明“入站—出站—路由”三段关系，地址与 ID 均为虚构，并不是可用配置：

```json
{
  "inbounds": [{ "port": 1080, "listen": "127.0.0.1", "protocol": "socks" }],
  "outbounds": [
    { "protocol": "vmess", "settings": { "vnext": [{ "address": "server.example.com", "port": 443, "users": [{ "id": "00000000-0000-0000-0000-000000000000" }] }] } },
    { "protocol": "freedom", "tag": "direct" }
  ],
  "routing": { "rules": [{ "type": "field", "ip": ["geoip:private"], "outboundTag": "direct" }] }
}
```

“本地入站把流量交给内核、内核按规则选出站”的思路，是理解所有代理客户端的基础，概念可参考 [代理是什么](/network/proxy/)。

## VMess 等协议的概念

VMess 是 V2Ray 文档中的加密传输协议，分为入站与出站两部分，通常作为客户端与服务器之间的桥梁。用户以 UUID 形式的 ID 认证。文档特别强调，VMess 依赖系统时间：使用 V2Ray 的系统 UTC 时间误差需在 90 秒之内，与时区无关；常见问题中“VMess: Invalid User”的可能原因之一就是两端时间相差超过 90 秒。

订阅里常见的 `vmess://` 一类链接属于分享格式，需要由客户端解析后转换成内核配置；内核本身读取的是 JSON 等配置文件。分享链接、Base64 列表与 YAML 等格式的区别见 [订阅格式](/subscription/formats/)。

## 客户端不等于 V2Ray

名字里带“v2ray”的客户端，未必在运行 V2Ray 内核：

- V2Fly 官网的工具列表把 V2rayN 列为“第三方图形客户端”，其描述仍写着 Windows 客户端；v2rayN 自己的 README 现在写的是 Windows、Linux、macOS 三平台。
- [v2rayN百科](/clients/v2rayn/) 中可以看到，v2rayN 的 Wiki 虽然把 v2fly core 列为支持的内核，但随发布包提供的是 Xray、sing-box 和 mihomo；要用 v2fly 内核需要自行下载。
- [v2rayNG](/clients/v2rayng/) 的 README 写明支持 Xray core 和 v2fly core。

因此，“V2Ray 节点”“V2Ray 客户端”这类说法只能说明协议家族，不能说明实际运行的是哪个内核，更不能据此判断兼容性。

## 与 Xray 的关系

Xray-core 的 README 在致谢部分写明，它的第一个版本是从 v2fly-core 的某次提交分叉而来，之后累积了大量改动。两个项目如今各自独立维护：V2Ray 使用 MIT 许可，Xray-core 使用 MPL-2.0 许可，版本号体系与发布节奏也不同。两者的概念与协议差异见 [Xray](/network/xray/) 词条，深入比较留给原创研究文章；更多网络术语见 [网络知识百科](/network/)。

## 资料来源与局限

本页依据 v2fly/v2ray-core 与原 v2ray/v2ray-core 仓库的 README、V2Fly 官网（首页、下载安装、新手上路、常见问题、VMess 协议文档、工具列表）、v2rayN Wiki 与 v2rayNG README，以及 Xray-core README 的致谢部分整理。许可证与发布列表来自本站 CLIENT-SOURCES.json。

局限：官网对项目早期历史与开发者身份说明很少，本页不补写未经官方说明的细节；配置示意只说明结构，不构成使用教程。本站没有运行或测试过 V2Ray。版本号与发布时间请以本页顶部面板显示的数据为准；使用任何代理工具都应遵守所在地法律法规。
