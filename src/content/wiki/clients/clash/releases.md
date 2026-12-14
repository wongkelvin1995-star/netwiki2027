---
url: /clients/clash/releases/
title: Clash最新版本怎么看：正式版、预发布与内核
h1: Clash 版本记录说明：正式版、Alpha 通道与滚动构建
description: Clash最新版本不是一个统一的数字。本页解释版本面板中正式版与预发布版的区别、Mihomo 的 Prerelease-Alpha 与 Clash Verge Rev 的 AutoBuild 等滚动构建、各项目的发布节奏，以及升级前应核对的配置兼容性与内核版本。
keyword: Clash最新版本
secondary: [Clash版本更新, Clash预发布版]
section: 客户端百科
breadcrumb: Clash版本记录
parent: /clients/clash/
published: 2026-12-12
updated: 2026-12-12
dataBlock: clash-releases
related: [/clients/clash/, /clients/mihomo/, /releases/, /releases/archive/, /clients/clash/download/]
sources:
  - label: GitHub Docs：Managing releases in a repository（Pre-release 与 Latest 标记）
    url: https://docs.github.com/en/repositories/releasing-projects-on-github/managing-releases-in-a-repository
  - label: MetaCubeX/mihomo Releases（GitHub）
    url: https://github.com/MetaCubeX/mihomo/releases
  - label: MetaCubeX/mihomo Prerelease-Alpha 发布条目
    url: https://github.com/MetaCubeX/mihomo/releases/tag/Prerelease-Alpha
  - label: Mihomo 文档：安装（Release 稳定版 / Alpha 测试版）
    url: https://wiki.metacubex.one/startup/
  - label: Mihomo 文档：常见问题（alpha 与 meta 分支的区别）
    url: https://wiki.metacubex.one/startup/faq/
  - label: Mihomo 文档首页（文档基于最新 Alpha 分支的说明）
    url: https://wiki.metacubex.one/
  - label: Mihomo 文档源文件：relay 已弃用说明（MetaCubeX/Meta-Docs）
    url: https://github.com/MetaCubeX/Meta-Docs/blob/main/docs/config/proxy-groups/relay.md
  - label: clash-verge-rev/clash-verge-rev Releases（正式版发布说明）
    url: https://github.com/clash-verge-rev/clash-verge-rev/releases
  - label: clash-verge-rev/clash-verge-rev README（发行版选择表）
    url: https://github.com/clash-verge-rev/clash-verge-rev
  - label: Clash Verge Rev AutoBuild 发布条目
    url: https://github.com/clash-verge-rev/clash-verge-rev/releases/tag/autobuild
  - label: FlClash 官网（更新日志）
    url: https://concord-net.github.io/FlClash
  - label: concord-net/FlClash README（备份与恢复）
    url: https://github.com/concord-net/FlClash
  - label: mihomo-party-org/clash-party README（WebDAV 备份）
    url: https://github.com/mihomo-party-org/clash-party
  - label: mihomo-party-org/clash-party Releases（GitHub）
    url: https://github.com/mihomo-party-org/clash-party/releases
faq:
  - q: 版本面板里的预发布版比正式版新，可以直接当作最新版使用吗？
    a: 不建议这样理解。GitHub 对 Pre-release 的定义是尚未准备好用于生产环境、可能不稳定的版本；它适合愿意反馈问题的用户测试。日常使用以面板中的正式版为准，确有需要再按项目说明切换测试通道。
indexable: false
---

“Clash最新版本”没有统一答案：原版 Clash 内核的仓库已无法访问，不会再有新版本；仍在更新的 Mihomo 内核和各个图形客户端各自编号、各自发布。本页上方的版本面板分别列出每个项目在 GitHub 上的最新正式版与最新预发布版，读面板时先看正式版，再看预发布版，并且把客户端版本和它内置的内核版本分开看。

## 版本面板怎么读

面板数据由本站脚本在 2026-12-12 从 GitHub Releases API 读取，每个项目的记录通常包含以下几项：

| 数据项 | 含义 |
| --- | --- |
| 正式版 | 最新一条未标记 Pre-release 的发布 |
| 预发布版 | 最新一条标记为 Pre-release 的发布；没有则留空 |
| 发布时间 | GitHub 记录的该条发布的发布时间 |
| 平台 | 依据正式版附件的文件名判断，不代表官方承诺 |
| 检查时间 / 来源状态 | 本站读取的时间；读取失败时保留上一次成功的记录并标注 |

GitHub 文档说明，维护者勾选 Pre-release 是为了告诉用户“该版本尚未准备好用于生产环境，可能不稳定”；页面上的 Latest 标记若未手动指定，会按语义化版本号自动分配。所以面板中的“预发布版”经常比“正式版”更新，但两者不是同一档次；问“Clash最新版本是多少”时，默认应回答正式版。

原版 Clash 与 Clash for Windows 的仓库返回 404，数据中没有它们的版本号，只有“仓库无法访问”的状态说明；原版 Clash Verge 已归档，它停留的版本只有历史参考价值。

## 各项目的预发布通道

