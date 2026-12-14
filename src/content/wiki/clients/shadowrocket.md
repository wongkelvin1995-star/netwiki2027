---
url: /clients/shadowrocket/
title: "Shadowrocket是什么？小火箭客户端百科与安全须知"
h1: "Shadowrocket 小火箭百科：iOS 规则代理工具的来源、定位与安全"
description: "Shadowrocket（小火箭）是 Shadow Launch Technology Limited 在 App Store 发售的付费规则代理工具。本页依据商品页资料说明它的功能范围、为何只是客户端而非代理服务、设备与价格的查看方式、订阅的作用、与 Stash 等同类应用的区别，以及账户与证书安全。"
keyword: Shadowrocket
secondary: [小火箭, Shadowrocket是什么, 小火箭客户端]
section: 客户端百科
breadcrumb: Shadowrocket
parent: /clients/
published: 2026-12-12
updated: 2026-12-12
dataBlock: client-card
clientId: shadowrocket
related: [/clients/shadowrocket/download/, /clients/shadowrocket/subscription/, /clients/shadowrocket/troubleshooting/, /clients/stash/, /compatibility/, /security/fake-clients/]
sources:
  - label: "Shadowrocket App Store 商品页（美国区，含描述、What's New、版本历史、隐私标签、兼容性）"
    url: https://apps.apple.com/us/app/shadowrocket/id932747118
  - label: "iTunes Lookup 接口：Shadowrocket（id932747118，美国区）"
    url: https://itunes.apple.com/lookup?id=932747118&country=us
  - label: "Shadow Launch Technology Limited 开发者网站（由 App Store 商品页链接）"
    url: https://shadowlaunch.com/
  - label: "Apple 支持：What types of content can I share with my family?"
    url: https://support.apple.com/en-us/111114
  - label: "Stash - Rule Based Proxy App Store 商品页（对比表）"
    url: https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349
  - label: "Surge 6 App Store 商品页（对比表）"
    url: https://apps.apple.com/us/app/surge-6/id1442620678
  - label: "Quantumult X App Store 商品页（对比表）"
    url: https://apps.apple.com/us/app/quantumult-x/id1443988620
  - label: "Loon App Store 商品页（对比表）"
    url: https://apps.apple.com/us/app/loon/id1373567447
  - label: "NetWiki 站长资料库 src/data/providers.json（2026-12-09 品牌资料整理）"
faq:
  - q: "小火箭和 Shadowrocket 是同一个应用吗？"
    a: "是。“小火箭”只是中文俗称，App Store 上的商品名是 Shadowrocket，销售方为 Shadow Launch Technology Limited。名称相近但销售方不同的应用，都不是它。"
  - q: "购买 Shadowrocket 后能直接连接代理吗？"
    a: "不能。购买得到的只是转发流量的工具，开发者在更新说明里写明应用不含代理服务或服务器资源。要有可连接的节点，必须导入自有服务器、所在机构提供的配置或服务商订阅，并遵守当地法规。"
  - q: "Shadowrocket 能在 Mac 上使用吗？"
    a: "iTunes Lookup 的设备字段与商品页兼容性一栏都包含 Mac，并为 macOS 单独标注了最低系统要求；近期更新说明也有多条 macOS 菜单栏相关改动。具体要求会随版本调整，以数据面板和商品页为准。"
  - q: "开启 Shadowrocket 的 HTTPS 解密有什么风险？"
    a: "解密 HTTPS 的前提是让设备信任一张由应用生成的根证书，之后匹配域名的加密流量都能被解开查看。长期对所有域名开启或证书外泄，隐私风险都会上升；只在调试时按域名启用，结束后关闭并取消信任更稳妥。"
---

Shadowrocket（中文用户常称“小火箭”）是 Shadow Launch Technology Limited 在 Apple App Store 发售的付费网络工具，商品页副标题为“Rule based proxy utility”（基于规则的代理工具）。它本身不提供服务器或线路，只按用户导入的配置与规则转发设备流量，所以属于“客户端”，而不是代理服务。本页依据 App Store 商品页、iTunes Lookup 数据和开发者网站，整理它的定位、功能边界与安全注意事项。

