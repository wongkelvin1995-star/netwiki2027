---
url: /clients/v2rayn/subscription/
title: v2rayN订阅链接：可识别格式与兼容性判断
h1: v2rayN 订阅兼容性：能识别哪些订阅内容，品牌兼容状态从何而来
description: v2rayN订阅链接是一个返回节点信息的 http 或 https 地址。本页依据官方 Wiki 与源码，说明它能识别的分享链接、Base64 列表、SIP008、WireGuard 与 Xray、sing-box、Clash 配置，并说明资料库中 v2rayN 兼容状态的来源。
keyword: v2rayN订阅链接
secondary: [v2rayN订阅格式, v2rayN订阅导入, v2rayN导入Clash订阅]
section: 客户端百科
breadcrumb: 订阅兼容性
parent: /clients/v2rayn/
published: 2026-12-12
updated: 2026-12-14
dataBlock: compat-summary
related: [/clients/v2rayn/, /subscription/formats/, /compatibility/, /subscription/, /subscription/security/, /clients/v2rayn/troubleshooting/]
sources:
  - label: v2rayN Wiki：订阅功能说明（订阅协议、内部分享链接）
    url: https://github.com/2dust/v2rayN/wiki/Description-of-subscription
  - label: v2rayN Wiki：重要界面功能介绍（导入解析顺序、订阅分组、User Agent、更新订阅逻辑、自定义配置）
    url: https://github.com/2dust/v2rayN/wiki/Description-of-some-ui
  - label: v2rayN 源码：ConfigDbHandler.cs（订阅内容解析顺序）
    url: https://github.com/2dust/v2rayN/blob/master/v2rayN/ServiceLib/Handler/Data/ConfigDbHandler.cs
  - label: v2rayN 源码：ClashFmt.cs（Clash 完整配置的识别条件）
    url: https://github.com/2dust/v2rayN/blob/master/v2rayN/ServiceLib/Handler/Fmt/ClashFmt.cs
  - label: v2rayN 源码：SubscriptionHandler.cs（订阅地址校验与订阅转换）
    url: https://github.com/2dust/v2rayN/blob/master/v2rayN/ServiceLib/Handler/SubscriptionHandler.cs
  - label: v2rayN 源码：Global.cs（订阅转换服务默认候选地址）
    url: https://github.com/2dust/v2rayN/blob/master/v2rayN/ServiceLib/Global.cs
  - label: v2rayN 当前正式版发布说明（订阅更新自定义 HTTP 标头）
    url: https://github.com/2dust/v2rayN/releases/tag/7.25.6
  - label: 本站品牌资料库 providers.json（站长资料库 2026-12-09，compat 字段）
  - label: 站长联系品牌客服的确认（2026-12-14 告知本站，登记于 source-data/compat/contact-confirmations.json；本站没有联系记录原件）
faq:
  - q: 资料库里的机场能用 v2rayN 吗？
    a: 34 家品牌的公开资料都没有提到 v2rayN。2026-12-14，站长告知本站已联系这些品牌的客服，确认订阅可以导入 v2rayN，本站据此记为“品牌称兼容”。这是品牌的说法，本站没有实际导入验证；订阅链接需购买后联系客服申请，本站不公开订阅链接。
  - q: 品牌资料没有写支持 v2rayN，是不是就不能导入？
    a: 不能这样推断。本站把这种情况记为“品牌未提及”，意思是品牌资料没有写，而不是有证据证明不支持。能否使用取决于订阅地址对 v2rayN 返回什么内容，以及品牌是否允许第三方客户端，应以品牌最新说明为准。
  - q: v2rayN 能导入 Clash 格式的订阅吗？
    a: 官方文档说明能识别 Clash 完整配置，但它会被当作一条“自定义配置”交给 mihomo 内核整体运行，而不是拆成节点列表；只含节点片段、缺少规则等字段的 YAML 不会被识别为完整配置。
