---
url: /clients/clash/
title: Clash是什么？内核、配置生态与客户端谱系
h1: Clash 百科：从原版内核到 Mihomo 与图形客户端
description: Clash是什么？今天的“Clash”同时指已无法访问的原版内核、以 YAML 规则配置为核心的生态，以及 Mihomo 内核与 Clash Verge Rev、Clash Party、FlClash 等图形客户端。本页梳理各项目的类型、维护方与状态。
keyword: Clash
secondary: [Clash是什么, Clash客户端]
section: 客户端百科
breadcrumb: Clash
parent: /clients/
published: 2026-12-12
updated: 2026-12-12
dataBlock: clash-family
related: [/clients/mihomo/, /clients/clash-verge-rev/, /clients/flclash/, /clients/clash/subscription/, /compatibility/, /clients/v2rayn/]
sources:
  - label: Dreamacro/clash 仓库地址（2026-12-12 GitHub API 返回 404）
    url: https://github.com/Dreamacro/clash
  - label: Fndroid/clash_for_windows_pkg 仓库地址（2026-12-12 GitHub API 返回 404）
    url: https://github.com/Fndroid/clash_for_windows_pkg
  - label: zzzgydi/clash-verge 仓库（GitHub 显示已归档）
    url: https://github.com/zzzgydi/clash-verge
  - label: MetaCubeX/mihomo README（Meta 分支）
    url: https://github.com/MetaCubeX/mihomo/tree/Meta
  - label: Mihomo 文档：三方工具/客户端
    url: https://wiki.metacubex.one/startup/client/client/
  - label: Mihomo 文档：代理集合（proxy-providers）
    url: https://wiki.metacubex.one/config/proxy-providers/
  - label: clash-verge-rev/clash-verge-rev README（GitHub）
    url: https://github.com/clash-verge-rev/clash-verge-rev
  - label: Clash Verge Rev 文档：名词解释
    url: https://clash-verge-rev.github.io/guide/term.html
  - label: mihomo-party-org/clash-party README（GitHub）
    url: https://github.com/mihomo-party-org/clash-party
  - label: concord-net/FlClash README（GitHub）
    url: https://github.com/concord-net/FlClash
faq:
  - q: Clash 类软件需要付费购买吗？
    a: 本页列出的仍在更新的内核与图形客户端，都在 GitHub 公开源代码并通过 Releases 免费发布，README 或官网标注的许可证均为 GPL-3.0。需要付费的通常是节点服务（机场套餐），那是服务商的收费，与软件本身无关。
  - q: 原版 Clash 内核现在还能下载吗？
    a: 原版仓库 Dreamacro/clash 在 2026-12-12 查询时 GitHub API 返回 404，官方发布页已无法访问。网上自称提供原版或“最新版”的安装包无法核实来源，本站不提供任何替代下载地址。
  - q: 机场给的订阅链接能直接导入 Clash 客户端吗？
    a: 资料库 34 家品牌都写明支持导入 Clash 等兼容客户端，但订阅链接需联系客服获取。这些属于品牌说明，本站尚无已验证记录；能否导入还取决于服务端返回的配置格式。
  - q: 手机上有 Clash 客户端吗？
    a: 按发布附件判断，FlClash 提供 Android 安装包；Clash Verge Rev 与 Clash Party 只有桌面版本。本页收录的项目都没有发布 iOS 版本，Mihomo 文档列出的 iOS 第三方应用本站尚未逐一核对。
---

“Clash”今天不是单一软件的名字，而是一个家族的统称：最早指 Dreamacro 开发的原版内核，后来扩展为一套以 YAML 规则配置为核心的生态，现在日常说的“Clash 客户端”多半是内置 Mihomo（原 Clash Meta）内核的图形界面，例如 Clash Verge Rev、Clash Party、FlClash。原版内核仓库与 Clash for Windows 仓库在 2026-12-12 查询时都已无法访问。

## “Clash”一词的三层含义

**第一层：原版内核。** Clash Verge Rev 的 README 致谢列表把 Dreamacro/clash 描述为用 Go 编写的规则型隧道（rule-based tunnel）。按 Clash Verge Rev 文档“名词解释”页的说法，另有一个名为 Clash Premium 的闭源内核。2026-12-12 本站读取时，Dreamacro/clash 仓库的 GitHub API 返回 404。

