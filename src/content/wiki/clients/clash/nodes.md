---
url: /clients/clash/nodes/
title: Clash节点是什么：代理、策略组与延迟测试
h1: Clash 节点知识：proxies、proxy-groups 与测速数字的含义
description: Clash节点在配置里对应 proxies 中的一条代理记录。本页按 Mihomo 文档解释节点字段、select、url-test、fallback、load-balance 等策略组的分工，说明图形客户端里的延迟测试测了什么、没测什么，以及节点名称为何不能代表真实线路类型。
keyword: Clash节点
secondary: [Clash策略组, Clash节点延迟测试]
section: 客户端百科
breadcrumb: Clash节点
parent: /clients/clash/
published: 2026-12-12
updated: 2026-12-12
dataBlock: none
related: [/clients/clash/, /network/latency/, /network/stable-nodes/, /clients/clash/subscription/, /clients/mihomo/]
sources:
  - label: Mihomo 文档：出站代理（proxies 通用字段）
    url: https://wiki.metacubex.one/config/proxies/
  - label: Mihomo 文档：代理组（proxy-groups 通用字段）
    url: https://wiki.metacubex.one/config/proxy-groups/
  - label: Mihomo 文档：手动选择（select）
    url: https://wiki.metacubex.one/config/proxy-groups/select/
  - label: Mihomo 文档：自动选择（url-test）
    url: https://wiki.metacubex.one/config/proxy-groups/url-test/
  - label: Mihomo 文档：自动回退（fallback）
    url: https://wiki.metacubex.one/config/proxy-groups/fallback/
  - label: Mihomo 文档：负载均衡（load-balance）
    url: https://wiki.metacubex.one/config/proxy-groups/load-balance/
  - label: Mihomo 文档源文件：预置代理组 GLOBAL（MetaCubeX/Meta-Docs）
    url: https://github.com/MetaCubeX/Meta-Docs/blob/main/docs/config/proxy-groups/built-in.md
  - label: Mihomo 文档源文件：relay 已弃用说明（MetaCubeX/Meta-Docs）
    url: https://github.com/MetaCubeX/Meta-Docs/blob/main/docs/config/proxy-groups/relay.md
  - label: Mihomo 文档：代理集合（proxy-providers，含 health-check 与 override）
    url: https://wiki.metacubex.one/config/proxy-providers/
  - label: Mihomo 文档：APIs（/proxies 与 /group 延迟测试接口）
    url: https://wiki.metacubex.one/api/
  - label: MetaCubeX/mihomo README（Meta 分支）
    url: https://github.com/MetaCubeX/mihomo/tree/Meta
  - label: Clash Verge Rev 文档：常见问题（其他）
    url: https://clash-verge-rev.github.io/faq/other.html
faq:
  - q: Clash 节点显示延迟很低，为什么打开网页还是很慢？
    a: 延迟测试只记录经节点完成一次测试请求所用的时间，不反映带宽、持续丢包、晚高峰拥塞，也不代表目标网站本身的线路状况。网页慢还可能与规则命中、DNS 解析或目标站点有关，需要分开排查。
indexable: false
---

在 Clash 系配置里，一个节点就是 `proxies` 列表中的一条代理记录：它有名称、协议类型、服务器地址、端口和该协议需要的参数。节点再由 `proxy-groups` 编成策略组，最后由 `rules` 决定哪些流量交给哪个策略组。图形客户端里看到的“Clash节点列表”和延迟数字，只是这份配置与内核测试结果的可视化。下文字段说明以 Mihomo 官方文档为准。

## 节点在配置里长什么样

Mihomo 文档列出的通用字段中，`name`（名称，不可重复）、`type`（代理类型）、`server`（域名或 IP）、`port`（端口）是必填项；`udp`、`ip-version`、`dialer-proxy` 等为可选项。下面是一个明显虚构的示例：

```yaml
proxies:
  - name: "示例-香港-01"
    type: ss
    server: node1.example.com
    port: 443
    cipher: chacha20-ietf-poly1305
    password: "example-password"
    udp: true
```

不同 `type` 需要的参数不同，Mihomo README 列出的协议包括 VMess、VLESS、Shadowsocks、Trojan、Snell、TUIC、Hysteria 等，完整清单见文档的“出站代理”目录。多数用户不会手写节点，而是从订阅获得整份配置，或通过代理集合（proxy-providers）远程拉取节点列表，详见 [Clash订阅兼容性](/clients/clash/subscription/)。配置文件的缩进与语法规则见 [YAML配置](/network/yaml/)。

## 节点与策略组：proxies 和 proxy-groups 的分工

节点只描述“怎么连到某台服务器”，策略组决定“在多个节点之间怎么选”。Mihomo 文档中的主要类型如下：

