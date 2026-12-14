---
url: /network/https/
title: HTTPS是什么？HTTPS与网络代理之间的关系
h1: HTTPS 百科：TLS 握手、证书、SNI 与代理的可见范围
description: HTTPS 是使用 TLS 加密的 HTTP。本页说明 TLS 提供的身份认证、保密与完整性，证书和证书颁发机构的作用，SNI 与 ECH 的区别，并逐项分析网络代理在 HTTPS 连接中能看到什么、看不到什么。
keyword: HTTPS
secondary: [TLS, SSL证书, SNI]
section: 网络百科
breadcrumb: HTTPS
parent: /network/
published: 2026-12-12
updated: 2026-12-12
dataBlock: none
related: [/network/proxy/, /network/dns/, /network/latency/, /security/fake-clients/, /subscription/security/]
sources:
  - label: MDN Glossary：HTTPS
    url: https://developer.mozilla.org/en-US/docs/Glossary/HTTPS
  - label: MDN：Transport Layer Security (TLS)
    url: https://developer.mozilla.org/en-US/docs/Web/Security/Transport_Layer_Security
  - label: RFC 8446 The TLS Protocol Version 1.3（IETF，已被 RFC 9846 取代）
    url: https://www.rfc-editor.org/rfc/rfc8446
  - label: RFC 9846 The TLS Protocol Version 1.3（IETF）
    url: https://www.rfc-editor.org/rfc/rfc9846
  - label: RFC 6066 TLS Extensions（含 Server Name Indication，IETF）
    url: https://www.rfc-editor.org/rfc/rfc6066
  - label: RFC 9849 TLS Encrypted Client Hello（IETF）
    url: https://www.rfc-editor.org/rfc/rfc9849
  - label: RFC 9110 HTTP Semantics（CONNECT 方法，IETF）
    url: https://www.rfc-editor.org/rfc/rfc9110.html
  - label: MDN：Understanding latency（首次请求与连接复用）
    url: https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/Understanding_latency
faq: []
indexable: false
---

HTTPS（HyperText Transfer Protocol Secure）就是运行在 TLS 加密通道里的 HTTP。它保证三件事：你连上的是证书所证明的那个网站，内容在传输途中不被读取，也不被悄悄修改；但它并不隐藏“你在和哪台服务器通信”这一层信息，这正是理解 HTTPS 与网络代理之间关系的关键。

## 概念定义

MDN 把 HTTPS 定义为 HTTP 的加密版本，使用 TLS（Transport Layer Security，传输层安全）加密客户端与服务器之间的全部通信。TLS 由早年的 SSL 发展而来，所以“SSL 证书”这个旧称至今仍在使用。TLS 1.3 最初由 2018 年的 RFC 8446 定义，2026 年 7 月发布的 RFC 9846 已取代它成为现行规范；两份文档都把安全通道的目标概括为身份认证、保密性和完整性。

## 工作原理

### 握手与证书

建立 HTTPS 连接时，客户端与服务器先做 TLS 握手，协商协议版本、密码套件和会话密钥。服务器出示数字证书，证书中含有经过签名的服务器公钥，把密钥与域名绑定，浏览器据此确认对方确实是 `https://example.com` 的持有者。MDN 提到 Let's Encrypt 是被广泛使用的免费证书颁发机构（CA）。握手完成后，HTTP 请求头和正文都在加密通道内传输。

### SNI 与 ECH

同一个 IP 上往往托管着许多网站。RFC 6066 定义的 SNI（Server Name Indication）扩展，让客户端在握手第一条消息 ClientHello 中告诉服务器要访问哪个主机名。RFC 9849 指出，TLS 1.3 已加密握手的大部分内容（包括服务器证书），但明文的 SNI 仍会暴露目标域名，是 TLS 1.3 中最敏感的未加密信息之一。

