---
url: /subscription/formats/
title: 订阅格式有哪些？分享链接、YAML 与 JSON 对照
h1: 订阅格式百科：分享链接列表、Clash YAML、sing-box JSON 与 conf 配置
description: 订阅格式决定客户端能否读懂订阅地址返回的内容。本页按官方文档整理常见四类：Base64 编码或明文的分享链接列表、Clash/Mihomo 的 YAML 配置、sing-box 的 JSON 配置，以及 Surge、Quantumult X、Loon 的 conf 类配置，并在表格中注明每条结论的来源。
keyword: 订阅格式
secondary: [分享链接, Base64订阅, 订阅格式区别]
section: 订阅知识
breadcrumb: 订阅格式
parent: /subscription/
published: 2026-12-12
updated: 2026-12-12
dataBlock: none
related: [/subscription/, /clients/mihomo/, /clients/sing-box/, /compatibility/, /subscription/errors/]
sources:
  - label: 2dust/v2rayN Wiki：v2rayN 订阅功能说明（GitHub）
    url: https://github.com/2dust/v2rayN/wiki/Description-of-subscription
  - label: Mihomo 文档：语法（使用 yaml 作为配置文件格式）
    url: https://wiki.metacubex.one/handbook/syntax/
  - label: Mihomo 文档：代理集合（proxy-providers）
    url: https://wiki.metacubex.one/config/proxy-providers/
  - label: Mihomo 文档：快速配置示例
    url: https://wiki.metacubex.one/example/conf/
  - label: sing-box 文档：Configuration（JSON 配置结构）
    url: https://sing-box.sagernet.org/configuration/
  - label: sing-box 文档：图形客户端通用说明（远程配置）
    url: https://sing-box.sagernet.org/clients/general/
  - label: hiddify/hiddify-app 项目 README（GitHub）
    url: https://github.com/hiddify/hiddify-app
  - label: clash-verge-rev/clash-verge-rev 项目 README（GitHub）
    url: https://github.com/clash-verge-rev/clash-verge-rev
  - label: concord-net/FlClash 项目 README（GitHub）
    url: https://github.com/concord-net/FlClash
  - label: Stash App Store 商品页（美国区）
    url: https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349
  - label: Surge 手册：Managed Profile
    url: https://manual.nssurge.com/profile/managed-profile.html
  - label: Surge 知识库：Using Proxies from a Third-Party Provider
    url: https://kb.nssurge.com/surge-knowledge-base/guidelines/proxy-provider
  - label: crossutility/Quantumult-X 官方示例配置 sample.conf（GitHub）
    url: https://github.com/crossutility/Quantumult-X/blob/master/sample.conf
  - label: Loon 文档：订阅节点配置
    url: https://nsloon.app/en/docs/Node/subscription/
  - label: Shadowrocket App Store 商品页（美国区）
    url: https://apps.apple.com/us/app/shadowrocket/id932747118
faq:
  - q: 订阅地址返回一长串看不懂的字母和数字，是链接坏了吗？
    a: 不一定。分享链接列表常整段做 Base64 编码后再返回，Loon 文档和 Hiddify 的 README 都提到这种形式，能读取它的客户端会自行解码。判断是否损坏要看客户端给出的解析提示，不要把内容贴到在线解码网站。
indexable: false
---

订阅格式，指订阅地址返回内容的组织方式。客户端只能读取自己支持的几种格式，所以同一品牌有时会针对不同客户端提供不同的链接。常见格式可以归为四类：分享链接列表、Clash/Mihomo 的 YAML 配置、sing-box 的 JSON 配置，以及 Surge、Quantumult X、Loon 各自的 conf 类配置。本页只写官方文档能核对到的读取关系；订阅的拉取与刷新机制见[第三方订阅知识](/subscription/)。

## 四类常见格式

### 分享链接列表（URI 列表）

每行一个节点，用 `ss://`、`vmess://`、`vless://`、`trojan://` 等前缀标明协议。这类内容只描述节点，不含分流规则。整段文本常以 Base64 编码后返回：Loon 文档写明支持“完全 Base64 编码的内容”，Hiddify 的 README 也把 V2Ray 订阅写作“Base64 或明文链接”。下面是明文形式的虚构示例，每行一个节点，地址与凭据均为虚构：

```text
trojan://example-password@node1.example.com:443#Example-01
vless://00000000-0000-0000-0000-000000000000@node2.example.com:443?security=tls#Example-02
```

### Clash / Mihomo 的 YAML 配置

[Mihomo内核](/clients/mihomo/)的文档写明使用 YAML 作为配置文件格式。完整配置除节点（proxies）外，还包括策略组（proxy-groups）、规则（rules）、DNS 等段落；也可以用代理集合（proxy-providers）从一个地址单独拉取节点。YAML 的缩进规则见[YAML配置](/network/yaml/)。

