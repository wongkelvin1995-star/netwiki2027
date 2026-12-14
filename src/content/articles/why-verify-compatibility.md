---
title: 订阅兼容性核查：品牌写“支持导入”为何还要实际确认
h1: 订阅兼容性核查：从 34 家品牌资料看“品牌说明”与“已验证”的距离
description: 订阅兼容性核查为什么不能省？本站资料库 34 家机场品牌都在资料中说明支持导入 Clash 和 Shadowrocket，但已实际验证的记录为 0，也没有一家提到 v2rayN。本文用这组数据解释品牌说法、内核差异与订阅政策变化带来的不确定性。
category: v2rayN 知识
keyword: 订阅兼容性核查
secondary: [品牌兼容性说明, v2rayN能不能导入机场订阅, 兼容性状态分级]
publishDate: 2026-12-12
updatedDate: 2026-12-14
related: [/compatibility/, /clients/v2rayn/subscription/, /subscription/application/, /subscription/formats/]
plan: 22
sources:
  - label: 2dust/v2rayN 项目 README（GitHub）
    url: https://github.com/2dust/v2rayN
  - label: 2dust/v2rayN Releases（正式版与 Pre-release 并存）
    url: https://github.com/2dust/v2rayN/releases
  - label: MetaCubeX/mihomo 项目 README（GitHub，Meta 分支）
    url: https://github.com/MetaCubeX/mihomo/tree/Meta
  - label: clash-verge-rev/clash-verge-rev 项目 README（GitHub）
    url: https://github.com/clash-verge-rev/clash-verge-rev
  - label: zzzgydi/clash-verge 原版仓库（GitHub 显示已归档）
    url: https://github.com/zzzgydi/clash-verge
indexable: false
---

第三方订阅兼容性核查之所以不能省，原因很直接：品牌写“支持”只是品牌方的说法，不等于某个具体客户端、某个版本、在某个时间点真的能导入并连接。本站资料库收录的 34 家机场品牌，资料全部写明“支持导入 Clash、小火箭（Shadowrocket）等兼容客户端”，但本站已实际验证的兼容记录是 0 条，而且没有一家品牌的资料提到 v2rayN。

## 资料库里的真实数字

本站为每家品牌登记 6 个客户端条目（Clash、Clash Verge Rev、v2rayN、Shadowrocket、v2rayNG、其他），34 家共 204 条。按 2026-12-09 版品牌资料统计如下：

| 客户端条目 | 品牌称兼容 | 品牌未提及 | 已实际验证 |
| --- | --- | --- | --- |
| Clash | 34 | 0 | 0 |
| Shadowrocket | 34 | 0 | 0 |
| Clash Verge Rev | 1 | 33 | 0 |
| v2rayN | 0 | 34 | 0 |
| v2rayNG | 0 | 34 | 0 |
| 其他客户端 | 1 | 33 | 0 |
| 合计 | 70 | 134 | 0 |

唯一在资料中写到 Clash Verge 和 sing-box 的品牌是[梯子云](/providers/tiziyun/)，原文写作“Clash Verge”，没有区分原版与 Rev。204 条记录中，“品牌称兼容”占 70 条，“品牌未提及”占 134 条，没有一条达到“已实际验证”。

> **2026-12-14 更新：**站长告知本站，已联系 34 家品牌的客服，确认订阅可导入 Clash Verge Rev、v2rayN 与 v2rayNG。兼容性表已把这三栏改记为“品牌称兼容”（依据：站长联系确认），同一天站长还转告，其他第三方客户端也可以导入，但品牌没有具体列出是哪些软件。目前 204 条全部为品牌称兼容（其中“其他客户端”一栏未列名），已实际验证仍为 0。上面的表格保留 2026-12-09 品牌资料的版本。这次变化本身也说明了本文的观点：同一组品牌，换一种取证方式，结论就不同，而这两种来源都还不是实际验证。逐家状态见[客户端兼容性表](/compatibility/)，全年资料的复盘见 [2026 机场客户端兼容性年度总结](/articles/2026-client-compatibility-review/)；本文只讨论一个问题：为什么这些说法必须经过核查。

## 为什么“支持 Clash”推不出“能用 v2rayN”

v2rayN 用户最常见的误判，是把“支持 Clash”或“使用某种协议”当成“v2rayN 也能用”。这中间至少隔着三层：