RFC 9849 定义的 ECH（Encrypted Client Hello）用服务器公钥加密“内层” ClientHello，外层只露出服务方的公共名称。规范同时说明，明文 [DNS](/network/dns/) 查询和服务器 IP 仍可能透露访问对象，所以只启用 ECH 并不能完全隐藏访问目标，通常还要配合加密 DNS 来减少暴露面。

## 实际应用知识：HTTPS 与网络代理之间的关系

无论是 HTTP 代理通过 CONNECT 方法建立隧道（RFC 9110），还是 SOCKS5 代理转发 TCP 连接，代理都只是“搬运”加密后的字节。以没有在设备上安装额外根证书、未启用 ECH 的普通情况为例：

| 信息 | 正向代理能否看到 | 原因 |
| --- | --- | --- |
| 目标主机名与端口 | 能 | CONNECT 请求或 SOCKS5 请求里直接写明，ClientHello 中的 SNI 也是明文 |
| 目标 IP、连接时间、传输量 | 能 | 连接由代理代为建立，天然掌握这些元数据 |
| 具体网址路径、查询参数、Cookie | 不能 | 位于加密后的 HTTP 报文内部 |
| 页面内容、表单、密码 | 不能 | 同上，前提是证书校验正常 |

这张表同样适用于代理服务商的节点：节点运营者能知道你连接了哪些网站、何时、用了多少流量，却读不到 HTTPS 页面的内容。例外是“中间人”方式——企业安全网关或调试工具会让设备信任它自己的根证书，从而解密 HTTPS。因此，任何要求你安装并信任陌生根证书或描述文件的工具都要格外谨慎。

## 相关术语

- **证书颁发机构（CA）**：签发证书、为“这个公钥属于这个域名”作担保的机构。
- **HSTS**：网站通过 `Strict-Transport-Security` 响应头要求浏览器以后只用 HTTPS 访问，MDN 将其列为首次访问之后防范 SSL 剥离（SSL stripping）的手段。
- **混合内容**：HTTPS 页面里加载的 HTTP 资源，MDN 认为这类内容不安全。
- **0-RTT**：TLS 1.3 允许恢复会话时在第一轮就发送数据，省去一次往返，对[网络延迟](/network/latency/)较高的线路更有意义。

## 常见误区

1. **看到小锁就说明网站可信**：小锁只说明连接已加密、证书与域名匹配，并不代表网站本身合法；仿冒网站同样可以申请证书，下载客户端时尤其要警惕[假冒客户端](/security/fake-clients/)。
2. **走了代理，别人就看不到我访问的网站**：见上表，代理运营者能看到主机名与元数据。
3. **订阅地址是 https 就不会泄露**：传输被加密，但链接本身就是凭据，被转发或截图后任何人都能使用，详见[订阅链接安全](/subscription/security/)。
4. **HTTPS 一定很慢**：MDN 指出 TLS 握手确实会延长首次建立连接的时间，但后续请求可以沿用已建立的连接，延迟随之降低。

## 风险说明

- 浏览器出现证书警告时不要直接点“继续访问”，它可能意味着中间有人替换了证书。
- 不要安装来源不明的根证书、描述文件或“证书修复工具”。
- 公共 Wi-Fi 下访问仍使用 HTTP 的页面，内容可能被读取或篡改。
- HTTPS 保护的是传输过程，不保护服务端如何存储和使用你的数据，也不保证[代理](/network/proxy/)运营者不记录元数据。

## 资料来源与局限

本页的协议描述来自 MDN 文档与 IETF 的 RFC 8446、[RFC 9846](https://www.rfc-editor.org/rfc/rfc9846)、RFC 6066、[RFC 9849](https://www.rfc-editor.org/rfc/rfc9849) 和 RFC 9110。ECH 已有正式规范，但浏览器、服务器和代理客户端是否支持、默认是否开启，各有不同，本页不作判断。“代理能看到什么”的表格描述的是一般原理，具体代理协议若另有加密层，只改变“本机到节点”这一段，不改变节点能看到的元数据。
