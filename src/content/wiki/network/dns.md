---
url: /network/dns/
title: DNS是什么？域名解析基础知识
h1: DNS 百科：递归解析、权威服务器、TTL 缓存与加密 DNS
description: DNS 负责把域名翻译成 IP 地址。本页讲解递归解析器与权威服务器的分工、TTL 缓存、DoH（RFC 8484）与 DoT（RFC 7858）、DNS 污染与劫持的概念、DNS 泄露的含义，以及代理客户端为什么要单独提供 DNS 设置。
keyword: DNS
secondary: [域名解析, DNS服务器, DNS污染, DNS泄露]
section: 网络百科
breadcrumb: DNS
parent: /network/
published: 2026-12-12
updated: 2026-12-12
dataBlock: none
related: [/network/proxy/, /network/https/, /network/yaml/, /clients/mihomo/, /ai/network-issues/]
sources:
  - label: RFC 1034 Domain Names - Concepts and Facilities（IETF）
    url: https://www.rfc-editor.org/rfc/rfc1034
  - label: RFC 7858 DNS over TLS（IETF）
    url: https://www.rfc-editor.org/rfc/rfc7858
  - label: RFC 8484 DNS Queries over HTTPS（IETF）
    url: https://www.rfc-editor.org/rfc/rfc8484
  - label: RFC 3833 Threat Analysis of the Domain Name System（IETF）
    url: https://www.rfc-editor.org/rfc/rfc3833
  - label: RFC 9076 DNS Privacy Considerations（IETF）
    url: https://www.rfc-editor.org/rfc/rfc9076
  - label: MDN Glossary：DNS
    url: https://developer.mozilla.org/en-US/docs/Glossary/DNS
  - label: mihomo 官方文档：DNS 配置
    url: https://wiki.metacubex.one/en/config/dns/
faq:
  - q: 修改设备的 DNS 服务器能让网速变快吗？
    a: 一般不会提高线路带宽。换 DNS 改变的是域名解析耗时，以及使用 CDN 的网站把你分配到哪台服务器；如果原解析器响应慢或返回了较远的服务器，更换后首次打开网页可能更快，但下载速度主要仍由线路决定。
indexable: false
---

DNS（Domain Name System，域名系统）是把 example.com 这类域名翻译成 IP 地址的分布式查询系统。浏览器、App 和代理客户端在建立连接之前几乎都要先查一次 DNS；查询走哪条路、交给谁回答，会同时影响能否访问、速度快慢和隐私暴露范围。

## 概念定义

MDN 将 DNS 描述为分层、去中心化的命名系统，最主要的用途是把便于记忆的域名映射为数字形式的 IP 地址，这一过程叫 DNS 查询（lookup）；由 IP 反查域名则叫反向查询。DNS 的基本概念由 1987 年的 RFC 1034 与 RFC 1035 奠定：域名空间是一棵树，每个节点上挂着资源记录（RR），常见类型有 A、AAAA、CNAME、NS、MX 等。

## 工作原理

### 一次解析经过哪些角色

1. **存根解析器（stub resolver）**：操作系统或应用内的简单解析程序，只负责把问题交给上游。
2. **递归解析器**：通常由运营商、路由器或公共 DNS 服务提供，替客户端把问题问到底。RFC 1034 称之为递归模式；在迭代模式下，服务器只告诉客户端“该去问谁”。
3. **根、顶级域与权威服务器**：递归解析器从根开始逐级被指引，最终由负责该域名区域（zone）的权威服务器给出答案。

### 缓存与 TTL

每条资源记录都带有 TTL（Time To Live）。RFC 1034 对它的定义是：记录在缓存中可以保留多长时间的上限。递归解析器、操作系统和浏览器都会缓存结果，所以改了解析记录后各地生效时间不同；同样，一次被篡改的结果也可能在缓存里停留一段时间。

### 加密 DNS：DoT 与 DoH

传统 DNS 默认通过 53 端口明文传输。RFC 7858 定义的 DoT（DNS over TLS）用 TLS 加密客户端与递归解析器之间的通信，默认使用 TCP 853 端口；RFC 8484 定义的 DoH（DNS over HTTPS）把每一次查询映射为一次 HTTPS 交换，报文类型为 `application/dns-message`，支持 GET 与 POST。RFC 9076 提醒，加密只保护“路上”的查询，递归解析器本身仍能看到全部查询内容。