1. **订阅格式**：Clash 类客户端读取的是 YAML 格式的配置（Mihomo 的 README 给出的配置示例就是一个 config.yaml 文件）；v2rayN 能识别哪些订阅内容，要以它的官方说明为准。同一个订阅地址返回什么内容，由服务端决定。
2. **内核**：v2rayN 的 README 写明它支持 Xray、sing-box 等内核，Clash 类客户端则多基于 Mihomo 内核。不同内核对同一协议的参数支持不一定一致。
3. **开通方式**：34 家品牌的第三方订阅链接都不在用户中心直接显示，需要联系客服获取，拿不到链接就谈不上兼容。

因此本站的规则是：品牌资料没有写到 v2rayN、也没有其他注明来源的品牌确认时，就把 v2rayN 记为“品牌未提及”，不根据协议名称补全。格式层面的背景见[订阅格式](/subscription/formats/)，v2rayN 一侧的情况见[v2rayN订阅兼容性](/clients/v2rayn/subscription/)。

## 品牌说法本身也有模糊地带

即使停留在“品牌称兼容”这一级，原文也常常不够具体：

- **“等兼容客户端”没有清单**：34 家都使用了“Clash、小火箭等兼容客户端”的表述，“等”字包括哪些客户端，资料没有说明。
- **“Clash”指哪一个**：原版 Clash 内核（Dreamacro/clash）与 Clash for Windows 的 GitHub 仓库在 2026-12-12 查询时均返回 404；原版 Clash Verge 仓库已归档，[Clash Verge Rev](/clients/clash-verge-rev/) 是另一个持续更新的项目。品牌只写“Clash”，并没有说明对应哪个客户端。
- **套餐范围**：只有[灵动云](/providers/lingdongyun/)写明“所有套餐都可联系客服获取”，其余 33 家没有注明套餐限制。其中 14 家写“购买套餐后联系客服”，19 家写订阅链接“需联系客服获取”（含梯子云附带客户端名单的一条）。

## 政策会变：时间也是订阅兼容性核查的一部分

资料库 2026-11-06 收录的一份品牌通知写明“暂时停止提供第三方客户端订阅链接，推荐官网客户端”；到 2026-12-09 的品牌资料，表述改为联系客服获取。一个月左右，同一件事出现了两种说法，说明兼容性记录必须带日期，旧结论不能默认沿用。

这也是本站给每条记录标注核对日期的原因。34 家品牌的资料都写有“官方客户端，账号登录即可连接”，第三方订阅只是附加选项，随时可能调整，最终以品牌最新公告为准；申请流程的一般情况见[订阅链接申请条件](/subscription/application/)。

## 订阅兼容性核查：一条“已验证”记录至少应包含什么

本站把兼容性状态分为六级：verified-tested（已实际验证）、provider-stated（品牌称兼容）、plan-restricted（指定套餐支持）、request-required（需要人工申请）、unsupported（有证据证明暂不支持）、unknown（品牌未提及）。要把一条记录升级为“已实际验证”，本站认为至少需要留存以下信息：

| 记录项 | 为什么需要 |
| --- | --- |
| 客户端名称与版本，并区分正式版和预发布版 | v2rayN 在 GitHub 上同时发布正式版与 Pre-release，两者不能混为一谈 |
| 所用内核 | 同一客户端切换内核后，结果可能不同 |
| 核对日期与订阅获取方式 | 品牌政策会变化 |
| 导入、更新、连接三个环节的结果 | 能导入不代表能更新，能更新不代表能连接 |
| 证据留存方式（截图或日志，隐去订阅地址） | 便于复核，同时避免订阅泄露 |

在有人按这样的标准完成核对之前，本站对所有品牌一律按“品牌称兼容”或“品牌未提及”标注，不写“已验证可用”。

## 资料来源与局限

- 统计数字由本站资料库（站长资料库 2026-12-09 整理的 34 家品牌公开资料）逐家读取客户端条目的状态字段后计数得出，属于品牌宣称的整理，本站没有实际验证记录。
- 客户端与内核信息来自 2dust/v2rayN、MetaCubeX/mihomo、clash-verge-rev/clash-verge-rev 的 README，仓库 404 与归档状态来自本站 2026-12-12 通过 GitHub API 读取的记录。
- 本文不提供导入步骤，也不对任何品牌的可用性下结论；版本信息以数据面板为准。
- 品牌政策、订阅方式与客户端版本都会变化，请以品牌最新公告为准，并遵守所在地法律法规与服务条款。
