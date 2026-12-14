---
url: /clients/shadowrocket/releases/
title: "Shadowrocket最新版本怎么查？版本数据来源说明"
h1: "Shadowrocket 版本记录：iTunes Lookup 数据、更新说明与升级前检查"
description: "Shadowrocket最新版本以本页数据面板为准。本页解释面板的版本号、上架时间与最低系统版本如何从 iTunes Lookup 读取，为什么没有预发布版字段，怎样阅读 What's New，不同地区与设备为何更新时间不一，以及升级前要核对什么。"
keyword: Shadowrocket最新版本
secondary: [Shadowrocket更新, 小火箭版本, Shadowrocket更新说明]
section: 客户端百科
breadcrumb: Shadowrocket 版本
parent: /clients/shadowrocket/
published: 2026-12-12
updated: 2026-12-12
dataBlock: shadowrocket-releases
related: [/clients/shadowrocket/, /clients/shadowrocket/download/, /clients/shadowrocket/troubleshooting/, /releases/]
sources:
  - label: "Shadowrocket App Store 商品页（美国区，What's New 与版本历史）"
    url: https://apps.apple.com/us/app/shadowrocket/id932747118
  - label: "iTunes Lookup 接口：Shadowrocket（id932747118，美国区）"
    url: https://itunes.apple.com/lookup?id=932747118&country=us
  - label: "Shadow Launch Technology Limited 开发者网站（由 App Store 商品页链接）"
    url: https://shadowlaunch.com/
  - label: "Apple Developer：Release a version update in phases（App Store Connect 帮助）"
    url: https://developer.apple.com/help/app-store-connect/update-your-app/release-a-version-update-in-phases
  - label: "NetWiki src/data/CLIENT-SOURCES.json（2026-12-12 读取）"
faq:
  - q: "面板显示已有新版本，为什么我的 App Store 还没提示更新？"
    a: "面板读的是美国区商店，你所在商店的页面可能存在差异；若开发者启用了分阶段发布，自动更新会分批推送，但可以到商品页手动更新。另外，设备系统低于新版本的最低要求时，也无法装上这一版本。"
indexable: false
---

Shadowrocket最新版本请以本页顶部的数据面板为准：它在 2026-12-12 通过 Apple 的 iTunes Lookup 接口读取美国区商店记录，显示当前版本号、该版本的上架时间、价格与最低系统版本。正文不写具体版本号，因为 App Store 应用更新频繁，写进正文的数字很快就会过期。应用本身的介绍见 [Shadowrocket小火箭百科](/clients/shadowrocket/)。

## 面板数据从哪里来

iTunes Lookup 是 Apple 提供的公开查询接口，按商品编号和商店地区返回一条 JSON 记录。本站的读取方式等价于访问下面的地址：

```text
https://itunes.apple.com/lookup?id=932747118&country=us
```

面板用到的字段如下：

| 接口字段 | 面板中的含义 |
| --- | --- |
| version | 当前上架的版本号 |
| currentVersionReleaseDate | 当前版本的上架时间 |
| minimumOsVersion | 安装所需的最低系统版本 |
| formattedPrice | 美国区商店的标价 |
| supportedDevices | 支持的设备类型 |
| releaseNotes | 当前版本的更新说明 |

读取由站内脚本完成。如果某次读取失败，面板会保留上一次成功的记录并标注状态，所以面板时间表示“最后一次成功核对”，不等于“此刻”。全站客户端的更新动态汇总在[客户端更新资讯](/releases/)。

## 为什么面板没有“预发布版”

GitHub 上的开源项目常把测试版标记为 Pre-release，面板需要把它与正式版分开显示，[v2rayN版本记录](/clients/v2rayn/releases/)就是这种情况。Shadowrocket 是 App Store 应用，iTunes Lookup 只返回当前上架的正式版本。

本站数据中没有 Shadowrocket 的公开预发布渠道，商品页和开发者网站也没有提到公开测试计划。因此面板的预发布字段为空，含义是“官方资料未说明”，而不是“确定没有测试版”。

## 如何阅读 What's New 与版本历史

商品页的版本历史按时间倒序排列。近期的说明大多采用“类型(模块): 描述”的写法，例如 feat(macOS)、fix(tunnel)、perf(transport)、chore(i18n)。按这种写法的通行约定：

- **feat**：新增功能；
- **fix**：修复问题；
- **perf**：性能改进；
- **chore**：翻译、维护类改动。

近期说明涉及的模块包括 macOS 菜单栏、Tailscale、DNS、iCloud 同步、规则集刷新和多种代理协议的解析。近几次说明末尾还附有固定声明：Shadowrocket 是独立网络工具，不含代理服务或服务器资源。

想了解 Shadowrocket最新版本具体改了什么，可以优先看与自己相关的 fix 条目，例如订阅更新、DNS 解析或隧道启动方面的修复，再决定是否尽快升级。更新说明是开发者自述，本站没有对其中任何改动做过验证。

## 为什么不同地区、不同设备的更新时间不一致

同一时刻，不同用户看到的 Shadowrocket最新版本可能不一样，常见原因有三个：

- **分阶段发布**：[Apple 的 App Store Connect 文档](https://developer.apple.com/help/app-store-connect/update-your-app/release-a-version-update-in-phases)说明，开发者可以对“自动更新”启用为期 7 天的分阶段发布，按比例逐步推送；同一份文档也写明，处于分阶段发布中的更新，任何人都可以随时在 App Store 中手动下载。Shadowrocket 是否使用这一机制，官方资料未说明。
- **地区商店不同**：面板只读取美国区商店，你所在地区商店的版本与时间，以设备上实际显示为准。
- **系统版本限制**：设备系统低于新版本的最低要求时，无法安装该版本。

## 升级前先核对最低系统版本

面板中的最低系统版本，对应商品页“兼容性”一栏。升级前建议按顺序检查：

1. 在系统设置中查看当前 iOS / iPadOS 或 macOS 版本，确认不低于面板所示要求；
2. 浏览最新几条更新说明，留意是否改动了你正在使用的功能；
3. 自行保存好配置文件和订阅地址，并存放在私密位置，不要只依赖应用内同步；
4. 升级后若出现连接异常，按 [Shadowrocket故障排查](/clients/shadowrocket/troubleshooting/) 的分层思路定位。

本站不提供旧版本安装文件，也不提供任何绕过 App Store 安装的方法；获取渠道见 [Shadowrocket下载渠道](/clients/shadowrocket/download/)。

## 资料来源与局限

版本、上架时间、价格与最低系统版本来自 iTunes Lookup 接口（美国区，2026-12-12 读取），由数据面板显示；更新说明的写法与涉及模块来自 App Store 商品页的 What's New 与版本历史；分阶段发布的规则来自 Apple 的 App Store Connect 帮助文档。开发者是否启用分阶段发布、是否存在公开测试渠道，官方资料未说明。其他地区商店的版本状态本站无法逐一核对。
