---
url: /network/jitter/
title: 抖动是什么？网络抖动对通话与游戏的影响
h1: 抖动百科：时延变化、RTP 到达间隔抖动与抖动缓冲
description: 抖动指数据包时延忽大忽小的程度。本页依据 RFC 3550 的到达间隔抖动与 RFC 3393 的时延变化定义解释抖动的含义和算法，说明它为什么会让语音通话断续、游戏操作不跟手，以及抖动缓冲的作用与代价。
keyword: 抖动
secondary: [网络抖动, jitter, 时延变化]
section: 网络百科
breadcrumb: 抖动
parent: /network/
published: 2026-12-12
updated: 2026-12-12
dataBlock: none
related: [/network/latency/, /network/packet-loss/, /network/bandwidth/, /network/stable-nodes/, /network/dedicated-lines/]
sources:
  - label: RFC 3550 RTP - A Transport Protocol for Real-Time Applications（IETF）
    url: https://www.rfc-editor.org/rfc/rfc3550
  - label: RFC 3393 IP Packet Delay Variation Metric（IETF）
    url: https://www.rfc-editor.org/rfc/rfc3393
  - label: MDN Glossary：Jitter
    url: https://developer.mozilla.org/en-US/docs/Glossary/Jitter
  - label: ITU-T G.114 One-way transmission time
    url: https://www.itu.int/rec/T-REC-G.114
  - label: 本站测速资料清单 src/data/speedtests.json（品牌方 / 站长提供，本站未复核）
faq: []
indexable: false
---

抖动（jitter）描述的是数据包之间延迟的不一致程度：平均延迟 50 ms、每个包都在 48–52 ms 之间到达，抖动就小；平均同样是 50 ms、却在 20–120 ms 之间来回跳，抖动就大。它对网页和下载影响有限，对语音、视频通话和实时游戏的影响却很直接。

## 概念定义

MDN 把抖动解释为分组时延变化（packet delay variation），即数据包到达目的地的速率不均匀的程度，并指出拥塞、丢包以及同一数据流的分组走了不同路径都可能造成高抖动。

“抖动”一词在不同场合含义并不统一。IETF 的 RFC 3393 直接指出这个词容易引起混淆，因此改用更精确的“IP 分组时延变化”（IPDV），定义为所选分组的单向时延之差。而在实时音视频领域，RFC 3550（RTP 协议）定义了“到达间隔抖动”（interarrival jitter），RTP 发送端与接收端报告中的抖动字段就采用这一定义。

## 工作原理：抖动如何产生、如何计算

### 产生原因

- 路由器缓冲区的排队长度随流量变化，每个包排队时间不同；
- 路由切换或负载分担，使前后两个包走了不同路径；
- 无线链路重传，让部分包晚到；
- 中间多经过一个转发环节（例如[代理](/network/proxy/)节点），就多一处可能产生排队的位置。

### RFC 3550 的算法

RFC 3550 先比较一对分组在接收端的到达间隔与发送端的发送间隔，两者之差记为 D；再把 D 的绝对值做平滑平均，得到“平均偏差”。规范给出的递推公式为：

```text
J(i) = J(i-1) + ( |D(i-1,i)| - J(i-1) ) / 16
```

除以 16 相当于让每个新样本只占很小的权重，读数因此平滑、不会被单个异常包拉得太高。规范还说明，这个值以 RTP 时间戳单位计量。

## 实际应用知识：对通话与游戏的影响

**语音和视频通话**：声音按固定节奏采样、打包，接收端也必须按固定节奏播放。MDN 介绍，WebRTC 等应用用“抖动缓冲”先把到达的包暂存，再以稳定的速率放出，同时可能借助前向纠错、重新请求缺失分组、插入音频样本掩盖缺口等手段。缓冲越大，能吸收的抖动越多，但也意味着声音整体更晚播出；包晚到超过缓冲能力时，就等同于[丢包](/network/packet-loss/)，表现为断音或机械音。ITU-T G.114 专门就单向传输时延给出建议，并附有针对 IP 语音的时延指引，说明通话质量与端到端时延（含缓冲带来的部分）密切相关。

**实时游戏**：操作指令和位置更新到达的时间忽早忽晚，画面上可能表现为角色瞬移、回弹，或者操作反馈时快时慢。平均延迟不高、但抖动大的线路，体验可能不如延迟略高却平稳的线路。

**测速工具里的抖动**：资料库登记的品牌方整理图显示，灵动云四个节点在一次 Cloudflare Speed Test 中的抖动读数从新加坡节点的 3.84 ms 到日本节点的 11.8 ms 不等（本站未复核）。这只是凌晨时段每个节点各测一次的结果，不能说明其他时段的情况。

## 相关术语

- **时延变化（PDV / IPDV）**：RFC 3393 采用的规范称呼。
- **抖动缓冲（jitter buffer）**：接收端用来平滑到达时间的暂存区。
- **前向纠错（FEC）**：随数据附带冗余信息，缺包时可以直接恢复。
- **[网络延迟](/network/latency/)**：抖动描述的是延迟的波动，而不是延迟本身。

## 常见误区

1. **抖动就是延迟高**：高延迟线路可以很平稳，低延迟线路也可能抖动很大。
2. **带宽越大，抖动越小**：[带宽](/network/bandwidth/)充足能减少拥塞排队，但路由变化、无线干扰造成的抖动与带宽无关。
3. **不同软件的抖动数值可以直接比**：有的工具用 RFC 3550 的平滑平均，有的用标准差或相邻差值，口径不同，数字不可比。
4. **宣传为专线就没有抖动**：线路类型本身多为品牌宣称，即使属实，出口之后的公共互联网仍会带来波动，见[专线](/network/dedicated-lines/)词条。

## 风险说明

远程会议、在线课堂、语音客服等依赖实时通信的场景，不应只凭一次测速选择网络或线路，抖动需要在高峰与非高峰时段分别观察，方法见[稳定节点](/network/stable-nodes/)词条。家中 Wi-Fi 信号不佳同样会带来抖动和丢包，排查应先从本地网络开始，再看外部线路。

## 资料来源与局限

抖动的定义与算法引自 IETF 的 [RFC 3550](https://www.rfc-editor.org/rfc/rfc3550) 与 [RFC 3393](https://www.rfc-editor.org/rfc/rfc3393)，抖动缓冲及其配套手段引自 MDN 术语表；ITU-T G.114 只引用了其标题与适用范围，本页没有转述其中的具体数值。文中引用的测速数字来自品牌方提供的整理图，本站只做转录、未复核。
