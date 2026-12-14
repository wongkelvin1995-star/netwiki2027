---
url: /network/latency/
title: 网络延迟是什么？RTT、ping与客户端延迟测试
h1: 网络延迟百科：往返时延、握手耗时与节点延迟数字的含义
description: 网络延迟是数据从一端到达另一端所需的时间。本页解释 RTT、ping 与 TCP/TLS 握手延迟的区别，代理客户端“延迟测试”实际依赖什么请求，以及地理距离、排队和服务器处理如何共同决定延迟的高低。
keyword: 网络延迟
secondary: [延迟, RTT, ping值]
section: 网络百科
breadcrumb: 网络延迟
parent: /network/
published: 2026-12-12
updated: 2026-12-12
dataBlock: none
related: [/network/packet-loss/, /network/jitter/, /network/bandwidth/, /network/stable-nodes/, /clients/mihomo/]
sources:
  - label: MDN Glossary：Latency
    url: https://developer.mozilla.org/en-US/docs/Glossary/Latency
  - label: MDN Glossary：Round Trip Time (RTT)
    url: https://developer.mozilla.org/en-US/docs/Glossary/Round_Trip_Time
  - label: MDN：Understanding latency
    url: https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/Understanding_latency
  - label: RFC 792 Internet Control Message Protocol（IETF）
    url: https://www.rfc-editor.org/rfc/rfc792
  - label: RFC 9293 Transmission Control Protocol（IETF）
    url: https://www.rfc-editor.org/rfc/rfc9293
  - label: RFC 7679 A One-Way Delay Metric for IPPM（IETF）
    url: https://www.rfc-editor.org/rfc/rfc7679
  - label: RFC 6349 Framework for TCP Throughput Testing（IETF）
    url: https://www.rfc-editor.org/rfc/rfc6349
  - label: mihomo 官方文档：Proxy Groups 通用字段
    url: https://wiki.metacubex.one/en/config/proxy-groups/
  - label: mihomo 官方文档：Url-Test 代理组
    url: https://wiki.metacubex.one/en/config/proxy-groups/url-test/
faq:
  - q: 为什么客户端显示的节点延迟往往比直接 ping 节点服务器高？
    a: 两者测的不是同一段路程。ping 只测本机到节点的 ICMP 往返；客户端的延迟测试是经由节点向测试网址发起请求，还包含节点到测试服务器的往返、连接建立与服务器响应时间，所以数值通常更大，波动也更明显。
indexable: false
---

网络延迟（latency）是数据从发出到抵达目的地所花的时间，日常说的“延迟多少毫秒”大多指往返时延（RTT）。同样一个“延迟”数字，用 ping、TCP 握手或 HTTP 请求测出来含义各不相同；比较之前，先弄清它测的是哪一段、用什么方法测的。

## 概念定义

MDN 把延迟定义为请求的资源抵达目的地所需的网络时间，并区分网络延迟与编解码延迟。RTT（Round Trip Time，往返时延）则是一个数据包发往目的地、再收到对应确认回到源头所用的总时间，可以用 `ping` 命令测得。延迟可以按单向计，也可以按往返计。IETF 的 RFC 7679 指出，单向时延测量要求收发两端时钟高度同步，而且去程和回程可能走不同路径；日常工具为求简便，几乎都报告往返值。

## 工作原理：延迟由哪些部分组成

- **传播时延**：信号在线缆中传播需要时间，距离越远越大，这部分无法靠软件优化消除。
- **传输时延**：把一个数据包完整推上链路所需的时间，与链路速率有关。
- **排队时延**：路由器缓冲区里排队等待转发的时间。RFC 6349 指出，缓冲排队会抬高往返时延，因此建议在非高峰时段测量基准值，并以测试中的最小值作为基线。
- **处理时延**：中间设备和服务器处理请求的时间，MDN 在浏览器网络面板中将服务器响应阶段称为“Waiting”。

