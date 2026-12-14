---
url: /clients/shadowrocket/subscription/
title: "小火箭订阅链接：格式、品牌资料与保管方法"
h1: "小火箭订阅链接百科：Shadowrocket 能读取什么、品牌资料怎么说"
description: "小火箭订阅链接是服务商提供给 Shadowrocket 定期拉取节点配置的专属网址。本页按 App Store 资料说明能确认的格式信息，汇总资料库 34 家品牌“支持导入、需联系客服获取”的说法与本站尚无验证记录的现状，并说明如何私密保管链接。"
keyword: 小火箭订阅链接
secondary: [Shadowrocket订阅, 小火箭订阅格式, Shadowrocket订阅导入]
section: 客户端百科
breadcrumb: 小火箭订阅
parent: /clients/shadowrocket/
published: 2026-12-12
updated: 2026-12-14
dataBlock: compat-summary
related: [/clients/shadowrocket/, /subscription/, /compatibility/, /subscription/formats/, /subscription/security/]
sources:
  - label: "Shadowrocket App Store 商品页（美国区，描述与版本历史）"
    url: https://apps.apple.com/us/app/shadowrocket/id932747118
  - label: "iTunes Lookup 接口：Shadowrocket（id932747118，美国区）"
    url: https://itunes.apple.com/lookup?id=932747118&country=us
  - label: "NetWiki 站长资料库 src/data/providers.json（34 家品牌，2026-12-09 品牌资料整理）"
faq:
  - q: "机场写着“支持小火箭”，是否说明本站验证过？"
    a: "没有。这是品牌公开资料的表述，本站状态记为 provider-stated；资料库中已实际验证的兼容记录目前为 0。能否连接还要看订阅格式、节点协议和套餐状态，并以品牌最新公告为准。"
  - q: "发现小火箭订阅链接可能泄露了，应该怎么做？"
    a: "先停止在任何公开场合传播，再联系品牌客服申请重置或更换链接；旧链接失效后，在 Shadowrocket 中删除旧订阅并改用新地址。之后留意账户流量是否异常，必要时一并修改服务商账户密码。"
indexable: false
---

小火箭订阅链接是服务商发给用户的一条专属网址：Shadowrocket 访问它，取回一组服务器（节点）配置，之后再按需更新。App Store 资料没有公布 Shadowrocket 支持的完整订阅格式清单；本站资料库收录的 34 家品牌都声称支持导入小火箭，但链接都要联系客服获取，本站目前也没有任何一项已实际验证的记录。应用本身的介绍见 [Shadowrocket小火箭百科](/clients/shadowrocket/)，订阅链接的通用概念见[第三方订阅知识](/subscription/)。

## 订阅链接在 Shadowrocket 中的作用

与逐条手动添加服务器相比，小火箭订阅链接把节点列表的维护交给服务商：服务商增减或更换节点后，用户在客户端更新订阅即可同步。Shadowrocket 的版本历史里能看到多项围绕订阅的改动，例如：

- 可以为解析订阅链接的域名指定 HTTPS DNS；
- 修复通过 DoH（DNS over HTTPS）更新订阅时的问题；
- 为订阅服务器增加显示 / 隐藏功能；
- 修复订阅服务器到期日期的显示问题。

这些条目说明两点：订阅在应用里是单独管理的一类服务器来源；订阅更新本身也要经过 DNS 解析，DNS 设置不当会直接表现为“更新失败”。

## 官方资料能确认的格式信息