## Shadowrocket 是什么：App Store 上的规则代理工具

商品描述第一句把 Shadowrocket 定义为面向 iPhone / iPad 的规则代理工具客户端。商品页把它归入“工具（Utilities）”类别，年龄分级为 4+，界面语言包括英文、简体中文、繁体中文在内共 14 种。开发者与“信息”栏中的销售方（Seller）都登记为 Shadow Launch Technology Limited。

“小火箭”只是中文用户的常用叫法，并不是 App Store 上登记的商品名。核对应用时，应以英文名 Shadowrocket、销售方名称和商品编号为准；获取渠道与假站识别见 [Shadowrocket下载渠道](/clients/shadowrocket/download/)。

## 闭源应用：内核与配置格式没有公开文档

与 GitHub 上的开源客户端不同，Shadowrocket 是闭源商业应用。商品页链接的开发者网站 shadowlaunch.com 只有一句产品介绍、一个指向 App Store 的下载按钮、反馈邮箱与隐私政策，没有给出源代码仓库、所用内核或配置语法文档。

这带来两个后果：第一，本站能核对的功能只有商品描述和更新说明里写到的内容；第二，“Shadowrocket 用的是什么内核”“支持哪些字段”这类问题，在官方资料里没有答案，本页一律标注为官方未说明，不做推测。

## 商品描述列出的功能

App Store 描述以清单形式列出功能范围，归纳如下（按描述原文分类，不是本站的测试结论）：

| 类别 | 商品描述提到的内容 |
| --- | --- |
| 流量接管 | 捕获设备上任意应用的 HTTP、HTTPS、TCP 流量并转发到代理服务器；可在蜂窝网络下工作 |
| 规则分流 | 按域名完整匹配、域名后缀、域名关键词、CIDR 地址段、GeoIP 设置规则；可从 URL 或 iCloud Drive 导入规则文件 |
| 记录与统计 | 记录并显示 HTTP、HTTPS、DNS 请求；统计 Wi-Fi、蜂窝、直连与代理连接的流量和网速 |
| DNS | 本地 DNS 映射；支持 DNS over HTTPS、DNS over TLS、DNS over QUIC |
| 请求处理 | HTTPS 解密、URL 重写、按域名与 User-Agent 规则屏蔽广告、脚本过滤 |
| 其他 | 完整 IPv6 支持、多级前置代理、kcptun / cloak / gost / v2ray 插件 |

商品页的 What's New（更新说明）会陆续补充新能力，近期条目涉及 Tailscale、DNS 分流、macOS 菜单栏以及 Clash 格式订阅的导入等。更新说明随版本变化，本页不逐条转述，阅读方法见 [Shadowrocket版本记录](/clients/shadowrocket/releases/)。

## 为什么说它是客户端，不是代理服务

Shadowrocket 近几次更新说明的末尾都附有同一段声明：它是独立的网络工具，不包含任何代理服务或服务器资源，用户需自行提供配置。这句话把两件事分得很清楚：应用决定“怎么转发”，而“转发到哪里”取决于用户导入的服务器信息。

因此“买了小火箭就能用”是常见误解。应用里的节点要么来自用户自己的服务器，要么来自所在机构的配置，要么来自第三方服务商的订阅；连接质量、可用性和合规责任都在提供方与使用者一侧，与 App Store 的购买行为无关。使用任何网络工具，都应遵守所在地法律法规与相关服务条款。

## 设备、系统版本与价格：以数据面板为准

本页顶部的数据面板读取 iTunes Lookup 接口（美国区商店），显示当前版本、上架时间、价格和最低系统版本。iTunes Lookup 的支持设备字段列出 iPhone、iPad、iPod touch 和 Mac；商品页的“兼容性”一栏也为各类设备分别写明系统要求。这些数字随更新变化，所以正文不写死。