### 三种常见的“延迟”

| 测量方式 | 测的是什么 | 说明 |
| --- | --- | --- |
| ICMP ping | 回显请求（类型 8）到回显应答（类型 0）的往返 | RFC 792 定义；部分网络会限制或降低 ICMP 优先级 |
| TCP 握手 | SYN 发出到收到 SYN-ACK 的往返 | RFC 9293 的三次握手，建立每条新连接都要经历 |
| HTTP(S) 请求 | 从发出请求到收到响应 | 叠加了 DNS 查询、TCP 握手、TLS 协商与服务器处理 |

MDN 在解释延迟时提到，首次请求的耗时更长，因为它包含 DNS 查询、TCP 握手和 TLS 协商；后续请求复用已建立的连接，延迟会降低。

## 实际应用知识：客户端的“延迟测试”在测什么

以 [Mihomo内核](/clients/mihomo/) 的官方文档为例，代理组的 `url` 字段是“健康检查测试地址”，`timeout` 为以毫秒计的超时，`interval` 为以秒计的检测间隔，`expected-status` 规定只有响应状态码符合期望时才视为可用；url-test 类型还提供以毫秒计的“节点切换容差”。

从这些字段可以看出，这类测试依赖经由节点向测试网址发出的 HTTP(S) 请求，而不是对节点做 ICMP ping。计时具体从哪一步开始、到哪一步结束，官方文档没有详细说明。因此客户端显示的数字同时受“本机到节点”和“节点到测试服务器”两段距离影响；换一个测试网址，数值就可能整体变化。各家客户端口径也不统一，同一节点在不同软件里显示的延迟不宜直接比较，节点列表的更多背景见 [Clash节点知识](/clients/clash/nodes/)。

## 相关术语

- **单向时延**：只计一个方向的传输时间，可以揭示去程与回程的差异。
- **TTFB**：首字节时间，MDN 把它列为与 RTT 相关的术语。
- **[抖动](/network/jitter/)**：延迟忽大忽小的程度。
- **带宽时延积（BDP）**：RFC 6349 定义为链路容量与端到端时延的乘积，决定了单条 TCP 连接需要多大的窗口才能跑满链路。

## 常见误区

1. **延迟低就是网速快**：延迟和[带宽](/network/bandwidth/)是两回事；不过在高延迟线路上，单条 TCP 连接确实更难跑满带宽。
2. **一次 ping 就代表常态**：MDN 的示例中，同一目标连续 5 次 ping 的结果从约 23.8 ms 到 34.9 ms 不等，单次读数说明不了波动。
3. **节点延迟就是打开网页的延迟**：网页加载还包括 DNS、握手、多个请求和服务器处理，详见 [HTTPS](/network/https/) 与 [DNS](/network/dns/) 词条。
4. **ping 不通就说明节点不可用**：服务器可能只是不回应 ICMP，而其他端口照常工作。

## 风险说明

延迟数字最容易被拿来做宣传：品牌页面上的“低延迟”很少说明测试时段、测试者位置和工具。仅凭一组数字预付长期套餐，相当于用一次观测代替长期表现，理由见[稳定节点](/network/stable-nodes/)词条。另外，晚间高峰时排队时延上升，延迟偏高还常伴随[丢包](/network/packet-loss/)，排查时应把几个指标放在一起看。

## 资料来源与局限

延迟与 RTT 的定义引自 MDN；ICMP 回显与 TCP 握手分别引自 IETF 的 [RFC 792](https://www.rfc-editor.org/rfc/rfc792) 与 [RFC 9293](https://www.rfc-editor.org/rfc/rfc9293)；排队与基准时延的说法引自 RFC 6349。客户端延迟测试只引用了 [mihomo 文档](https://wiki.metacubex.one/en/config/proxy-groups/)中列出的字段，其他客户端的测试方法以各自文档为准；本页没有任何自行测量的数据。
