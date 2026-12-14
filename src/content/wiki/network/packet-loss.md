---
url: /network/packet-loss/
title: 丢包是什么？丢包原因、测量方法与对应用的影响
h1: 丢包百科：拥塞、无线干扰与 TCP、UDP 应用的不同表现
description: 丢包指数据包在传输途中没能按时到达目的地。本页说明丢包的常见原因、丢包率如何测量（RFC 7680 单向丢包指标），TCP 重传与拥塞控制为何让少量丢包也拖慢下载，以及语音、游戏等 UDP 实时应用受到的影响。
keyword: 丢包
secondary: [丢包率, 网络丢包, 数据包丢失]
section: 网络百科
breadcrumb: 丢包
parent: /network/
published: 2026-12-12
updated: 2026-12-12
dataBlock: none
related: [/network/latency/, /network/jitter/, /network/bandwidth/, /network/stable-nodes/, /ai/network-issues/]
sources:
  - label: RFC 7680 A One-Way Loss Metric for IPPM（IETF）
    url: https://www.rfc-editor.org/rfc/rfc7680
  - label: RFC 9293 Transmission Control Protocol（IETF）
    url: https://www.rfc-editor.org/rfc/rfc9293
  - label: RFC 5681 TCP Congestion Control（IETF）
    url: https://www.rfc-editor.org/rfc/rfc5681
  - label: RFC 768 User Datagram Protocol（IETF）
    url: https://www.rfc-editor.org/rfc/rfc768
  - label: RFC 6349 Framework for TCP Throughput Testing（IETF）
    url: https://www.rfc-editor.org/rfc/rfc6349
  - label: MDN Glossary：Round Trip Time（ping 输出示例）
    url: https://developer.mozilla.org/en-US/docs/Glossary/Round_Trip_Time
  - label: MDN Glossary：Jitter（抖动缓冲与丢包隐藏）
    url: https://developer.mozilla.org/en-US/docs/Glossary/Jitter
faq:
  - q: 测速结果显示丢包率为 0%，使用中是否就不会丢包？
    a: 不一定。测速通常只发送有限数量的探测包、持续时间很短，只代表那一时段、那一条路径。丢包常在晚间拥塞、无线信号变差或节点负载升高时出现，需要长时间、多时段的统计才能判断。
indexable: false
---

丢包（packet loss）是指发出的数据包没能在合理时间内到达接收端。少量丢包在互联网上并不罕见，影响多大取决于应用：基于 TCP 的下载和网页会通过重传把数据补回来，代价是变慢；语音、视频通话和游戏等实时应用则可能直接表现为断音、卡顿或画面跳帧。

## 概念定义

IETF 的 RFC 7680（互联网标准 STD 82）给出了单向丢包的度量方法：向对端发送一个测试包，如果它在约定的等待上限 Tmax 内没有到达，就记为 1（丢失），到达则记为 0。由多次这样的单次结果组成样本，其平均值就是丢包率。规范特意按单方向测量，因为去程和回程可能走不同路径，拥塞也可能只发生在一个方向。

按这个定义，“晚到太久”与“没到”在统计上是同一回事：超过 Tmax 才到的包同样算丢失。

## 工作原理：包为什么会丢

- **拥塞**：路由器或交换机的缓冲区排满后，新到的包只能被丢弃。RFC 5681 描述的 TCP 拥塞控制正是把丢包当作网络拥塞的信号。
- **无线链路问题**：Wi-Fi 信号弱、同频干扰多时，空口传输失败率上升。
- **设备或线路故障**：光模块、网线、家用路由器过热或老化，都可能造成间歇性丢包。
- **限速与流量整形**：运营商或服务端为控制速率，会丢弃超出限额的数据。
- **代理链路中的任一段**：经过代理时，丢包可能发生在“本机到节点”或“节点到目标”中的任一段，用户最终看到的是叠加后的结果。

## 实际应用知识：TCP 与 UDP 应用的不同表现

### TCP：靠重传补齐，速度受拖累

RFC 9293 写明，TCP 通过重传确保每个数据段送达。RFC 5681 规定，发送方发现丢包后会降低拥塞窗口；如果发生重传超时，窗口甚至降到一个数据段，再从“慢启动”重新爬升。RFC 7680 也提到，丢包会限制传输协议能维持的带宽，在带宽时延积大的路径上尤其明显。所以在远距离线路上，即使丢包比例不高，下载速度也可能明显下降。RFC 6349 甚至认为，约 5% 的丢包已高到难以准确测量 TCP 吞吐量。

### UDP：不重传，交给应用处理

RFC 768 说明 UDP 不保证送达，也不防止重复。语音、视频和游戏多基于 UDP 类传输，丢掉的包往往来不及重传。MDN 介绍，WebRTC 等应用会用抖动缓冲、前向纠错、重新请求或插入音频样本来掩盖丢包，丢得多时这些手段也会失效，表现为断续和卡顿。

### 测量方法

- **ping 统计**：MDN 的示例输出在统计行写有“5 packets transmitted, 5 packets received, 0.0% packet loss”，但 5 个样本太少，ICMP 也可能被网络设备降低优先级。
- **持续探测**：在不同时段长时间、按随机间隔发送探测包，才能得到有意义的丢包率。
- **逐跳路由工具**：中间某一跳显示丢包，不一定代表它丢弃了转发流量，路由器可能只是限制了对探测包的回应；应以终点的结果为准。

## 相关术语

- **重传超时（RTO）**：等待确认超时后重新发送数据的机制。
- **快速重传**：收到三个重复确认后，不等计时器到期就重发疑似丢失的数据段（RFC 5681）。
- **拥塞窗口（cwnd）**：发送方在未收到确认前允许发出的数据量。
- **丢包隐藏**：实时音频在缺包时插入替代样本的技术。

## 常见误区

1. **测得 0% 丢包，网络就没有问题**：短时间测试只是快照，见本页 FAQ。
2. **丢包一定是节点或运营商的问题**：家里的 Wi-Fi、路由器同样是常见源头，排查应先从本地开始。
3. **ping 丢包等于应用丢包**：ICMP 与业务流量待遇可能不同，两者需要分别观察。
4. **丢包和延迟高是同一件事**：拥塞时两者常一起出现，但可以单独发生，[网络延迟](/network/latency/)与[抖动](/network/jitter/)要分开看。

## 风险说明

持续丢包会让实时通话、在线会议和游戏体验明显变差；AI 对话等需要持续接收数据的应用，也可能出现响应中断或变慢，排查思路见 [AI工具网络问题](/ai/network-issues/)。通过[代理](/network/proxy/)访问时，丢包来源更难定位，不要据此随意关闭系统防火墙或安全软件。若某条线路长期丢包严重，应结合[带宽](/network/bandwidth/)与[稳定节点](/network/stable-nodes/)词条中的多项指标综合判断，再决定是否继续付费；故障现象的分类可参考 [Clash故障排查](/clients/clash/troubleshooting/)。

## 资料来源与局限

丢包定义与测量方法引自 IETF 的 [RFC 7680](https://www.rfc-editor.org/rfc/rfc7680)，TCP 与 UDP 的行为引自 RFC 9293、[RFC 5681](https://www.rfc-editor.org/rfc/rfc5681)、RFC 768 和 RFC 6349，实时应用的应对手段引自 MDN 术语表。“少量丢包也可能明显拖慢远距离下载”是依据上述拥塞控制原理的定性说明，本站没有自行测量的数据；实际影响还取决于所用的拥塞控制算法与线路条件。