## 相关术语

- **DNS 污染 / DNS 劫持**：泛指客户端拿到错误解析结果的现象。RFC 3833 归纳的威胁包括：在链路上截获查询并抢先返回伪造应答、猜测查询 ID、借 CNAME 或 NS 记录向缓存“投毒”，以及所信任的解析服务器本身返回被改动的答案。中文语境里，“污染”多指路径上注入的伪造应答，“劫持”多指解析服务器或网关有意改写结果，两词边界并不严格。
- **DNS 泄露**：使用[代理](/network/proxy/)或 VPN 时，域名查询没有沿用户预期的路径发出，而是交给了本地网络或运营商的解析器。这是社区用语而非标准术语，本质是 RFC 9076 讨论的“谁能看到查询”问题。
- **DNSSEC**：为 DNS 应答提供签名校验，解决“答案是否被篡改”，不解决“查询是否被看见”。RFC 7858 明确说明两者相互独立、可以并用。

## 常见误区

- **换个 DNS 网速就翻倍**：DNS 只影响解析耗时和拿到哪个 IP，带宽与[网络延迟](/network/latency/)主要由线路决定。
- **用了 DoH 就完全隐私**：解析服务商仍掌握完整的查询记录；目标 IP 以及 TLS 握手中的 SNI 也可能暴露访问对象，详见 [HTTPS](/network/https/) 词条。
- **清掉浏览器缓存就等于清掉 DNS 缓存**：浏览器、操作系统、路由器和递归解析器各有缓存，TTL 未到期前上游也可能继续返回旧记录。
- **加密 DNS 能防所有篡改**：RFC 7858 指出，在不验证服务器身份的“机会式”模式下，链路上的主动攻击者仍可破坏其隐私保护。

## 实际应用知识：代理客户端为什么有 DNS 设置

代理客户端要决定两件事：域名在哪里解析，解析结果拿来做什么。以 [Mihomo内核](/clients/mihomo/) 官方文档中的 DNS 配置为例：

- `enable` 为 false 时，直接使用系统 DNS；
- `nameserver` 与 `fallback` 分别是默认和备用解析服务器，文档示例同时出现 `https://` 与 `tls://` 形式的地址；
- `proxy-server-nameserver` 只用来解析代理节点自身的域名；
- `nameserver-policy` 可以为特定域名指定解析服务器，优先级高于前两者；
- `enhanced-mode` 可选 `fake-ip` 或 `redir-host`（默认），前者配合 `fake-ip-range` 指定的地址段使用；
- `use-system-hosts` 决定是否读取系统 hosts 文件。

这些选项决定 DNS 查询会不会绕开代理直接发往本地网络，因而与 DNS 泄露和规则分流的准确性直接相关。字段拼写和缩进错误是配置加载失败的常见原因，可参考 [YAML配置](/network/yaml/) 词条。

## 风险说明

- 明文 DNS 会把访问的域名暴露给链路上的观察者和解析服务商。
- 选用某个公共加密 DNS，等于把完整查询记录交给该服务商，应阅读其隐私政策。
- 来源不明的“优化 DNS”或配置文件可能把特定域名指向仿冒站点，下载软件、登录账号前应核对域名和证书。
- 解析异常有时会被误判为服务故障，排查 [AI工具网络问题](/ai/network-issues/) 时，应先确认解析结果，再判断连接本身。

## 资料来源与局限

本页的协议定义来自 IETF 的 RFC 1034、[RFC 7858](https://www.rfc-editor.org/rfc/rfc7858)、[RFC 8484](https://www.rfc-editor.org/rfc/rfc8484)、RFC 3833、RFC 9076 与 MDN 术语表；代理客户端的 DNS 字段只引用了 mihomo 官方文档中列出的内容，其他客户端的选项名称与行为可能不同。“DNS 污染”“DNS 泄露”是社区用语，本页只解释其概念，不针对任何特定网络环境提供规避方法。
