---
url: /security/free-nodes/
title: 免费节点风险：来源不明的出口能看到什么
h1: 免费节点风险解析：出口可见性、夹带配置与捆绑软件
description: 免费节点风险的根源在于不知道谁在运营出口：出口服务器能看到你访问的域名和未加密内容，网上流传的整份配置可能夹带规则、DNS 与解密设置，所谓免费客户端套装还可能捆绑恶意程序。本页从原理解释这些风险，不提供任何节点来源。
keyword: 免费节点风险
secondary: [免费节点安全吗, 来源不明的节点, 代理出口可见性]
section: 网络安全
breadcrumb: 免费节点风险
parent: /security/
published: 2026-12-12
updated: 2026-12-12
dataBlock: none
related: [/security/, /security/fake-clients/, /network/proxy/, /network/https/, /security/subscription-risk/]
sources:
  - label: RFC 8744：Issues and Requirements for SNI Encryption in TLS
    url: https://www.rfc-editor.org/rfc/rfc8744
  - label: Mihomo 文档：快速配置示例
    url: https://wiki.metacubex.one/example/conf/
  - label: Shadowrocket App Store 商品页（美国区）
    url: https://apps.apple.com/us/app/shadowrocket/id932747118
  - label: Surge App Store 商品页（美国区）
    url: https://apps.apple.com/us/app/surge-6/id1442620678
  - label: Stash App Store 商品页（美国区）
    url: https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349
  - label: clash-verge-rev/clash-verge-rev 项目 README（GitHub）
    url: https://github.com/clash-verge-rev/clash-verge-rev
faq:
  - q: 访问的都是 HTTPS 网站，用免费节点还会泄露什么？
    a: 网页内容本身是加密的，但出口仍能看到目标域名（TLS 的 SNI 以明文携带）、IP、访问时间和流量大小，足以拼出一份访问清单。如果还导入了陌生配置并信任了其中的根证书，指定网站的 HTTPS 内容也可能被解密。
indexable: false
---

免费节点风险的根源，是使用者不知道出口服务器由谁运营、按什么规则处理数据。代理会把你的流量交给出口服务器，再由它去访问目标网站；出口能看到哪些信息，取决于连接是否加密。来源不明的“免费节点”还常以整份配置或软件包的形式流传，风险不止节点本身。本页只解释原理，不提供、不链接任何节点来源。

## 出口在链路中的位置

使用代理时（原理见[代理是什么](/network/proxy/)），链路大致是“设备 → 代理客户端 → 节点（出口）→ 目标网站”。对目标网站来说，访问者是出口；对出口来说，它知道请求来自你的连接，也知道你要去哪里。运营者如果记录日志，这些信息就留在一台你完全不了解的服务器上。

付费服务同样有出口，区别在于运营主体、服务条款和联系渠道至少有处可查；来源不明的免费节点连这一层也没有。

## 出口能看到什么

| 连接类型 | 出口可见的信息 | 说明 |
| --- | --- | --- |
| 未加密的 HTTP | 访问的网址与全部内容，包括表单里的账号密码 | 内容以明文传输 |
| [HTTPS](/network/https/) | 目标域名、IP、连接时间与流量大小 | 内容加密；RFC 8744 指出 SNI 扩展在 TLS 的 ClientHello 消息中以明文携带 |
| 经代理发出的 DNS 查询 | 查询的域名 | 取决于配置里 DNS 的走向 |
| 设备信任了配置附带的根证书 | 被设置解密的网站的 HTTPS 内容 | 见下一节 |

也就是说，即使全程使用 HTTPS，出口仍能拼出一份“什么时间访问了哪些网站”的清单。这是免费节点风险中最容易被忽视的部分。

## 整份配置可能夹带什么

免费节点风险的第二个来源是配置本身。网上流传的免费节点，常以整份配置文件或订阅的形式出现，而完整配置能做的事远不止“提供节点”。以 Mihomo 官方快速配置示例为例，一份配置可以同时设定 DNS、TUN、分流规则、局域网访问（allow-lan）和外部控制接口（external-controller）。iOS 上的规则类工具功能更多：Shadowrocket、Surge、Stash 的 App Store 商品页都写明支持 HTTPS 解密（中间人方式，MitM），也都列有 URL 重写或脚本一类功能。

这些功能本来是调试工具，放进陌生人写的配置里，就可能被用来：

- 把特定域名的 DNS 查询或流量导向指定节点；
- 改写请求，或注入脚本；
- 在你安装并信任其根证书之后，解密指定网站的 HTTPS 内容。

所以，不要导入来源不明的整份配置，更不要安装、信任其中附带的证书。看不懂配置里的每一段，就不应使用它。各类配置的结构见[订阅格式](/subscription/formats/)。

## 捆绑软件：“免费套装”的另一种风险

“永久免费”“内置节点”“免安装版”之类的软件包，多数通过网盘或聊天群分发，可能是重新打包过的客户端，夹带额外程序或预置配置。代理客户端通常需要较高的系统权限，例如 Clash Verge Rev 的 README 列有系统代理与 TUN（虚拟网卡）模式；一旦客户端被篡改，影响远大于普通软件。识别方法见[假冒客户端](/security/fake-clients/)。

以“免费订阅”为诱饵收集账号或链接的情形，见[订阅泄露风险](/security/subscription-risk/)。

## 免费背后的成本由谁承担

运营节点需要服务器和带宽，长期免费提供必然另有回报方式。本站不判断任何具体免费服务的动机，但有一点可以确定：没有条款、没有联系渠道、没有可追溯的运营主体时，出了问题无处追责，节点也可能随时消失。

## 降低风险的做法

降低免费节点风险，可以从以下几点做起：

1. 不用来源不明的节点登录账号、付款或处理工作资料。
2. 只从客户端的原始渠道获取软件，不使用带“内置节点”的改装版本。
3. 不导入陌生人提供的整份配置，不信任其中附带的根证书。
4. 选择运营主体、服务条款和退款规则可以查到的服务，并核对其公告渠道。
5. 遵守所在地法律法规与服务条款。

更多威胁类型见[网络安全](/security/)总览。

## 资料来源与局限

- SNI 以明文携带的说法来自 RFC 8744；配置可包含的段落来自 Mihomo 官方快速配置示例；HTTPS 解密、URL 重写与脚本功能来自 Shadowrocket、Surge、Stash 的 App Store 商品页；系统代理与 TUN 模式来自 Clash Verge Rev 的 README，均为 2026-12-12 打开。
- 本页是概念说明，不评价任何具体的免费节点或免费服务，也没有对其做过检测。
- 使用加密 DNS、加密 SNI 等技术时，出口可见的信息会有所不同，本页表格按常见情况归纳。