**Mihomo**：发布页里有一条标签为 `Prerelease-Alpha` 的条目，被标记为 Pre-release，说明文字写明它同步 Alpha 分支的代码更新、只保留最新一版。官方文档的安装页把下载分为 Release（稳定版）与 Alpha（测试版）；常见问题页解释，alpha 分支是最新提交分支，meta 分支每隔一段时间合并 alpha 的代码，并特别说明 meta 分支不一定比 alpha 分支更稳定。

需要注意，这类“只保留最新一版”的滚动条目会反复替换附件，GitHub 记录的发布时间却可能长期停留在较早的日期，面板显示的日期不能用来判断 Alpha 是否陈旧。

**Clash Verge Rev**：README 的发行版选择表列出三种：Stable（正式版，适合日常使用）、Alpha（已标注废弃，用于测试发布流程）、AutoBuild（滚动更新版，适合测试反馈，可能存在缺陷）。AutoBuild 同样是一个反复更新的单独条目；近期记录里还能看到带 `-rc` 后缀、标记为 Pre-release 的候选版本。

**FlClash**：近期记录中，正式版之间穿插着带 `-pre`、`-rs` 后缀的预发布版，`-rs` 的含义官方未说明。官网更新日志提到，应用设置里可以选择接收正式版或预发布版更新。

**Clash Party**：本站读取的最近 8 条记录全部是正式版，没有预发布条目。

## 发布节奏：从近期记录看

以下描述来自 CLIENT-SOURCES 中各项目最近 8 条发布记录，只是对已发生事实的概括，不代表未来节奏：

- **Mihomo** 的正式版近几个月基本每月都有，最新正式版恰好在本站读取当天发布。
- **Clash Verge Rev** 的正式版常常成簇出现，有时连续几天发布修复版，之后可能一个多月没有新的正式版。
- **Clash Party** 大致每月一个正式版，偶尔几天内连发两版。
- **FlClash** 节奏最密，正式版间隔多为一到两周，其间还有多个预发布版。

节奏快不等于更好，节奏慢也不等于停止维护；判断项目是否仍在维护，要结合仓库是否归档、最近提交和 Issue 处理情况。

## 升级前要核对的几件事

1. **配置兼容性**：Mihomo 文档首页说明，文档基于最新的 Alpha 分支编写，内核版本较低时部分功能可能不支持。反过来，一些旧写法已被标注弃用，例如策略组类型 `relay` 已改用 `dialer-proxy`。订阅或自写配置用到的新字段，旧内核可能无法识别。
2. **客户端内置的内核版本**：图形客户端把 Mihomo 打包在安装包里，并在发布说明中记录内核升级（FlClash 与 Clash Verge Rev 的更新日志都有“内核升级至某版本”这类条目）。Clash Verge Rev 还支持切换到 Alpha 内核。客户端版本号相同，实际运行的内核也可能不同。
3. **破坏性变更**：FlClash 的更新日志设有 Breaking changes 段落，曾移除部分覆写功能，要求用户重建为自定义配置。升级前先读这一段。
4. **系统支持变化**：Clash Verge Rev 已不再支持 Windows 7，Clash Party 则为旧系统单独提供构建，升级前确认自己的系统仍在支持范围内。
5. **先备份**：三款图形客户端的 README 都提到 WebDAV 等备份方式，升级前导出一份配置，出问题时可以回退。

安装包的获取与校验见 [Clash下载渠道](/clients/clash/download/)；升级后出现异常，可按 [Clash故障排查](/clients/clash/troubleshooting/) 的分层思路定位。

## NetWiki 怎样记录版本变化

本站第一次登记某个项目时，只写一条“基线”（baseline）记录，注明“首次登记的基线记录，不代表在此时发布”，避免把已经存在很久的版本误报为新发布。此后每次重新读取 GitHub 数据，只有正式版或预发布版真的发生变化，才追加一条变更记录。

读取失败（例如网络错误）时，本站保留上一次成功读取的数据并标注状态，不会用空值覆盖。因此面板上的 Clash最新版本信息始终能追溯到某一次真实的 GitHub 读取。跨客户端的变更汇总见 [客户端更新资讯](/releases/)，历史记录见 [客户端版本归档](/releases/archive/)。

各项目本身的档案可查看 [Mihomo内核](/clients/mihomo/)、[Clash Verge Rev](/clients/clash-verge-rev/) 与 [FlClash](/clients/flclash/)；家族整体关系见 [Clash百科](/clients/clash/)。

## 资料来源与局限

- 正式版、预发布版与发布时间来自 2026-12-12 的 GitHub Releases API 读取结果；Pre-release 与 Latest 的含义引用自 GitHub 官方文档。
- Alpha、AutoBuild 等通道说明来自 Mihomo 官方文档、Clash Verge Rev README 与各发布条目的说明文字；`-rs` 后缀等未解释的标记，本站不作推测。
- 发布节奏只概括最近 8 条记录，样本有限，不能当作项目承诺。
- 正文不写具体版本号与日期，当前版本以本页版本面板为准。
