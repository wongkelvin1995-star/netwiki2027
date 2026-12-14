---
url: /clients/shadowrocket/download/
title: "Shadowrocket下载：正规渠道、价格与版本核查"
h1: "Shadowrocket 下载渠道百科：App Store 商品页、地区差异与假站识别"
description: "Shadowrocket下载只有 App Store 商品页一个正规渠道。本页说明如何确认商品页是否为正品、价格与上架情况为何因地区而异、怎样核查价格和版本，为什么本站不提供 IPA 文件或共用账号，以及假冒下载站和账号骗局的常见特征。"
keyword: Shadowrocket下载
secondary: [小火箭下载, Shadowrocket价格, Shadowrocket App Store]
section: 客户端百科
breadcrumb: Shadowrocket 下载
parent: /clients/shadowrocket/
published: 2026-12-12
updated: 2026-12-12
dataBlock: shadowrocket-download
related: [/clients/shadowrocket/, /clients/shadowrocket/releases/, /security/fake-clients/, /clients/shadowrocket/troubleshooting/]
sources:
  - label: "Shadowrocket App Store 商品页（美国区）"
    url: https://apps.apple.com/us/app/shadowrocket/id932747118
  - label: "iTunes Lookup 接口：Shadowrocket（id932747118，美国区）"
    url: https://itunes.apple.com/lookup?id=932747118&country=us
  - label: "Shadow Launch Technology Limited 开发者网站（由 App Store 商品页链接）"
    url: https://shadowlaunch.com/
  - label: "Apple 支持：Redownload apps from Apple"
    url: https://support.apple.com/en-us/102417
  - label: "Apple 支持：What types of content can I share with my family?"
    url: https://support.apple.com/en-us/111114
  - label: "Apple 支持：How to share apps and purchases with Family Sharing"
    url: https://support.apple.com/en-us/108774
faq:
  - q: "网上流传的“小火箭免费安装包”能用吗？"
    a: "本站不建议使用。App Store 以外的安装文件无法确认是否被改动，而这类应用会接管设备的全部网络流量；这些渠道还常要求安装描述文件或登录陌生账户，风险层层叠加。需要时请在 App Store 商品页购买。"
  - q: "换了新 iPhone，还要再买一次 Shadowrocket 吗？"
    a: "用当初购买时的 Apple 账户登录新设备，在 App Store 的“App 与购买记录”中即可找到已购应用并重新下载，Apple 支持页面有步骤说明。如果登录的是另一个账户，购买记录里不会出现这款应用。"
indexable: false
---

