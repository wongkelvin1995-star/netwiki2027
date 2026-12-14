---
url: /network/bandwidth/
title: 带宽是什么？带宽、吞吐量与Mbps换算
h1: 带宽百科：带宽、吞吐量与延迟的区别及测速结果解读
description: 带宽是一条连接单位时间内能传输的最大数据量。本页辨析带宽、吞吐量与延迟，讲清 Mbps 与 MB/s 的换算，解释测速工具为什么只反映到某一台测速服务器的结果，以及晚高峰共享带宽争用为何会让速度下降。
keyword: 带宽
secondary: [吞吐量, Mbps, 网速]
section: 网络百科
breadcrumb: 带宽
parent: /network/
published: 2026-12-12
updated: 2026-12-12
dataBlock: none
related: [/network/latency/, /network/packet-loss/, /network/stable-nodes/, /network/jitter/, /pricing/]
sources:
  - label: MDN Glossary：Bandwidth
    url: https://developer.mozilla.org/en-US/docs/Glossary/Bandwidth
  - label: RFC 6349 Framework for TCP Throughput Testing（IETF）
    url: https://www.rfc-editor.org/rfc/rfc6349
  - label: RFC 5681 TCP Congestion Control（IETF）
    url: https://www.rfc-editor.org/rfc/rfc5681
  - label: Measurement Lab：NDT (Network Diagnostic Tool)
    url: https://www.measurementlab.net/tests/ndt/
  - label: 本站测速资料清单 src/data/speedtests.json（品牌方 / 站长提供，本站未复核）
faq: []
indexable: false
---

带宽（bandwidth）是一条数据连接在单位时间内最多能传输多少信息，通常用每秒比特数（bps）的倍数表示，例如 Mbps、Gbps。它描述的是“管道有多粗”；实际下载有多快，还要看吞吐量、延迟、丢包和对端服务器能给多少。

## 概念定义

MDN 将带宽定义为一段时间内能够通过某条数据连接的信息量，单位通常是 bps 的倍数。与它容易混淆的还有两个量：

| 概念 | 含义 | 常用单位 |
| --- | --- | --- |
| 带宽 | 链路的最大传输能力 | Mbps、Gbps |
| 吞吐量 | 某段时间内实际传完的数据量 | Mbps，下载软件常显示 MB/s |
| 延迟 | 数据从一端到另一端的时间 | ms |

RFC 6349 还定义了“瓶颈带宽”：整条路径上最低的那一段带宽，并指出瓶颈最常出现在接入段。家里签约 1000 Mbps，若某一段路径只有 100 Mbps，端到端吞吐量也不会超过后者。

## 工作原理

### Mbps 与 MB/s 怎么换算

1 字节（Byte）等于 8 比特（bit）。运营商套餐、测速网站通常用 Mbps（兆比特每秒），浏览器和下载软件常用 MB/s（兆字节每秒）。100 Mbps 理论上约等于 12.5 MB/s，再扣除协议头等开销，下载软件显示的数值会更低一些。

### 吞吐量为什么跑不满带宽

- **窗口与时延**：RFC 6349 把带宽时延积（BDP）定义为链路容量与端到端时延的乘积，TCP 接收窗口至少要达到 BDP 才能跑满链路。文中举例，16 KB 的窗口在 10 ms 往返时延下只能跑到约 12.8 Mbps。同样的窗口放到更远的线路上，单连接吞吐量还会更低。
- **丢包**：RFC 5681 规定发现丢包就降低拥塞窗口，[丢包](/network/packet-loss/)越多，速度越难提上去。
- **对端限制**：服务器自身的出口带宽、限速策略，也会成为瓶颈。

## 实际应用知识

### 测速测的是“到某一台服务器”

测速工具测的是本机到它所选测速服务器之间的这条路径。以 Measurement Lab 的 NDT 为例，官方说明它是针对“批量传输”能力的单连接测试，报告上传、下载速度与延迟，服务器由 M-Lab 部署，也有部分由网络运营方托管。换一台服务器、改用多连接测试，结果都可能不同。

资料库登记的品牌方整理图显示，灵动云四个节点在 Cloudflare Speed Test 中的下载读数为 57.5–104 Mbps，其中美国节点连接的是盐湖城的测速服务器，测试时间为凌晨 01:08–01:15（本站未复核）。这组数字同时取决于测速服务器位置和时段，不能代表晚间或访问其他网站时的速度。

### 晚高峰与共享带宽

家庭宽带的上联、代理节点的出口带宽，通常由许多用户共享。晚间用户集中上网时，每人能分到的吞吐量下降，缓冲排队也会抬高延迟。RFC 6349 的吞吐测试方法要求先测出线路未拥塞时的往返时延，并建议选在非忙时进行，因为忙时的缓冲排队会让读数偏高。所以同一条线路在凌晨和晚上 9 点测速，差距可能很大。

### 流量额度不是带宽

套餐页上的“每月 500 GB”说的是可用的数据总量，而“带宽”说的是速率。比较[机场套餐价格](/pricing/)时，两者要分开看：流量多不代表速度快，宣传的“单节点最高速率”也不等于每个用户能分到的速度。

## 相关术语

- **上行 / 下行**：上传与下载两个方向的带宽，家庭宽带套餐的两者常常并不相等。
- **瓶颈带宽**：路径上最窄的一段。
- **带宽时延积（BDP）**：决定 TCP 需要多大窗口的关键量。
- **[网络延迟](/network/latency/)与[抖动](/network/jitter/)**：与带宽并列的另外两项基本指标。

## 常见误区

1. **带宽大，延迟就低**：带宽决定能同时传多少，延迟主要由距离和排队决定，两者不能互相替代。
2. **测速快，所有网站都快**：测速只反映到测速服务器的那条路径。
3. **把 Mbps 当成 MB/s**：两者相差 8 倍，混淆之后很容易误以为宽带“缩水”。
4. **一次测速代表长期水平**：时段、服务器、并发连接数都会改变结果，长期判断见[稳定节点](/network/stable-nodes/)词条。

## 风险说明

- 通过[代理](/network/proxy/)测速产生的数据通常会计入套餐流量，频繁大流量测速会消耗额度。
- M-Lab 的说明写明，测试结果会连同运营商分配的 IP 地址一起被收集，使用第三方测速服务前应了解其数据政策。
- 品牌宣传的“不限速”“最高若干 Gbps”多为品牌说明，没有长期、多时段的吞吐量记录时，只能当作宣传语理解；线路类型相关的宣称见[专线](/network/dedicated-lines/)词条。

## 资料来源与局限

带宽定义引自 MDN 术语表；瓶颈带宽、带宽时延积和基准时延的测量建议引自 IETF 的 [RFC 6349](https://www.rfc-editor.org/rfc/rfc6349)，拥塞窗口行为引自 RFC 5681；测速工具的说明引自 [Measurement Lab 的 NDT 页面](https://www.measurementlab.net/tests/ndt/)。文中测速数字来自品牌方提供的整理图，本站只做转录、没有复核；本站也没有自行进行的带宽测量。