下表只列出 [App Store 商品页](https://apps.apple.com/us/app/shadowrocket/id932747118)中能找到的线索（意译），并说明它能证明到什么程度：

| 出处 | 内容要点 | 能说明什么 |
| --- | --- | --- |
| 商品描述 | 可从 URL 或 iCloud Drive 导入规则文件 | 规则文件可远程导入；描述没有提到“订阅格式” |
| 商品描述 | 支持 kcptun、cloak、gost、v2ray 插件 | 列出的是插件，不是订阅格式 |
| 版本历史 | 支持导入 Clash 订阅中的 SSH 与 packetaddr 配置 | 能解析 Clash 格式的订阅（至少部分字段） |
| 版本历史 | 支持解析 Clash 代理配置的 port-range 字段；修复 YAML 与配置导入问题 | Clash 风格的 YAML 配置是可读取的输入之一 |
| 版本历史 | 修复 ShadowsocksR 链接解析；修复二维码扫描界面 | 可通过分享链接或二维码导入单个节点 |

可以确认的结论是：Shadowrocket 能读取 Clash 风格的 YAML 配置和多种节点分享链接。但开发者没有公布完整、权威的格式清单，哪些字段、哪些写法一定能解析，官方资料未说明。本站也不会根据协议名称（如 VLESS、Shadowsocks）推断某个订阅一定能导入。各类格式的区别见[订阅格式](/subscription/formats/)。

## 品牌资料怎么说

本站资料库（站长整理，品牌资料截至 2026-12-09）收录 34 家机场品牌，与 Shadowrocket 有关的事实如下：

- 34 家的品牌资料都写明“支持导入 Clash、小火箭（Shadowrocket）等兼容客户端”，状态记为 provider-stated（品牌称兼容）；
- 34 家的订阅链接都不在用户中心直接显示，需要联系客服获取，状态同时标记 request-required（需要人工申请）；
- 其中[灵动云](/providers/lingdongyun/)写明所有套餐都可联系客服获取，其余品牌写“购买套餐后联系客服”或“需联系客服获取”，未注明套餐限制；
- 本站 verified-tested（已实际验证）的记录为 0。

政策会变化。资料库 2026-11-06 收录的一份通知写明“暂时停止提供第三方客户端订阅链接，推荐官网客户端”，到 2026-12-09 的品牌资料又改为“联系客服获取”。各品牌普遍提供账号登录式的官方客户端，部分品牌的 iOS 端通过名为 Nextin 的应用登录，均以品牌说明为准。逐家状态见[客户端兼容性表](/compatibility/)，申请流程的共性见[订阅链接申请条件](/subscription/application/)。

## “支持导入”与“能够连接”之间的距离

品牌写“支持小火箭”，只表示品牌声称其订阅可以被导入。实际能否连接，还取决于几个环节：

1. 订阅服务端返回的内容，是否是 Shadowrocket 能解析的格式；
2. 节点使用的协议与参数，应用当前版本是否支持；
3. 套餐是否有效、流量是否用尽、链接是否已被重置；
4. 当时的网络环境与 DNS 解析是否正常。

任何一环出问题，用户看到的可能都只是“更新失败”或“全部超时”。所以本站把这类说法统一标注为“品牌称兼容”，不写成“已验证”，也不据此给出任何可用性结论。

## 小火箭订阅链接要像密码一样保管

小火箭订阅链接通常带有能识别你账户的参数，拿到链接的人可能直接消耗你的套餐流量。下面是一个虚构示例，只用来说明结构：

```text
https://example.com/api/v1/client/subscribe?token=EXAMPLE-ONLY-000000
```

- 不要把链接截图发到群聊、论坛或评论区；向客服求助时也只在官方工单或客服渠道内提供；
- 不要把自己的链接交给来路不明的“订阅转换”网站处理；
- 怀疑泄露时，联系品牌客服重置链接，并在客户端中换成新地址。

更多防护方法见[订阅链接安全](/subscription/security/)。

## 资料来源与局限

格式线索来自 Shadowrocket 的 App Store 美国区商品页描述与版本历史，属于开发者自述；品牌说法来自本站站长资料库（src/data/providers.json），均为品牌公开资料，本站未做任何导入或连接验证。Shadowrocket 支持的完整订阅格式清单，官方资料未说明。品牌订阅政策可能随时调整，以各品牌最新公告为准；版本信息以 Shadowrocket 核心词条的数据面板为准。
