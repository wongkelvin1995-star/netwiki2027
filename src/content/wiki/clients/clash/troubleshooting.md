---
url: /clients/clash/troubleshooting/
title: Clash故障排查：订阅、节点、TUN 与 DNS 问题
h1: Clash 故障排查思路：按故障类型逐层定位
description: Clash连不上通常不是单一原因。本页的 Clash故障排查按类型展开：订阅更新失败、节点全部超时、系统代理与 TUN 冲突、DNS 问题、内核与客户端版本不匹配、端口冲突，说明每类先看什么、何时联系服务商或向客户端项目反馈。
keyword: Clash故障排查
secondary: [Clash连不上, Clash TUN模式问题]
section: 客户端百科
breadcrumb: Clash故障排查
parent: /clients/clash/
published: 2026-12-12
updated: 2026-12-12
dataBlock: none
related: [/clients/clash/, /subscription/errors/, /network/dns/, /clients/clash/nodes/, /clients/clash/releases/]
sources:
  - label: Clash Verge Rev 文档：名词解释（系统代理、TUN、服务模式、UA）
    url: https://clash-verge-rev.github.io/guide/term.html
  - label: Clash Verge Rev 文档：常见问题（Windows）
    url: https://clash-verge-rev.github.io/faq/windows.html
  - label: Clash Verge Rev 文档：常见问题（macOS）
    url: https://clash-verge-rev.github.io/faq/macos.html
  - label: Clash Verge Rev 文档：常见问题（其他）
    url: https://clash-verge-rev.github.io/faq/other.html
  - label: Mihomo 文档：DNS
    url: https://wiki.metacubex.one/config/dns/
  - label: Mihomo 文档：三方工具/客户端（非内核问题的反馈说明）
    url: https://wiki.metacubex.one/startup/client/client/
  - label: Mihomo 文档首页（文档基于最新 Alpha 分支的说明）
    url: https://wiki.metacubex.one/
  - label: mihomo-party-org/clash-party Releases（发布说明中的安全修复条目）
    url: https://github.com/mihomo-party-org/clash-party/releases
faq:
  - q: Clash 连不上时，应该先换节点还是先重装客户端？
    a: 两者都不是第一步。先看客户端日志，判断问题出在订阅获取、节点连接、本机代理方式还是 DNS；重装客户端通常解决不了订阅失效或节点故障，频繁切换节点也可能掩盖真正原因。
  - q: 退出 Clash 后电脑上不了网，是什么原因？
    a: 常见原因是客户端异常退出（断电、蓝屏、强制结束等），没有来得及关闭系统代理，系统仍把流量指向已不存在的本地端口。Clash Verge Rev 文档建议到系统的代理设置里手动关闭“使用代理服务器”。
indexable: false
---

Clash连不上，多数时候可以归到少数几类故障：订阅没有更新成功、节点连不通、本机流量没有进入客户端（系统代理或 TUN 的问题）、DNS 解析出错、内核与客户端版本不匹配、端口被占用。Clash故障排查的关键是先确定问题在哪一层，再看对应的日志和设置，而不是反复重装或盲目换节点。本页只讲故障类型与判断思路，不提供任何针对网络审查的规避操作；使用代理服务时请遵守所在地法律法规与服务条款。

## 先判断故障在哪一层

| 现象 | 可能所在层 | 先看什么 |
| --- | --- | --- |
| 订阅更新失败、导入报错 | 订阅获取 | 错误提示、订阅是否到期或被重置 |
| 所有节点测速超时 | 本机网络、DNS 或服务商 | 日志中的 DNS 错误、防护软件、直连是否正常 |
| 节点有延迟，但网页打不开 | 规则、模式或 DNS | 当前是规则 / 全局 / 直连哪种模式，请求命中了哪条规则 |
| 只有部分程序不走代理 | 入站方式 | 用的是系统代理还是 TUN |
| 界面空白、内核无法启动 | 客户端与内核 | 端口占用、内核文件是否被删除、版本是否匹配 |

Mihomo 文档特别说明，第三方客户端不由 MetaCubeX 直接控制，非内核产生的问题应反馈给对应客户端。分清层级，也就分清了该向谁求助，这是整个 Clash故障排查流程的起点。

## 订阅更新失败

常见原因有：订阅已到期或被重置；当前网络访问不到订阅服务器；服务商按 UA 判断客户端类型，返回了无法解析的格式；导入时出现证书错误。

证书错误要谨慎对待：Clash Verge Rev 文档提供的“允许无效证书”选项本身就标注为“危险”，勾选前先确认是不是防护软件或网络设备改写了 HTTPS 连接。更通用的原因清单见 [订阅更新失败原因](/subscription/errors/)。

## 所有节点都超时

先确认不经过代理时本机网络是否正常，再看日志。Clash Verge Rev 文档的常见问题页列出两类本机原因：

