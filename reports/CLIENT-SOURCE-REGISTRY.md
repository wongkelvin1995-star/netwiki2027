# 客户端来源登记（CLIENT-SOURCE-REGISTRY）

> 生成：2026-12-14 10:37 UTC · 由 `npm run reports`（scripts/gen-reports.mjs）根据当前数据与审计结果生成，请勿手工修改数字。

## 状态

- **已完成**：登记 19 个客户端 / 内核项目（GitHub 14，App Store 5）；登记表 src/data/client-registry.json，抓取结果 src/data/CLIENT-SOURCES.json。
- **已核对**：2026-12-12T12:10:48.444Z 通过 GitHub REST API（只读）与 Apple iTunes Lookup API 核对；Mihomo 的许可证已人工核对 Meta 分支 LICENSE（GPL-3.0），默认分支元数据不适用。
- **已测试**：未在任何设备上安装或运行这些软件。
- **未完成**：Hiddify 的 App Store 渠道作为附加渠道登记（altChannels），未单独抓取版本。
- **需要用户授权 / 决定**：—

## 原则

- 只登记原始发布渠道：GitHub 仓库 Releases 或 Apple App Store 商品页。不登记镜像站、网盘、“中文官网”或任何重新打包的安装包。
- 站内不提供安装包直链（audit:clients 检查 .exe/.apk/.ipa/.dmg 等后缀与网盘域名：ERROR 0）。
- SoftwareApplication 结构化数据的 author 指向真实开发者（GitHub 用户 → Person，组织 → Organization），从不标注本站为开发者。
- 仓库 404 或已归档时如实显示，不提供替代下载。

## 登记表

| 名称 | clientId | 类型 | 原始渠道 | 所有者类型 | 许可证 | 状态 | 本站页面 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| v2rayN | v2rayn | gui-client | github.com/2dust/v2rayN | User | GPL-3.0 | ok | /clients/v2rayn/ |
| v2rayNG | v2rayng | gui-client | github.com/2dust/v2rayNG | User | GPL-3.0 | ok | /clients/v2rayng/ |
| Clash Verge Rev | clash-verge-rev | gui-client | github.com/clash-verge-rev/clash-verge-rev | Organization | GPL-3.0 | ok | /clients/clash-verge-rev/ |
| Clash Party | clash-party | gui-client | github.com/mihomo-party-org/clash-party | Organization | GPL-3.0 | ok | /clients/clash-party/ |
| FlClash | flclash | gui-client | github.com/concord-net/FlClash | Organization | GPL-3.0 | ok | /clients/flclash/ |
| Mihomo | mihomo | core | github.com/MetaCubeX/mihomo | Organization | GPL-3.0 | ok | /clients/mihomo/ |
| Clash（原版内核） | clash-original | core | github.com/Dreamacro/clash | — | — | not-found | /clients/clash/ |
| Clash for Windows | clash-for-windows | gui-client | github.com/Fndroid/clash_for_windows_pkg | — | — | not-found | /clients/clash/ |
| Clash Verge（原版） | clash-verge | gui-client | github.com/zzzgydi/clash-verge | User | — | archived | /clients/clash-verge-rev/ |
| Hiddify | hiddify | gui-client | github.com/hiddify/hiddify-app | Organization | — | ok | /clients/hiddify/ |
| sing-box | sing-box | core | github.com/SagerNet/sing-box | Organization | — | ok | /clients/sing-box/ |
| NekoBox for Android | nekobox-android | gui-client | github.com/MatsuriDayo/NekoBoxForAndroid | Organization | — | archived | /clients/nekobox/ |
| Xray-core | xray-core | core | github.com/XTLS/Xray-core | Organization | MPL-2.0 | ok | /network/xray/ |
| V2Ray（v2fly/v2ray-core） | v2ray-core | core | github.com/v2fly/v2ray-core | Organization | MIT | ok | /network/v2ray/ |
| Shadowrocket | shadowrocket | ios-app | App Store id932747118 | 开发者（App Store） | — | ok | /clients/shadowrocket/ |
| Stash | stash | ios-app | App Store id1596063349 | 开发者（App Store） | — | ok | /clients/stash/ |
| Surge | surge | ios-app | App Store id1442620678 | 开发者（App Store） | — | ok | /clients/surge/ |
| Quantumult X | quantumult-x | ios-app | App Store id1443988620 | 开发者（App Store） | — | ok | /clients/quantumult-x/ |
| Loon | loon | ios-app | App Store id1373567447 | 开发者（App Store） | — | ok | /clients/loon/ |

## 状态说明

- **Clash（原版内核）**（not-found）：GitHub API 对该仓库返回 404：仓库已删除、改为私有或地址变更。本站不提供任何替代下载地址。
- **Clash for Windows**（not-found）：GitHub API 对该仓库返回 404：仓库已删除、改为私有或地址变更。本站不提供任何替代下载地址。
- **Clash Verge（原版）**（archived）：GitHub 显示该仓库已归档（只读），不再接受更新。
- **NekoBox for Android**（archived）：GitHub 显示该仓库已归档（只读），不再接受更新。