Shadowrocket下载的正规渠道只有一个：Apple App Store 上由 Shadow Launch Technology Limited 发售的[商品页](https://apps.apple.com/us/app/shadowrocket/id932747118)。开发者网站 shadowlaunch.com 的下载按钮同样指向这个商品页，网站上没有任何其他下载方式。NetWiki 不提供 IPA 安装文件、不提供共用账号，也不链接任何第三方下载站。应用本身的介绍见 [Shadowrocket小火箭百科](/clients/shadowrocket/)。

## 唯一的正规渠道：App Store 商品页

判断一个商品页是不是真正的 Shadowrocket，可以核对四处信息：

1. 名称为 Shadowrocket，副标题为“Rule based proxy utility”；
2. 开发者，以及“信息”栏里的销售方，都是 Shadow Launch Technology Limited；
3. 网页地址末尾的商品编号为 id932747118；
4. 页面底部“开发者网站”链接指向 shadowlaunch.com。

App Store 中有不少名称、图标相近的网络工具，它们是其他开发者的独立应用，不是 Shadowrocket 的“国内版”“免费版”或“升级版”。四项中任何一项对不上，都应停下来重新核对，而不是先装再说。

## 价格与上架情况为什么因地区而异

App Store 按国家或地区分别运营商店，同一款应用在不同商店的标价、货币和上架状态都可能不同。Apple 在说明家庭共享可共享内容的页面中也写明，部分应用、内容和订阅并非在所有国家或地区提供。

本页顶部面板显示的是 2026-12-12 读取的美国区商店数据，只能作为参考，不代表你所在商店的价格；进行 Shadowrocket下载 前，请以自己设备上商品页显示的价格为准。在中国大陆区商店中，可能搜索不到 Shadowrocket 这类应用。本站不提供更换账户地区、购买或租用其他地区账户的方法；是否使用这类工具，请先确认所在地法律法规与 Apple 的服务条款。

## Shadowrocket价格与版本如何核查

价格和版本都是会变化的字段，建议同时对照两个来源：

| 核查项 | 本站数据面板（iTunes Lookup） | App Store 商品页 |
| --- | --- | --- |
| 当前版本 | version 字段 | “What's New / 版本历史”区域 |
| 更新时间 | currentVersionReleaseDate 字段 | 版本历史中每条记录的日期 |
| 价格 | 美国区商店的 formattedPrice 字段 | 你所在商店显示的价格按钮 |
| 系统要求 | minimumOsVersion 字段 | “信息 → 兼容性”一栏 |
| 支持设备 | supportedDevices 字段 | 兼容性一栏列出的设备类型 |

两者不一致时，以你设备上 App Store 实际显示的为准：面板只在核对时刻读取一次，读取失败时会保留上一次成功的记录。历次更新说明怎么读，见 [Shadowrocket版本记录](/clients/shadowrocket/releases/)。

## 为什么本站不提供 IPA 文件或共用账号

- **来源无法验证**：App Store 以外流传的安装文件可能被重新签名或加入额外代码。Shadowrocket 运行时会接管设备的网络流量，一旦安装文件被动过手脚，影响范围远大于普通应用。
- **账户控制权不在你手里**：所谓“共用账号”需要你在设备上登录别人掌握的 Apple 账户，密码、安全设置和购买记录都由对方控制。
- **尊重开发者权益**：Shadowrocket 是付费应用，绕过购买获取安装文件的做法，本站不提供、不链接，也不讨论。

## 识别假冒“小火箭下载”站点与账号骗局

在搜索引擎里搜“Shadowrocket下载”时，排在前面的结果未必是 App Store。出现以下任意一项特征，都应视为高风险：

- 网址不是 apps.apple.com，却自称“官方下载”“小火箭中文官网”；
- 要求先安装描述文件、企业证书或手动“信任开发者”才能使用；
- 索要你的 Apple 账户密码或验证码，或要求登录对方提供的账户再下载；
- 以“免费”“永久可用”“附送节点”为卖点，或把应用与某个服务商的套餐捆绑出售。

更多识别方法见[假冒客户端](/security/fake-clients/)。如果已经在可疑页面输入过 Apple 账户密码，应尽快通过 Apple 的正规设置入口修改密码。

## 换设备、家人使用与购买记录

Apple 的“[Redownload apps from Apple](https://support.apple.com/en-us/102417)”说明指出：用同一 Apple 账户登录后，可以在 App Store 的“App 与购买记录”里找到以前购买过的应用并重新下载；同时也提醒，并非每款应用都为所有设备类型提供版本。

家庭共享方面，Shadowrocket 商品页“支持”一栏写明支持家庭共享，最多六名家庭成员可以使用。Apple 的[家庭共享内容说明](https://support.apple.com/en-us/111114)补充了两点：应用能否在家庭中共享由开发者决定，可在商品页“支持”一栏查看；家庭组织者开启“购买项目共享”后，默认由组织者为成员的购买付款。这些都是 Apple 的正式机制，与借用他人账户无关。

安装完成后，导入订阅前可先阅读[小火箭订阅兼容性](/clients/shadowrocket/subscription/)；遇到无法连接等问题，可按 [Shadowrocket故障排查](/clients/shadowrocket/troubleshooting/) 的思路分层定位。

## 资料来源与局限

本页的渠道信息来自 Shadowrocket 的 App Store 美国区商品页、iTunes Lookup 接口和商品页链接的开发者网站；重新下载与家庭共享的说明来自 Apple 支持页面（Redownload apps from Apple、What types of content can I share with my family?、How to share apps and purchases with Family Sharing）。各地区商店的具体价格与上架状态本站无法逐一核对，面板只代表核对时的美国区数据。Shadowrocket 是否提供公开测试渠道，官方资料未说明。