indexable: false
---

v2rayN订阅链接是一个 http 或 https 地址，客户端下载它返回的内容并解析成配置列表。官方 Wiki 与源码显示，v2rayN 能识别协议标准分享链接（明文或 Base64 编码）、内部分享链接、SIP008、WireGuard 配置，以及 v2ray / Xray、sing-box、Clash 等完整配置。本站品牌资料库的 34 家品牌在资料中都没有提到 v2rayN；2026-12-14 站长告知已联系这些品牌的客服，确认订阅可以导入 v2rayN，因此兼容状态记为“品牌称兼容”（provider-stated，依据为站长联系确认），本站没有实际验证。

## v2rayN 怎样获取订阅内容

官方《订阅功能说明》对v2rayN订阅链接的要求很简单：一个可以正常访问的网址。源码进一步限定，地址必须以 http:// 或 https:// 开头，否则不会被当作有效订阅。

获取过程中有几个影响结果的设置，均出自《重要界面功能介绍》：

- **User Agent**：默认发送 `v2rayN/版本号`。Wiki 提醒，很多订阅后台会根据这个值决定返回什么内容，因此同一个地址在不同客户端里可能拿到不同格式。
- **自定义请求头**：正式版发布说明写明，订阅更新可以添加自定义 HTTP 标头。
- **可选地址与更多地址**：多个订阅地址可以合并到一个分组，但地址里的订阅类型要一致，填写“更多地址”后订阅转换失效。
- **代理与直连**：更新订阅时会按设置依次通过代理和直连尝试获取。

```text
订阅地址（虚构示例）：
https://example.com/sub/demo
返回内容经 Base64 解码后的样子（虚构示例，每行一条）：
vmess://base64(节点配置 JSON)
vless://用户ID@example.com:443?encryption=none&security=tls#示例节点
```

## 可识别的订阅内容格式

《重要界面功能介绍》写明了导入时的解析顺序，订阅更新沿用同一流程。整理如下：

| 返回内容 | v2rayN 的处理方式 |
| --- | --- |
| 协议标准分享链接，明文或整体 Base64 编码 | 拆分为一条条配置 |
| `v2rayn://` 内部分享链接 | 作为配置导入，可携带策略组等扩展字段 |
| SIP008（Shadowsocks 的 JSON 订阅） | 按 Shadowsocks 配置导入 |
| WireGuard 配置文本 | 按 WireGuard 配置导入 |
| sing-box 或 v2ray 完整配置 | 作为“自定义配置”整体运行 |
| sing-box 或 v2ray 纯出站配置 | 作为“自定义出站”导入 |
| Clash 或 Hysteria 完整配置 | 作为“自定义配置”整体运行 |

