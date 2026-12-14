---
url: /clients/clash/subscription/
title: Clash订阅链接：配置下发、代理集合与获取方式
h1: Clash 订阅兼容性：订阅内容、Provider 机制与品牌政策
description: Clash订阅链接是服务商提供的一个地址，客户端请求后得到整份 YAML 配置或节点列表。本页解释订阅内容格式、proxy-providers 与 rule-providers 的作用，整理资料库中品牌“联系客服获取”的政策变化，并区分品牌说明与已验证记录。
keyword: Clash订阅链接
secondary: [Clash订阅, Clash代理集合]
section: 客户端百科
breadcrumb: Clash订阅链接
parent: /clients/clash/
published: 2026-12-12
updated: 2026-12-14
dataBlock: compat-summary
related: [/subscription/, /compatibility/, /subscription/application/, /subscription/security/, /clients/clash/]
sources:
  - label: Mihomo 文档：代理集合（proxy-providers）
    url: https://wiki.metacubex.one/config/proxy-providers/
  - label: Mihomo 文档：代理集合内容（YAML / URI / Base64）
    url: https://wiki.metacubex.one/config/proxy-providers/content/
  - label: Mihomo 文档：规则集合（rule-providers）
    url: https://wiki.metacubex.one/config/rule-providers/
  - label: Clash Verge Rev 文档：名词解释（UA 与订阅下发）
    url: https://clash-verge-rev.github.io/guide/term.html
  - label: concord-net/FlClash README（订阅链接导入格式）
    url: https://github.com/concord-net/FlClash
  - label: mihomo-party-org/clash-party README（Sub-Store 集成）
    url: https://github.com/mihomo-party-org/clash-party
  - label: mihomo-party-org/clash-party Releases（发布说明中的安全修复条目）
    url: https://github.com/mihomo-party-org/clash-party/releases
  - label: NetWiki 机场品牌资料库（站长资料库 2026-12-09，品牌公开资料整理）
faq:
  - q: Clash订阅链接和 proxy-providers 里填的地址是一回事吗？
    a: 不一定。订阅链接通常返回整份配置，作为配置文件导入；proxy-providers 的 url 只用于获取节点，Mihomo 文档列出的格式是 YAML 节点列表、URI 或 Base64。能否互换，取决于服务商实际返回的内容。
  - q: Clash订阅链接可以分享给家人或朋友一起用吗？
    a: 订阅链接相当于账号凭证，资料库中有 20 家品牌的资料专门提醒订阅链接请勿外传。能否多人共用、设备数如何计算，以各品牌服务条款为准；不确定时先问客服，不要公开张贴或转发链接。
indexable: false
---

Clash订阅链接是服务商提供的一个 HTTPS 地址：客户端请求它，服务端返回可导入的内容，最常见的是一整份 YAML 配置（节点、策略组、规则都在里面），也可以只是一份节点列表，交给 Mihomo 的代理集合（proxy-providers）使用。本站资料库收录的 34 家品牌都写明支持导入 Clash 等兼容客户端，但订阅链接需要联系客服获取，而且这些兼容性都属于品牌说明，本站尚无已验证记录。

## 订阅链接返回的是什么

Clash 系客户端期待拿到的是 Mihomo 能读懂的配置。Clash Verge Rev 文档在“名词解释”里给出过一个判断标准：用客户端的 UA 请求订阅，如果返回的是格式正常的 YAML 配置文件，订阅就是对的。

同一页还解释了一个容易被忽略的机制：服务商会根据请求头中的 User-Agent（UA）判断你使用的代理工具，下发不同的配置文件。也就是说，订阅链接的内容不是固定的，同一个地址给不同客户端的结果可能完全不同。各类订阅内容的格式差异见 [订阅格式](/subscription/formats/)。

如果订阅只提供节点而不提供完整配置，Mihomo 的代理集合可以接收三种内容（文档“代理集合内容”页）：

| 内容格式 | 特点 |
| --- | --- |
| YAML | 以 `proxies:` 开头的节点列表 |
| URI | 每行一个 `ss://`、`vmess://` 之类的分享链接 |
| Base64 | 对 URI 列表整体编码；文档注明这通常就是服务商提供给 v2ray / xray 的订阅内容 |

文档同时提醒，三种格式不能写在同一个文件里。

## proxy-providers 与 rule-providers：订阅之外的远程资源

**代理集合（proxy-providers）**让配置不必把节点写死。文档列出的关键字段有：`type`（`http`、`file` 或 `inline`）、`url`（远程地址）、`interval`（更新间隔，单位秒）、`health-check`（健康检查）、`filter` / `exclude-filter`（按名称筛选节点）、`header`（自定义请求头）、`size-limit`（下载大小上限）等。