**第二层：配置生态。** 围绕这个内核形成了一套配置写法：`proxies` 写节点，`proxy-groups` 把节点编成策略组，`rules` 决定流量走向，整份文件用 YAML 书写。机场的 Clash 订阅、各种图形客户端、网页面板都围绕这套写法工作。原版文档已随仓库一起无法访问，本站描述配置字段时以 Mihomo 官方文档为准。

图形客户端里常见的“规则 / 全局 / 直连”三种模式也来自这套配置。Clash Verge Rev 文档的解释是：规则模式按配置中的规则（集）做条件匹配，决定流量从哪个节点或本地网络出去；全局模式让所有流量走手工选定的节点；直连模式则让所有流量从本地网络出去。

**第三层：内核与客户端。** 现在仍在持续发布的 Clash 系内核是 MetaCubeX 组织维护的 Mihomo；图形客户端则由不同团队开发，再把 Mihomo 打包进安装包。所以“我在用 Clash”可能指上面任意一层，排查问题或核对版本时要先说清是哪一层。

## 内核与图形客户端：分工不同

内核负责真正的网络工作：读取配置、连接节点、按规则分流、处理 DNS。Mihomo README 还写明它提供 HTTP RESTful API，网页面板通过这套接口读取节点列表、切换节点、发起延迟测试；Clash Verge Rev 文档也提到，外部控制端口被占用时代理界面会一片空白，可见图形界面同样依赖这套接口。

图形客户端（GUI）负责“外壳”：管理订阅与配置文件、开关系统代理或 TUN（虚拟网卡）模式、显示节点和日志。Mihomo 文档在“三方工具/客户端”页写明，这些客户端由第三方开发，MetaCubeX 并不直接控制，它们未必包含内核的最新修复，非内核问题应反馈给各客户端项目。

这个分工直接影响版本核对：客户端有自己的版本号，内置的内核又有另一个版本号，两者要分别看。

Mihomo 的 README 与官方文档首页还有一条命名要求：任何与 MetaCubeX 无关的下游项目，名称中不得包含 mihomo 一词。遇到名称带 mihomo 的第三方软件，可以先确认它是否真的出自 MetaCubeX，再决定是否下载。

## Clash 家族项目状态一览

下表的“维护方”取 GitHub 上显示的仓库所有者，“状态”依据 2026-12-12 读取的 GitHub 数据；实时版本以本页上方的数据面板为准。

| 项目 | 类型 | GitHub 显示的维护方 | 2026-12-12 状态 | NetWiki 页面 |
| --- | --- | --- | --- | --- |
| Clash（Dreamacro/clash） | 内核 | Dreamacro（个人账号） | 仓库无法访问（API 返回 404） | 本页 |
| Mihomo（原 Clash Meta） | 内核 | MetaCubeX（组织） | 未归档，持续发布 | [Mihomo内核](/clients/mihomo/) |
| Clash for Windows | 图形客户端 | Fndroid（个人账号） | 仓库无法访问（API 返回 404） | 本页 |
| Clash Verge（原版） | 图形客户端 | zzzgydi（个人账号） | 已归档（只读） | 见 Clash Verge Rev 页 |
| Clash Verge Rev | 图形客户端 | clash-verge-rev（组织） | 未归档，持续发布 | [Clash Verge Rev](/clients/clash-verge-rev/) |
| Clash Party（原 Mihomo Party） | 图形客户端 | mihomo-party-org（组织） | 未归档，持续发布 | [Clash Party](/clients/clash-party/) |
| FlClash | 图形客户端 | concord-net（组织，原 chen08209/FlClash） | 未归档，持续发布 | [FlClash](/clients/flclash/) |

表中只列出本站建有档案的项目。Mihomo 文档的“三方工具/客户端”页列出的第三方项目要多得多，按 Windows、macOS、Linux、Android、iOS 以及 OpenWrt 等路由器固件分类，并注明维护状态（如“维护中”“停止维护”），部分项目在备注中标为不开源；本站尚未逐一核对这些项目，也不据此作推荐。

