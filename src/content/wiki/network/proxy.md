---
url: /network/proxy/
title: 代理是什么？代理服务器的原理、类型与VPN区别
h1: 代理百科：正向代理、HTTP CONNECT、SOCKS5 与 TUN 接管
description: 代理是替客户端转发网络请求的中间节点。本页解释正向代理与反向代理、HTTP CONNECT 隧道与 SOCKS5（RFC 1928）、系统代理、分应用代理与 TUN 接管三种接入方式，以及代理与 VPN 的区别和使用风险。
keyword: 代理
secondary: [代理服务器, 网络代理, 正向代理]
section: 网络百科
breadcrumb: 代理
parent: /network/
published: 2026-12-12
updated: 2026-12-12
dataBlock: none
related: [/network/dns/, /network/https/, /network/latency/, /clients/mihomo/, /network/residential-ip/]
sources:
  - label: RFC 9110 HTTP Semantics（中介角色定义与 CONNECT 方法，IETF）
    url: https://www.rfc-editor.org/rfc/rfc9110.html
  - label: RFC 1928 SOCKS Protocol Version 5（IETF）
    url: https://www.rfc-editor.org/rfc/rfc1928
  - label: RFC 1929 Username/Password Authentication for SOCKS V5（IETF）
    url: https://www.rfc-editor.org/rfc/rfc1929
  - label: RFC 4026 Provider Provisioned VPN Terminology（IETF）
    url: https://www.rfc-editor.org/rfc/rfc4026
  - label: MDN：Proxy servers and tunneling
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Proxy_servers_and_tunneling
  - label: MDN Glossary：Proxy server
    url: https://developer.mozilla.org/en-US/docs/Glossary/Proxy_server
  - label: mihomo 官方文档：TUN 入站
    url: https://wiki.metacubex.one/en/config/inbound/tun/
faq: []
indexable: false
---

代理（proxy）是位于客户端与目标服务器之间、替客户端转发请求的中间程序或主机：客户端把请求交给代理，代理再去连接目标，并把结果送回。日常所说的“挂代理”多数指用户自己选择的正向代理；它会改变目标网站看到的来源地址，但本身既不等于加密，也不等于匿名。

## 概念定义

IETF 的 HTTP 语义规范 RFC 9110 把 proxy 定义为“由客户端选择、通常通过本地配置规则启用的消息转发者”；与之相对的 gateway 又称反向代理（reverse proxy），它对外扮演源站，替服务器接收请求。MDN 术语表采用同样的二分法：正向代理替用户出去访问，反向代理替服务器接住访问。

本站所说的代理服务器、网络代理，默认指正向代理。CDN、负载均衡器属于反向代理，和用户端“开代理”不是一回事。RFC 9110 还提到一类不由客户端选择、在网络中途截获流量的 interception proxy，中文常称透明代理。

## 工作原理

### HTTP 代理与 CONNECT 隧道

明文 HTTP 请求可以整条交给代理转发。访问 HTTPS 网站时，客户端先向代理发送 `CONNECT 主机名:端口` 请求；按照 RFC 9110 的规定，代理据此建立到目标的隧道，返回成功响应后只做双向的“盲转发”，直到隧道关闭。MDN 补充说明，并非所有代理都支持 CONNECT，有些只允许连接 443 端口。

### SOCKS5

SOCKS5 由 1996 年的 RFC 1928 定义，位于应用层与传输层之间，提供三条命令：建立 TCP 连接的 CONNECT、等待对方回连的 BIND，以及转发 UDP 的 UDP ASSOCIATE。目标地址可以是 IPv4、IPv6，也可以直接写域名，这意味着域名解析可以交给代理端完成。认证方式在握手时协商，其中用户名/密码方式（RFC 1929）以明文传送密码，RFC 自己也提醒在可能被嗅探的网络中不宜使用。

### 三种接入方式

| 方式 | 作用范围 | 特点 |
| --- | --- | --- |
| 系统代理 | 读取操作系统代理设置的程序 | 浏览器通常会遵守；命令行工具和部分应用可能不读取 |
| 分应用代理 | 只在某个程序内填写代理地址 | 影响面小、便于排查，但要逐个配置 |
| TUN 接管 | 通过虚拟网卡接收系统流量 | 不依赖应用是否支持代理设置，需要更高系统权限 |

以 [Mihomo内核](/clients/mihomo/) 的官方文档为例：TUN 入站通过虚拟网卡捕获系统流量，`auto-route` 自动设置全局路由，`dns-hijack` 把匹配的 DNS 请求导入内核自带的解析模块。这只代表该项目的设计，其他客户端的实现以各自文档为准。

## 相关术语

- **VPN（虚拟专用网络）**：RFC 4026 把 VPN 描述为利用公共或专用网络组建、与其他用户隔离、成员之间如同处在私有网络中通信的群组。常见的 VPN 软件在网络层接管整机路由。
- **PAC 文件**：浏览器用来决定某个网址直连还是走代理的脚本，MDN 给出了 `FindProxyForURL` 函数示例。
- **出口 IP**：目标网站看到的来源地址，与[住宅IP](/network/residential-ip/)、原生IP 等说法直接相关。
- **规则分流**：客户端按域名、IP 等条件决定某条连接直连、走代理还是拒绝。

## 常见误区

1. **代理就是加密**：HTTP 代理与 SOCKS5 协议本身都不加密传输内容，内容是否加密取决于上层是否使用 [HTTPS](/network/https/)，或代理协议是否另有加密层。
2. **代理就是匿名**：代理运营者能看到连接的元数据，明文流量还能看到内容；网站也可以通过账号、Cookie 和浏览器特征识别用户。
3. **开了系统代理，所有程序都走代理**：系统代理只对读取该设置的程序有效，这也是 TUN 方式出现的原因之一。
4. **代理和 VPN 只是叫法不同**：典型 VPN 接管网络层路由，典型代理只处理交给它的应用连接；不少产品兼具两种形态，要看具体实现。

## 实际应用知识

- 排查“某个程序不走代理”时，先确认它是否读取系统代理设置，再考虑分应用配置或 TUN 方式。
- 使用 SOCKS5 时，域名是在本机解析还是交给代理端解析，决定了 [DNS](/network/dns/) 查询从哪里发出，这正是“DNS 泄露”讨论的起点。
- 经过代理后，[网络延迟](/network/latency/) 大致是“本机到代理”与“代理到目标”两段之和，代理所在位置会直接影响体验。
- 企业和校园网络常要求通过指定代理访问外网，PAC 文件与系统代理在这类环境中很常见。

## 风险说明

代理运营者处在流量必经之路上，能记录访问了哪些主机、何时访问、传输了多少数据；对未加密的 HTTP 流量还能读取和改写内容。来源不明的免费代理，以及捆绑了代理组件的所谓“加速器”，风险更高，相关案例见[免费节点风险](/security/free-nodes/)。使用代理访问任何服务时，仍须遵守所在地法律法规与服务条款；这一话题的俗称和边界见[科学上网](/network/internet/)词条。

## 资料来源与局限

本页的定义与协议细节来自 IETF 的 [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html)、[RFC 1928](https://www.rfc-editor.org/rfc/rfc1928)、RFC 1929、RFC 4026 以及 MDN 文档，TUN 相关描述来自 mihomo 项目官方文档。各客户端对系统代理、TUN 的实现并不相同，本页只做概念辨析，不是任何软件的设置教程；客户端功能请以对应客户端页面及其官方文档为准。本页不涉及任何品牌服务质量的判断。
