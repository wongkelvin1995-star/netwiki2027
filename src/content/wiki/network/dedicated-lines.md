---
url: /network/dedicated-lines/
title: 专线是什么？IPLC与IEPL线路的基本概念
h1: 专线百科：IPLC、IEPL、BGP 与中转、直连线路的区别
description: 专线原指运营商出租给企业的专用传输电路。本页介绍 IPLC 与 IEPL 线路的基本概念、BGP 与中转、直连的含义和相关监管背景，并说明代理服务宣传中的“专线”为何在没有证据时只能视为品牌宣称。
keyword: 专线
secondary: [IPLC, IEPL, IPLC专线, IEPL专线]
section: 网络百科
breadcrumb: 专线
parent: /network/
published: 2026-12-12
updated: 2026-12-12
dataBlock: none
related: [/network/latency/, /network/stable-nodes/, /network/native-ip/, /providers/, /security/provider-risk/]
sources:
  - label: China Telecom Europe：International Private Lines（IPLC / IEPL 产品说明）
    url: https://chinatelecomeurope.com/product/international-private-lines/
  - label: China Telecom Americas：Ethernet Private Line (EPL) Services
    url: https://www.ctamericas.com/products/data-networking/ethernet-private-lines/
  - label: RFC 4271 A Border Gateway Protocol 4 (BGP-4)（IETF）
    url: https://www.rfc-editor.org/rfc/rfc4271
  - label: RFC 1930 Guidelines for creation, selection, and registration of an AS（IETF）
    url: https://www.rfc-editor.org/rfc/rfc1930
  - label: 工业和信息化部关于清理规范互联网网络接入服务市场的通知（工信部信管函〔2017〕32号，网信办网站转载）
    url: https://www.cac.gov.cn/2017-01/23/c_1120366809.htm
  - label: 本站机场品牌资料库 src/data/providers.json（2026-12-09，品牌资料，未核实）
faq:
  - q: 用户自己能否确认品牌所说的 IPLC 或 IEPL 专线是真的？
    a: 通常不能。电路是否存在、由哪家运营商提供、被多少用户共享，只有合同与运营商记录才能证明，而品牌很少公开这些材料。路由追踪和延迟测试只能看到表现，无法证明线路类型，因此没有证据时只能按品牌宣称理解。
indexable: false
---

在电信行业，专线（private line / leased line）是运营商出租给企业客户的专用传输电路，在客户的两个或多个站点之间提供独占的通道。代理服务宣传里的“IPLC 专线”“IEPL 专线”借用了这些电信术语，但用户通常看不到电路合同或运营商证明，因此没有证据时，这类说法只能当作品牌宣称来读。

## 概念定义

### IPLC

IPLC 常被展开为 International Private Leased Circuit（国际私有租用电路），中国电信欧洲公司的产品页则写作 International Private Line Circuit。该页面介绍，这项服务运行在具备冗余与自愈能力的 SDH 光纤网络上，为企业连接自己的办公室、供应商和客户提供可扩展的专用连接。

### IEPL

IEPL 即 International Ethernet Private Line（国际以太网专线）。中国电信欧洲公司称它基于新一代 SDH/SONET 传输，使用标准以太网接口，提供点到点或点到多点的专用国际连接；中国电信美洲公司的页面写明其 IEPL 为点到点服务，基于以太网承载于 SDH 与 DWDM 之上，对客户的 IP 地址和内部路由完全透明，接入速率从 2 Mbps 到 10 Gbps。

两者面向的都是企业客户，本质是跨境的二层或传输层通道，本身不负责互联网路由。

## 工作原理：代理服务语境中的“专线”“中转”“直连”

按品牌资料中常见的描述，代理服务里的“专线”通常指“入口服务器”与境外“出口服务器”之间的一段：用户先连接入口，流量经这段线路送到出口，再从出口访问目标网站。与之并列的说法还有：

| 说法 | 常见含义 | 需要注意 |
| --- | --- | --- |
| 中转 | 用户连接中转服务器，再由它转发到境外服务器 | 中转段走什么线路，品牌往往不说明 |
| 直连 | 用户直接连接境外服务器 | 路径完全取决于公共互联网 |
| BGP 线路 | 通常指地址通过多家上游网络宣告，以改善不同运营商用户的访问路径 | 具体含义由宣传方解释，没有统一标准 |

BGP 是 RFC 4271 定义的自治系统间路由协议，主要作用是在网络之间交换“哪些地址可以经由我到达”的信息；RFC 1930 把自治系统（AS）定义为由一个或多个网络运营者管理、具有单一且明确路由策略的一组 IP 前缀。“BGP 优化”“三网 BGP”是市场用语，不是协议本身的名称。

## 相关术语

- **SDH / SONET、DWDM**：承载专线的传输网技术。
- **入口 / 出口（落地）**：代理链路两端的服务器，出口决定目标网站看到的 IP，与[原生IP](/network/native-ip/)的讨论相关。
- **三网**：中国大陆的电信、联通、移动三家基础运营商。
- **自治系统（AS）**：BGP 交换路由信息的基本单位。

## 常见误区

1. **专线就是独享**：代理服务的一条“专线”通常由许多用户共同使用，每人分到的[带宽](/network/bandwidth/)并无保证。
2. **专线就没有延迟和抖动**：物理距离决定的[网络延迟](/network/latency/)无法消除；出口之后访问目标网站的一段，仍走公共互联网。
3. **节点名里写着 IEPL 就是 IEPL**：本站测速资料清单在相应记录中专门注明，节点名称中的 IEPL 字样不代表经过独立核验的线路类型。
4. **路由追踪能证明专线**：传输层电路在逐跳路由工具里往往不可见，看到的 IP 跳点无法证明使用了哪种电路、由谁提供。

## 实际应用知识：怎样阅读品牌的“专线”宣称

本站[机场品牌资料库](/providers/)登记的 34 家品牌，线路类型字段全部写有“专线”字样：其中 24 家提到 IPLC，19 家提到 IEPL（9 家两者都写），9 家提到 BGP。这些都是品牌自述，本站没有看到运营商合同、电路编号等可核对的证据，因此一律按“品牌宣称”处理。

能让宣称更可信的材料包括：线路由哪家运营商提供、两端所在城市、电路编号（可打码）、长期多时段的测量记录。即便有了长期测量，也只能说明“表现如何”，不能反推线路类型；判断稳定性的方法见[稳定节点](/network/stable-nodes/)词条。

## 风险说明

- **监管背景**：网信办网站转载的工信部 2017 年通知（工信部信管函〔2017〕32号）写明，基础电信企业向用户出租的国际专线，应向用户明确仅供其内部办公专用，不得用于连接境内外的数据中心或业务平台开展电信业务经营活动。读者看到面向个人销售的“专线”服务时，应了解这一背景，并遵守所在地法律法规。
- **消费风险**：为无法核实的线路类型支付溢价，或预付长期套餐后线路被调整、服务中断，损失由购买者承担，详见[品牌风险](/security/provider-risk/)。

## 资料来源与局限

IPLC 与 IEPL 的说明来自[中国电信欧洲公司](https://chinatelecomeurope.com/product/international-private-lines/)与[中国电信美洲公司](https://www.ctamericas.com/products/data-networking/ethernet-private-lines/)的产品页面，它们描述的是运营商面向企业的产品，不代表任何代理服务实际使用的线路；BGP 与 AS 定义引自 RFC 4271、RFC 1930；监管条文引自网信办网站转载的工信部通知，以官方现行文件为准。品牌线路类型统计来自站长 2026-12-09 整理的资料库，全部为品牌宣称、未经核实。