需要注意，Mihomo 仓库默认分支展示的 README 与代理内核无关，仓库简介（description）字段同样不能当作项目介绍，内核的说明文件在 Meta 与 Alpha 分支。

## 历史项目：旧名字为什么还常见

Clash for Windows（常简称 CFW）名字里带 Windows，但按 Clash Verge Rev 文档“名词解释”页的记载，它是一款基于 Clash Premium 内核的全平台图形客户端，于 2023 年 11 月宣布停止更新并删除发布仓库；同页还提到 Clash for Android 也随之删除代码库并从 Google Play 下架。本站 2026-12-12 查询时，CFW 发布仓库同样返回 404。

原版 Clash Verge 的仓库仍可打开，但 GitHub 显示已归档，README 只剩一行 “Removed”。Clash Verge Rev 的 README 标题写明自己是 Clash Verge 的延续（Continuation of Clash Verge）。

旧教程、论坛帖子和部分品牌资料仍在使用这些名字。例如资料库中梯子云的资料写的是“Clash Verge”，没有区分原版与 Rev。看到“Clash”“CFW 最新版”这类说法时，先确认对方指的是哪个项目、它的发布仓库是否还存在；仓库已消失的项目，任何“新版本”都无法核实来源。

## Clash 类客户端如何使用订阅

Clash 类客户端不会自己“发现”节点，节点和规则都来自服务商给出的订阅地址。多数情况下，客户端下载到的是一份可以直接运行的完整配置；也有服务商只提供节点清单，由 Mihomo 的代理集合（proxy-providers）按设定的间隔远程拉取。客户端定期刷新订阅，服务端内容一变，本地的节点和规则也随之变化。

服务端返回什么，还取决于“谁在请求”。Clash Verge Rev 文档提到，服务商会根据请求头中的 User-Agent（UA）判断客户端类型并下发不同的配置文件，所以同一地址在不同软件里可能得到不同内容。

至于机场订阅能否用在这些客户端上，本站目前只有品牌自己的说法（provider-stated）：资料库 34 家品牌都写明支持导入 Clash、小火箭（Shadowrocket）等客户端，但链接要找客服申请；已实际验证（verified-tested）的记录为零。订阅格式、获取方式与状态分级见 [Clash订阅兼容性](/clients/clash/subscription/) 和 [客户端兼容性表](/compatibility/)。

## 选择 Clash 客户端前先核对的几件事

1. **平台**：按最新正式版的发布附件，Clash Verge Rev 与 Clash Party 提供 Windows、macOS、Linux 安装包；FlClash 额外提供 Android 安装包；Mihomo 本身是不带图形界面的内核程序，发布附件覆盖的系统和 CPU 架构更多。
2. **维护状态**：优先看仓库是否归档、最近是否仍有发布，而不是看名字是否带“Clash”。
3. **发布渠道**：只从项目 README 链接的 Releases 页或官方文档站获取，渠道清单见 [Clash下载渠道](/clients/clash/download/)。
4. **内核版本**：客户端与内置 Mihomo 的版本分开记录，读法见 [Clash版本记录](/clients/clash/releases/)。
5. **出问题时**：先判断是订阅、节点、本机代理方式还是 DNS 的问题，思路见 [Clash故障排查](/clients/clash/troubleshooting/)；节点、策略组和延迟测试的含义见 [Clash节点知识](/clients/clash/nodes/)。

本站不对任何客户端做“好坏”排名，也不代替官方发布安装包。

## 资料来源与局限

- 仓库状态（404、已归档、仓库转移）来自 2026-12-12 的 GitHub API 读取结果与本站实际打开的仓库页面；项目定位与功能描述来自各项目 README、Mihomo 官方文档与 Clash Verge Rev 文档。
- CFW 停更与 Clash Premium 的说法引用自 Clash Verge Rev 文档“名词解释”页；原版仓库已不可访问，本站无法再核对原始公告。
- 品牌兼容性只代表品牌公开资料的说法，本站尚未验证。
- 正文不写具体版本号与发布日期，当前正式版、预发布版与平台信息以本页数据面板为准。