**规则集合（rule-providers）**用同样的方式远程加载分流规则，`behavior` 可选 `domain`、`ipcidr`、`classical`，`format` 可选 `yaml`、`text`、`mrs`。下面是一个完全虚构的写法示意：

```yaml
proxy-providers:
  demo-provider:
    type: http
    url: "https://example.com/clash/provider-demo"
    interval: 3600
    health-check:
      enable: true
      url: "https://www.gstatic.com/generate_204"
      interval: 300
```

图形客户端通常把这些细节包在“订阅 / 配置文件”管理界面里：FlClash 的 README 说明可以从订阅链接或文件导入配置，并支持 `clash://install-config?url=` 形式的导入链接；Clash Party 的 README 写明深度集成 Sub-Store 来管理订阅。节点与策略组的含义见 [Clash节点知识](/clients/clash/nodes/)，内核本身见 [Mihomo内核](/clients/mihomo/)。

## 为什么机场的订阅链接要联系客服获取

依据站长资料库 2026-12-09 的品牌资料：

- 34 家品牌的资料都写明“支持导入 Clash、小火箭（Shadowrocket）等兼容客户端”；
- 订阅链接都不在用户中心直接显示，需要联系客服获取；
- 灵动云写明“所有套餐都可联系客服获取”，其余品牌写“购买套餐后联系客服”或“需联系客服获取”，未注明套餐限制；
- 各品牌普遍提供官方客户端（账号登录即可连接），部分品牌的 iOS 端通过名为 Nextin 的应用登录，以品牌说明为准。

这项政策经历过反复。站长资料库在 2026-11-06 收录的通知中，品牌表示“暂时停止提供第三方客户端订阅链接，推荐官网客户端”；而 2026-12-09 整理的品牌资料已经改成“联系客服获取”。对 Clash 用户来说，这意味着今天能申请到的链接，日后仍可能因政策调整而停止提供，申请前请以品牌最新公告为准，申请条件的整理见 [订阅链接申请条件](/subscription/application/)。

关于具体客户端名称：没有任何一家品牌资料提到 v2rayN 或 v2rayNG；只有 [梯子云](/providers/tiziyun/) 的资料原文写到“Clash Verge”（未区分原版与 Rev）和 sing-box。2026-12-14，站长告知本站已联系 34 家品牌的客服，确认订阅可导入 Clash Verge Rev、v2rayN 与 v2rayNG；本站据此把这三项记为“品牌称兼容”，依据写明为站长联系确认，仍未实际验证。

## “品牌说明”和“已验证”不是一回事

本站用以下状态词记录兼容性：verified-tested（已实际验证）、provider-stated（品牌称兼容）、plan-restricted（指定套餐支持）、request-required（需要人工申请）、unsupported（有证据证明暂不支持）、unknown（品牌未提及）。

截至目前，34 家品牌对 Clash 的记录都是 provider-stated，并带有 request-required 标记；verified-tested 的数量为 0。本站也不会根据协议名称（例如资料里写了 Shadowsocks）推断某个客户端一定能用。逐家状态见 [客户端兼容性表](/compatibility/)，更宽泛的订阅概念见 [第三方订阅知识](/subscription/)。

## 订阅链接要像密码一样保管

Clash订阅链接里通常带有识别账号的凭证，任何拿到链接的人都可能消耗你的流量、挤占节点。资料库中有 20 家品牌的资料专门提醒订阅链接请勿外传。

日志和截图同样可能暴露链接。Clash Party 的一份发布说明在“安全”一栏写明“避免原始错误日志泄露订阅令牌”，说明错误日志里确实可能出现订阅地址。向客服或社区求助时，先把日志中的链接和令牌删去；怀疑泄露时联系服务商重置。更多保管方法见 [订阅链接安全](/subscription/security/)，Clash 家族背景见 [Clash百科](/clients/clash/)。

## 资料来源与局限

- 订阅内容格式、proxy-providers 与 rule-providers 字段引用自 Mihomo 官方文档；UA 下发机制引用自 Clash Verge Rev 文档；客户端的导入方式引用自各项目 README 与发布说明。
- 品牌政策、兼容性说法与时间线来自站长资料库（2026-11-06 通知、2026-12-09 品牌资料），属于品牌公开资料，本站没有任何一项已实际验证的兼容性记录。
- 品牌政策会变化，Clash订阅链接的获取方式以品牌最新公告为准；示例地址均为虚构。