```yaml
proxy-providers:
  example-sub:
    type: http
    url: "https://example.com/sub/clash-example"
    interval: 86400
```

### sing-box 的 JSON 配置

[sing-box](/clients/sing-box/) 文档写明“使用 JSON 作为配置文件格式”，顶层包括 dns、inbounds、outbounds、route 等字段。其官方图形客户端的“远程配置”，被定义为以 URL 为更新源的 sing-box 配置。

### Surge、Quantumult X、Loon 的 conf 类配置

这三款工具都使用分段式的文本配置，但段落名称和写法各不相同，不能互相照搬：Surge 用首行 `#!MANAGED-CONFIG` 标记托管配置；Quantumult X 在 [server_remote] 段引用远程节点资源；Loon 在 [Remote Proxy] 段定义订阅。

## 客户端读取关系表

| 客户端 / 内核 | 官方资料能核对到的订阅输入 | 资料未说明的部分 | 来源 |
| --- | --- | --- | --- |
| v2rayN | 协议标准格式（分享链接）或 v2rayN 内部格式；列出 VMess、shadowsocks、SOCKS、VLESS、trojan、Hy2、TUIC、WireGuard、Anytls 等协议 | 订阅说明页未提及 Clash 或 sing-box 完整配置 | v2rayN Wiki 订阅功能说明 |
| Mihomo | YAML 配置；代理集合的 http 类型从 URL 拉取节点 | 代理集合页未说明能否直接读取分享链接列表 | Mihomo 文档 |
| Clash Verge Rev、FlClash | 均内置 Mihomo（Clash.Meta）内核；FlClash 写明可从订阅链接或文件导入配置 | 其他格式的处理方式 README 未展开 | 两个项目的 README |
| Stash | 商品页写明完整适配 Clash Premium 配置 | 其他格式商品页未说明 | App Store 商品页 |
| sing-box 官方图形客户端 | 远程 sing-box 配置（JSON） | 文档未提及 Clash 或 Base64 | sing-box 文档 |
| [Hiddify](/clients/hiddify/) | sing-box、V2Ray（Base64 或明文链接）、Clash 与 Clash Meta 订阅，并可自动更新 | — | Hiddify README |
| Surge | 托管配置；policy-path 可指向逐行的代理声明，或指向完整配置并导入其 [Proxy] 段 | 未提及 Clash 或 Base64 | Surge 手册、Surge 知识库 |
| Quantumult X | [server_remote] 远程资源；可配置资源解析器 resource_parser_url | 示例配置未列出可解析的格式清单 | 官方 sample.conf |
| Loon | Loon 节点、常见节点 URI、整段 Base64 内容、带分段的订阅文件；需要转换时配置 resource-parser | — | Loon 文档 |
| Shadowrocket | App Store 商品页未列出订阅格式 | 本站未找到其他官方文档 | App Store 商品页 |

表中“资料未说明”不等于“不支持”，只表示本站没有在官方资料里核对到。品牌资料对具体客户端的说法，见[Clash订阅兼容性](/clients/clash/subscription/)、[v2rayN订阅兼容性](/clients/v2rayn/subscription/)和[小火箭订阅兼容性](/clients/shadowrocket/subscription/)。

## 格式与协议是两回事

格式回答“内容怎么组织”，协议回答“节点用什么方式连接”。一个客户端要用上某条订阅，两者都得满足：既能读懂格式，也支持其中每个节点的协议。资料库里的品牌通常会写明协议，例如 Shadowsocks、VLESS，但协议名称说明不了订阅格式。本站因此不根据协议名称推断某个客户端可用，详见[客户端兼容性表](/compatibility/)。

## 格式不匹配时怎么办

- 先向服务商确认链接对应的客户端类型，申请与客户端匹配的链接；
- 使用客户端官方文档说明的功能，例如 Loon 文档中的 resource-parser、Quantumult X 示例配置中的 resource_parser_url；解析器本身是脚本，同样要确认来源；
- 不把真实链接交给来源不明的在线转换网站。

拉取或解析失败的其他原因，见[订阅更新失败原因](/subscription/errors/)。

## 资料来源与局限

- 每一行读取关系都来自表中“来源”列对应的官方页面（列表见本页 sources），均为 2026-12-12 打开；没有核对到的写作“资料未说明”。
- Shadowrocket 的 App Store 商品页只提到可从 URL 或 iCloud Drive 导入规则文件，没有说明订阅格式，本页不对其订阅格式作结论。
- 各客户端的格式支持会随版本变化，以官方文档最新说明为准；版本信息见各客户端页面的数据面板。
