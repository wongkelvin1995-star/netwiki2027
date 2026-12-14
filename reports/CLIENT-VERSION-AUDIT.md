# 客户端版本审计（CLIENT-VERSION-AUDIT）

> 生成：2026-12-14 10:37 UTC · 由 `npm run reports`（scripts/gen-reports.mjs）根据当前数据与审计结果生成，请勿手工修改数字。

## 状态

- **已完成**：版本号只由数据面板（VersionTable / 版本侧栏）从 CLIENT-SOURCES.json 输出；Markdown 正文不手写版本号（audit:releases 检查）。
- **已核对**：版本数据生成于 2026-12-12T12:10:48.444Z；audit:releases ERROR 0，WARN 0。
- **已测试**：—
- **未完成**：每日自动核对需要把仓库推到 GitHub 并启用 .github/workflows/check-clients.yml。
- **需要用户授权 / 决定**：启用 GitHub Actions、配置 Cloudflare 部署密钥需站长操作。

## 规则

- 正式版 = GitHub 最新一个未标记 Pre-release 的发布；预发布版只在比正式版更新时显示。App Store 版本来自 iTunes Lookup API（country=us）。
- 只有版本号真实变化时才写入 release-history.json（只追加，不覆盖），并把受影响页面写入 .cache/changed-urls.json 供 IndexNow 使用。
- 首次登记时写入 baseline 记录，注明“不代表在此时发布”。

## 当前版本（2026-12-12）

| 名称 | 正式版 | 发布日期 | 预发布版 | 预发布日期 | 状态 | 核对日期 |
| --- | --- | --- | --- | --- | --- | --- |
| v2rayN | 7.25.6 | 2026-10-11 | 8.0.4 | 2026-12-11 | ok | 2026-12-12 |
| v2rayNG | 2.3.15 | 2026-11-01 | 2.4.5 | 2026-12-05 | ok | 2026-12-12 |
| Clash Verge Rev | v2.5.10 | 2026-11-03 | — | — | ok | 2026-12-12 |
| Clash Party | v2.0.5 | 2026-11-20 | — | — | ok | 2026-12-12 |
| FlClash | v0.9.5 | 2026-11-26 | v0.9.6-pre.3+1 | 2026-12-11 | ok | 2026-12-12 |
| Mihomo | v1.19.35 | 2026-12-12 | — | — | ok | 2026-12-12 |
| Clash（原版内核） | — | — | — | — | not-found | 2026-12-12 |
| Clash for Windows | — | — | — | — | not-found | 2026-12-12 |
| Clash Verge（原版） | v1.3.8 | 2023-10-30 | — | — | archived | 2026-12-12 |
| Hiddify | v5.9.15 | 2026-11-19 | v6.0.0 | 2026-12-06 | ok | 2026-12-12 |
| sing-box | v1.14.9 | 2026-12-11 | v1.15.0-beta.1 | 2026-12-12 | ok | 2026-12-12 |
| NekoBox for Android | 1.4.2 | 2026-02-09 | — | — | archived | 2026-12-12 |
| Xray-core | v26.11.9 | 2026-11-09 | — | — | ok | 2026-12-12 |
| V2Ray（v2fly/v2ray-core） | v5.53.0 | 2026-08-02 | v5.57.2 | 2026-11-30 | ok | 2026-12-12 |
| Shadowrocket | 2.2.93 | 2026-10-29 | — | — | ok | 2026-12-12 |
| Stash | 5.1.0 | 2026-12-11 | — | — | ok | 2026-12-12 |
| Surge | 6.0.1 | 2026-11-19 | — | — | ok | 2026-12-12 |
| Quantumult X | 1.9.1 | 2026-12-11 | — | — | ok | 2026-12-12 |
| Loon | 3.5.4 | 2026-12-10 | — | — | ok | 2026-12-12 |

## 历史事件（17 条）

| clientId | 类型 | 版本 | 检测时间 | 说明 |
| --- | --- | --- | --- | --- |
| v2rayn | baseline | 7.25.6 | 2026-12-12 | 首次登记的基线记录，不代表在此时发布 |
| v2rayng | baseline | 2.3.15 | 2026-12-12 | 首次登记的基线记录，不代表在此时发布 |
| clash-verge-rev | baseline | v2.5.10 | 2026-12-12 | 首次登记的基线记录，不代表在此时发布 |
| clash-party | baseline | v2.0.5 | 2026-12-12 | 首次登记的基线记录，不代表在此时发布 |
| flclash | baseline | v0.9.5 | 2026-12-12 | 首次登记的基线记录，不代表在此时发布 |
| mihomo | baseline | v1.19.35 | 2026-12-12 | 首次登记的基线记录，不代表在此时发布 |
| hiddify | baseline | v5.9.15 | 2026-12-12 | 首次登记的基线记录，不代表在此时发布 |
| sing-box | baseline | v1.14.9 | 2026-12-12 | 首次登记的基线记录，不代表在此时发布 |
| xray-core | baseline | v26.11.9 | 2026-12-12 | 首次登记的基线记录，不代表在此时发布 |
| v2ray-core | baseline | v5.53.0 | 2026-12-12 | 首次登记的基线记录，不代表在此时发布 |
| shadowrocket | baseline | 2.2.93 | 2026-12-12 | 首次登记的基线记录，不代表在此时发布 |
| stash | baseline | 5.1.0 | 2026-12-12 | 首次登记的基线记录，不代表在此时发布 |
| surge | baseline | 6.0.1 | 2026-12-12 | 首次登记的基线记录，不代表在此时发布 |
| quantumult-x | baseline | 1.9.1 | 2026-12-12 | 首次登记的基线记录，不代表在此时发布 |
| loon | baseline | 3.5.4 | 2026-12-12 | 首次登记的基线记录，不代表在此时发布 |
| clash-verge | baseline | v1.3.8 | 2026-12-12 | 首次登记的基线记录；仓库已归档，这是最后一个正式版 |
| nekobox-android | baseline | 1.4.2 | 2026-12-12 | 首次登记的基线记录；仓库已归档，这是最后一个正式版 |