- **DNS**：节点地址是域名时，需要先解析。Mihomo 用 `proxy-server-nameserver` 专门解析节点域名；如果所选的解析服务器在当前网络不可达，日志里会出现 `dns resolve failed` 之类的解析错误，使用域名的节点随之测速超时。
- **防护软件**：杀毒软件对 HTTPS 连接做加密扫描时，延迟测试可能立即报超时，网站却还能访问。

延迟测试的含义与局限见 [Clash节点知识](/clients/clash/nodes/)。以上都排除后仍全部超时，再查看服务商公告。

## 系统代理与 TUN 模式的冲突

Clash Verge Rev 文档对两种入站方式的解释是：**系统代理**是在系统约定的位置写入代理端口，由应用自觉读取，并非所有程序都遵守，也不能代理 UDP 流量；**TUN 模式**会创建一张虚拟网卡，通过路由把流量重定向进来，能处理 TCP 与 UDP，不依赖应用是否配合。代理的基本概念见 [代理是什么](/network/proxy/)。

常见冲突类型：

- 与其他会改写网络设置的工具同时运行（Clash Verge Rev 文档以基于 hosts 工作的 Watt Toolkit 为例，情况复杂时最终建议两者不要同时使用）；
- 开启 TUN 后，多个网卡、虚拟机网卡或重叠网段与规则冲突（文档提到 VMware 的虚拟网卡）；
- 从 Wi-Fi 切换到网线后，配置仍绑定原来的出口网卡，日志反复出现 `reject loopback address connection`；
- macOS 上开启 TUN 后系统 DNS 被修改（文档 macOS 常见问题中的条目）；
- Windows 的 UWP 应用受沙盒限制，无法访问本地回环地址，因此不走系统代理；
- 客户端异常退出后系统代理没有关闭，导致“不开 Clash 就上不了网”。

TUN 通常需要管理员权限。文档说明，“服务模式”的作用就是让非管理员身份也能启动 TUN，并且需要在系统防火墙中放行内核程序。

## DNS 相关问题

Mihomo 内置 DNS 模块：`enable` 为 false 时使用系统 DNS；`enhanced-mode` 可选 `fake-ip` 或 `redir-host`（默认 `redir-host`）；`use-system-hosts` 默认查询系统 hosts 文件。由此会衍生出几类问题：

- 启用了内核 DNS，却没有为公司内网域名指定解析服务器，导致内网域名无法访问（Clash Verge Rev 文档建议用 `nameserver-policy` 指定）；
- 其他“加速器”类软件改写了系统 hosts，而内核默认会读取 hosts，造成部分网站异常；
- 订阅自带的 DNS 设置与客户端的 DNS 覆写互相影响，实际生效的值和预期不同。

DNS 的基础概念见 [DNS](/network/dns/)。

## 内核与客户端版本不匹配

图形客户端内置 Mihomo 内核，两者版本分开计算。Mihomo 文档首页说明，文档按最新的 Alpha 分支编写，内核版本较低时部分功能可能不支持；因此订阅里用到的新字段，在旧内核上可能直接导致配置加载失败。反过来，部分旧字段已被标注弃用。

排查时分别记下客户端版本和内核版本，再对照发布说明。升级前后该核对什么，见 [Clash版本记录](/clients/clash/releases/)。

## 端口冲突

客户端需要在本机监听代理端口和外部控制端口。Clash Verge Rev 文档提到：其他程序占用默认代理端口时，部分网站会无法访问；外部控制端口被占用（或访问密钥含中文字符）时，代理界面会一片空白，日志出现 `bind` 相关的权限错误。同时运行两个 Clash 系客户端时，它们可能争用同一组端口，做 Clash故障排查时可以先确认后台只有一个客户端在运行。

## 什么时候联系服务商，什么时候找客户端项目

- **联系服务商**：订阅链接失效或返回空内容；本机网络与 DNS 正常、换网络后节点仍全部超时；某地区节点集体异常。
- **向客户端项目反馈**：界面崩溃、安装失败、设置无法保存等问题，到对应项目的 GitHub Issues 提交。
- **向内核项目反馈**：能在不同客户端上复现、与配置解析或协议实现有关的问题。

求助前先把日志里的订阅地址和令牌删去：Clash Party 的一份发布说明专门修复过“原始错误日志泄露订阅令牌”，可见日志确实可能带有这类信息。家族各项目的关系见 [Clash百科](/clients/clash/)，内核说明见 [Mihomo内核](/clients/mihomo/)。

## 资料来源与局限

- 故障类型与原因主要引用自 Clash Verge Rev 文档的名词解释与常见问题页，DNS 字段说明引用自 Mihomo 官方文档；不同客户端的设置名称和位置可能不同，以各自文档为准。
- 本页是分类与判断思路，不是逐步操作教程，也不涉及任何网络审查规避方法。
- 本站没有实际排障记录可供引用；版本相关信息以 Clash 百科页的数据面板为准。