| `type` | 文档中的名称 | 行为 |
| --- | --- | --- |
| `select` | 手动选择 | 由用户在界面里选；未设置默认值时选组中第一个节点 |
| `url-test` | 自动选择 | 按健康检查结果自动选择，`tolerance` 为节点切换容差（毫秒） |
| `fallback` | 自动回退 | 当前节点超时时，按代理顺序选择第一个可用节点 |
| `load-balance` | 负载均衡 | 策略可选 `round-robin`、`consistent-hashing`、`sticky-sessions` |
| `relay` | 链式代理 | 文档标注已弃用，改用节点字段 `dialer-proxy` |

此外还有预置的 `GLOBAL` 组：文档说明它默认填充所有策略组和节点，网页面板和部分客户端会按它内部的顺序给策略组排序。策略组可以嵌套其他策略组，也可以用 `filter`、`exclude-filter` 按名称关键词或正则表达式筛选节点。

```yaml
proxy-groups:
  - name: "自动选择"
    type: url-test
    proxies: ["示例-香港-01", "示例-日本-01"]
    url: "https://www.gstatic.com/generate_204"
    interval: 300
  - name: "节点选择"
    type: select
    proxies: ["自动选择", "示例-香港-01", "DIRECT"]
```

## 图形客户端里的延迟测试在测什么

延迟测试由内核完成。Mihomo 文档的 API 页面写明：请求 `/proxies/{节点名}/delay` 并附带测试地址 `url` 与超时时间 `timeout`，内核就通过该节点访问测试地址，返回以毫秒计的延迟；对整个策略组测试则用 `/group/{组名}/delay`，同时清除自动策略组的固定选择。Clash Verge Rev 文档描述过对应的界面现象：在 `url-test` 组上手动测速、等全部节点测完后，表示“固定”的图钉标记会消失。策略组和代理集合的健康检查也是同一思路，文档示例使用的测试地址是 `https://www.gstatic.com/generate_204`。

因此，这个数字大致反映：在测试那一刻，从你当前的网络经该节点完成一次测试请求用了多久。它**不**衡量：

- 下载或上传速度（[带宽](/network/bandwidth/)）；
- 一段时间内的丢包、抖动与晚高峰表现；
- 某个具体网站或服务能否访问、走得快不快；
- 换一个测试地址、换一个客户端后的结果——测试地址不同，数字不可直接比较。

“超时”也不一定代表节点失效。Clash Verge Rev 文档的常见问题页列出过两类本机原因：节点使用域名时，解析该域名的 DNS 服务器在当前网络不可达；杀毒软件对 HTTPS 连接做加密扫描，导致测试立即超时。另外，`lazy` 为 true（默认）时，未被选中的策略组不会进行定时测试，界面上的数字可能并不新。延迟这一指标本身的含义见 [网络延迟](/network/latency/)。

## 节点名称不等于真实线路类型

`name` 只是一个由服务商填写的文本字段，内核只要求它不重复，并不核对其中写了什么。看 Clash节点名称时，要把它当作“服务商的说明”，而不是“软件的检测结果”。名称里的“IPLC”“专线”“原生”“倍率”等字样，都是服务商的标注，不是内核验证过的属性。

Mihomo 文档里有一个很直观的例子：代理集合的 `override.proxy-name` 可以用正则表达式改写节点名称，文档示例就是把形如 `IPLC-…倍` 的名称替换成另一种写法。名称能被任意改写，正说明它不能作为线路类型的证据。

配置里能确认的只有协议类型（`type`）、服务器地址和端口；线路是否为专线、中转还是直连，配置文件本身无法体现。相关概念见 [专线](/network/dedicated-lines/)。

## 怎样看待“稳定”的节点

单次低延迟只是一个快照。本站资料库登记的 6 张测速整理图均由品牌方或站长提供、为单次记录，本站未复核，它们只能说明“某一时刻的一次结果”，不能代表长期稳定。判断稳定性需要在不同时段、较长时间里反复观察延迟、丢包和可用率，思路见 [稳定节点](/network/stable-nodes/)。

如果所有节点同时超时，或者节点正常但网页打不开，可以按 [Clash故障排查](/clients/clash/troubleshooting/) 的分层方法定位；内核本身的说明见 [Mihomo内核](/clients/mihomo/)，Clash节点相关的家族背景见 [Clash百科](/clients/clash/)。

## 资料来源与局限

- 节点字段、策略组类型、健康检查与 API 测试接口均引用自 Mihomo 官方文档与 README；超时的本机原因引用自 Clash Verge Rev 文档常见问题页。
- 关于“延迟测试不衡量什么”，是根据接口行为（单次请求、指定测试地址）作出的说明，不是对任何节点的评测。
- 本站没有实际测试记录；测速整理图来自品牌方或站长，未复核。
- 示例配置全部为虚构数据。版本相关信息以 Clash 百科页的数据面板为准。