分享链接这一类支持的协议，《[订阅功能说明](https://github.com/2dust/v2rayN/wiki/Description-of-subscription)》列出 VMess、Shadowsocks、SOCKS、VLESS、Trojan、Hysteria2、TUIC、WireGuard 和 AnyTLS。各种格式的通用概念见 [订阅格式](/subscription/formats/)。

## Clash 订阅在 v2rayN 里的实际状态

“能导入 Clash 订阅”容易被误解。源码显示，内容里同时出现 `rules`、`proxies` 和带 `-port` 的端口字段时，v2rayN 才把它识别为 Clash 完整配置；识别后，整份 YAML 被保存为一条内核类型为 mihomo 的自定义配置，并不会拆成可逐条选择的节点。

Wiki 对自定义配置的解释是：v2rayN 无法从这类配置中解析出本地监听端口，mihomo 配置本身已有分流规则，因此可以不填 Socks 端口，此时 v2rayN 更像一个服务管理和启动器。换句话说，节点选择与分流由 [Mihomo内核](/clients/mihomo/) 按 YAML 内容完成，系统代理端口也可能需要手动核对。

只含节点片段、缺少规则或端口字段的 YAML，不满足上述识别条件，导入会失败。

## 资料库里 v2rayN 的兼容状态从何而来

本站品牌资料库收录 34 家品牌，资料都写明“支持导入 Clash、小火箭（Shadowrocket）等兼容客户端”，订阅链接需要联系客服获取。品牌资料没有任何一家提到 v2rayN 或 v2rayNG；只有梯子云的原文写到 Clash Verge 与 sing-box。

“等兼容客户端”这类措辞没有点名 v2rayN，本站不会据此推断。v2rayN 一列的状态来自另一条依据：2026-12-14，站长告知本站已联系 34 家品牌的客服，确认订阅可以导入 v2rayN、v2rayNG 与 Clash Verge Rev。本站把这条确认记为“品牌称兼容”，并在每个单元格注明依据是站长联系确认；本站没有联系记录原件，也没有任何一项“已实际验证”的兼容性记录。

| 状态词 | 含义 | v2rayN 的情况 |
| --- | --- | --- |
| verified-tested | 已实际验证 | 无 |
| provider-stated | 品牌称兼容 | 34 家（依据：站长联系品牌客服确认，2026-12-14） |
| unsupported | 有证据证明暂不支持 | 无 |
| unknown | 品牌未提及 | 无 |

订阅链接仍需购买后联系客服申请，本站不公开、不收集任何订阅链接。订阅政策也在变化：资料库 2026-11-06 收录的一份通知写明暂停提供第三方客户端订阅链接，2026-12-09 的品牌资料改为“联系客服获取”。申请条件见 [订阅链接申请条件](/subscription/application/)，各品牌状态见 [客户端兼容性表](/compatibility/)。

## 协议名称不能证明兼容

品牌宣传中出现 VLESS、Trojan 等协议名称，不代表 v2rayN 一定能用，原因至少有三层：

1. **内容格式**：订阅后台可能只输出 Clash YAML，或按 User-Agent 返回不同内容；同一协议换一种封装，导入方式就不同。
2. **内核版本**：协议参数要由具体内核识别。例如较新的 Xray 内核移除了 `allowInsecure` 参数，带这一参数的节点会导致内核无法启动。
3. **品牌政策**：部分品牌只对官方客户端开放，或需要人工申请订阅，政策随时可能调整。

因此本站不根据协议名称推断兼容性，只记录品牌原文、注明来源的品牌确认与可复核的证据。订阅导入后的报错排查见 [v2rayN故障排查](/clients/v2rayn/troubleshooting/)。

## 订阅链接的保管与转换风险

v2rayN订阅链接等同于账号凭据，泄露后他人可能直接使用你的套餐。示例中请一律使用 example.com 这类虚构地址。

v2rayN 的订阅分组有“订阅转换目标类型”选项。源码显示，设置后订阅地址会被编码进转换服务的请求地址发送出去；默认候选中既有本机地址，也有公共的第三方转换服务。使用第三方转换服务，等于把订阅地址交给对方，需要自行权衡。更多保管建议见 [订阅链接安全](/subscription/security/) 与 [第三方订阅知识](/subscription/)；软件概况见 [v2rayN百科](/clients/v2rayn/)。使用任何订阅都应遵守所在地法律法规与服务条款。

## 资料来源与局限

格式与流程信息来自 v2rayN 官方 Wiki 的《订阅功能说明》《重要界面功能介绍》，以及仓库源码中的订阅解析、Clash 配置识别和订阅转换逻辑；自定义标头来自正式版发布说明；品牌数据来自本站资料库 providers.json（2026-12-09），v2rayN 兼容状态的依据是站长联系品牌客服后的确认（2026-12-14）。

局限：源码细节可能随版本调整，本页描述以核对时的主分支为准。品牌兼容性均为“品牌称兼容”，是品牌的说法，本站没有对任何品牌订阅做过导入测试。版本信息以 v2rayN 核心页与版本记录页的数据面板为准。