价格和上架情况因地区商店而异：面板显示的是核对时美国区商店的标价；Apple 的家庭共享说明也提到，部分应用和内容并非在所有国家或地区提供（见 [Apple 支持页面](https://support.apple.com/en-us/111114)）。在中国大陆区商店中，可能无法搜索到这类应用。本站不提供更换商店地区或购买其他地区账户的方法。

商品页“支持”一栏写明 Shadowrocket 支持家庭共享（Family Sharing），开启后最多六名家庭成员可以使用。商品页显示为付费下载，没有列出 App 内购买项目。

## 订阅在 Shadowrocket 里扮演什么角色

这里说的“订阅”不是 App Store 的付费订阅，而是服务商提供的一条网址：应用访问它，取回一组服务器配置，之后再定期更新。更新说明里多次出现与“订阅服务器”有关的条目，例如可以为订阅链接域名的解析指定 HTTPS DNS、修复订阅服务器的到期日期显示、支持导入 Clash 订阅中的 SSH 与 packetaddr 配置等。

本站资料库收录的 34 家机场品牌，品牌资料都写明“支持导入 Clash、小火箭（Shadowrocket）等兼容客户端”，但订阅链接都需要联系客服获取，本站也没有任何一项已实际验证的记录。能确认的格式信息与品牌政策细节见[小火箭订阅兼容性](/clients/shadowrocket/subscription/)。

## 与 Stash、Surge、Quantumult X、Loon 的定位差异

App Store 上还有几款常与 Shadowrocket 并列讨论的规则代理工具。下表只摘录各商品页的自我描述与收费形式（2026-12-12 核对），不代表本站的优劣判断：

| 应用 | 销售方 | 商品页的自我定位 | 收费形式（商品页） |
| --- | --- | --- | --- |
| Shadowrocket | Shadow Launch Technology Limited | 面向 iPhone / iPad 的规则代理工具客户端 | 付费下载 |
| [Stash](/clients/stash/) | Stash Networks Limited | 规则代理客户端，强调适配 Clash 配置 | 付费下载 |
| [Surge](/clients/surge/) | Surge Networks Inc. | 面向开发者的高级网络工具箱，需要专业知识 | 免费下载，含 App 内购买 |
| [Quantumult X](/clients/quantumult-x/) | Cross Utility Ltd | 面向网页开发者与自定义代理用户的网络工具 | 付费下载 |
| [Loon](/clients/loon/) | Loon Lab Limited | 网络调试与优化工具，列出较多协议 | 付费下载 |

从商品页能直接读出的差异是：Stash 以 Clash 配置兼容为卖点；Surge 明确面向开发者，并以内购提供部分功能；Quantumult X 把目标用户分成网页开发者和自定义代理用户两类；Loon 的描述侧重调试与协议覆盖。各应用的配置格式由各自开发者定义，商品页都没有承诺与其他应用互通，迁移配置前应分别查看各自资料。与 Clash 系客户端的深入对比属于本站原创研究文章的范围，本词条不展开。

## 安全须知：Apple 账户、证书与订阅链接

- 只在 App Store 商品页购买和下载。不要登录他人提供的“共用 Apple 账户”：账户的密码与安全设置不在你手里，个人数据和设备都可能因此受影响。
- 不要在任何第三方网页输入自己的 Apple 账户密码或验证码，正规购买只发生在 App Store 内。
- HTTPS 解密从原理上需要设备信任一张由应用生成的根证书。只在确有调试需要时开启，并限定域名。
- 商品页隐私标签显示“未收集数据（Data Not Collected）”，这是开发者的自我申报，Apple 页面注明该信息未经 Apple 验证。
- 订阅链接等同于账户凭证，不要截图外发或公开粘贴，详见[订阅链接安全](/subscription/security/)。
- 自称提供“免费小火箭”“破解安装包”的网站，属于[假冒客户端](/security/fake-clients/)风险范畴。

## 资料来源与局限

本页的功能描述来自 App Store 美国区商品页的描述、更新说明与版本历史，iTunes Lookup 接口返回的数据，以及商品页链接的开发者网站；家庭共享与地区供应的说明来自 Apple 支持页面。商品描述是开发者的自我介绍，本站没有对任何功能做过验证，也没有可引用的使用测试。版本、价格和最低系统版本以本页数据面板为准，面板数据于 2026-12-12 读取。机场品牌“支持小火箭”的说法属于品牌资料，未经本站验证。Shadowrocket 使用的内核与完整配置语法，官方资料未说明。
