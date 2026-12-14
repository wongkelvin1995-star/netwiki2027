---
url: /ai/status/
title: AI服务状态怎么查？官方状态页读法与地址清单
h1: AI服务状态查询：官方状态页的组件、事件记录与订阅方式
description: AI服务状态应以服务方自己的官方状态页为准。本页说明状态页的组件、事件阶段、历史记录和订阅通知如何阅读，列出2026-12-12核对过的五个官方状态页地址，并解释第三方故障监测网站为什么不能当作权威结论。
keyword: AI服务状态
secondary: [AI工具的官方服务状态应该如何查询, 官方状态页, AI故障查询]
section: AI工具百科
breadcrumb: AI服务状态
parent: /ai/
published: 2026-12-12
updated: 2026-12-12
dataBlock: ai-tools
related: [/ai/network-issues/, /ai/chatgpt/, /ai/claude/, /ai/deepseek/, /ai/compare/]
sources:
  - label: OpenAI Status
    url: https://status.openai.com/
  - label: Claude Status
    url: https://status.claude.com/
  - label: DeepSeek Status
    url: https://status.deepseek.com/
  - label: SpaceXSI Status（Grok）
    url: https://status.x.ai/
  - label: Perplexity Status
    url: https://status.perplexity.com/
  - label: Google Workspace Status Dashboard
    url: https://www.google.com/appsstatus/dashboard/
  - label: Claude by Anthropic 官网（页脚 Status 链接）
    url: https://claude.com/
  - label: DeepSeek 官网（页脚“服务状态”链接）
    url: https://www.deepseek.com/
  - label: OpenAI Help Center（页脚 Service Status 链接）
    url: https://help.openai.com/en/articles/7996703-troubleshooting-chatgpt-error-messages
faq:
  - q: 第三方“宕机检测”网站显示大量故障报告，能说明服务已经出问题吗？
    a: 不能单独说明。这类网站多根据用户提交的报告或社交平台讨论量统计，会受地区性网络问题、单个功能异常和话题传播影响；服务方的官方状态页才是正式说明，应结合自己看到的报错信息一起判断。
indexable: false
---

查询 AI 工具的服务状态，应优先打开服务方自己的官方状态页，按“整体状态 → 相关组件 → 事件记录 → 历史”的顺序阅读。截至 2026-12-12，本站核对的六款工具中有五款能确认官方状态页；个人版 Gemini 应用没有找到独立状态页。

## AI工具的官方服务状态应该如何查询

1. **从官方网站找入口**：状态页链接通常放在官网页脚或帮助中心，例如 Claude 官网页脚的“Status”、DeepSeek 官网页脚的“服务状态”、OpenAI 帮助中心页脚的“Service Status”。从官方页面点进去，比在搜索结果里找更不容易误入仿冒站点。
2. **核对域名**：状态页一般是服务主域名下的 status 子域名，本页清单中的地址可直接对照。
3. **找对组件**：同一服务往往分成网页对话、登录、API、文件上传等多个组件，只看与自己相关的那一项。
4. **读事件正文**：顶部的总体状态只是摘要，影响范围和时段写在事件记录里。

## 已核对的官方状态页清单

| 工具 | 状态页地址 | 2026-12-12 核对结果 | 组件举例 |
| --- | --- | --- | --- |
| [ChatGPT](/ai/chatgpt/) | status.openai.com | HTTP 200，标题 OpenAI Status | APIs、ChatGPT、Codex 等分组，ChatGPT 组含 15 个组件 |
| [Claude](/ai/claude/) | status.claude.com | HTTP 200（status.anthropic.com 跳转至此） | claude.ai、Claude Console、Claude API、Claude Code、Claude Cowork |
| [DeepSeek](/ai/deepseek/) | status.deepseek.com | HTTP 200，标题 DeepSeek Status | V4 Pro 与 V4.1 Flash 的 API 服务、搜索与抓取 API、对话服务 |
| [Grok](/ai/grok/) | status.x.ai | 脚本请求 HTTP 403，浏览器可打开，标题 SpaceXSI Status | Grok、Grok API、Grok Bot、Accounts and Billing |
| [Perplexity](/ai/perplexity/) | status.perplexity.com | HTTP 200，标题 Perplexity Status | Website、App、Computer、API |
| [Gemini](/ai/gemini/) | 未找到个人版独立状态页 | — | Google Workspace Status Dashboard 列有 Gemini，但说明其面向 Workspace 服务 |

页面顶部的数据面板记录了这些地址的最终跳转结果。脚本请求被拦截不等于状态页不存在，Grok 的情况就是如此。

## 状态页由哪些部分组成

- **组件**：服务被拆成若干部分分别显示。OpenAI 状态页把组件分成 APIs、ChatGPT、Codex、FedRAMP、Ads Platform 等组；DeepSeek 把对话服务再细分为对话、上传文件、搜索三项。
- **状态等级**：Claude 状态页的图例分为 Operational、Degraded Performance、Partial Outage、Major Outage、Maintenance，分别对应正常、性能下降、部分中断、严重中断和维护。
- **事件阶段**：一条事件通常从 Investigating（调查中）开始，经过 Identified（已定位）、Monitoring（观察中），最后是 Resolved（已解决），每一阶段带时间戳；解决后常补写影响时段。
- **可用率与历史**：本页核对的状态页都显示近 90 天或近 3 个月的可用率，并提供历史事件入口。OpenAI 注明可用率按所有方案、模型和错误类型汇总，个别用户的体验可能不同。

## 订阅通知的方式

[Claude 状态页](https://status.claude.com/) 提供邮件、短信、Slack、Microsoft Teams、Webhook 以及 Atom/RSS 等订阅方式；[OpenAI](https://status.openai.com/)、DeepSeek、Perplexity 与 Grok 的状态页也都有“订阅更新”入口；[Google Workspace 状态面板](https://www.google.com/appsstatus/dashboard/) 提供 RSS 和 JSON 格式的历史数据。订阅短信需要提交手机号，只在官方状态页域名下填写。

## 为什么第三方“宕机检测”网站不是权威来源

第三方故障监测网站通常统计用户主动提交的报告、社交平台上的讨论量或从少数地点发起的探测，它们看不到服务方的内部监控，因此：

- 某个地区的网络线路或 DNS 出问题时，也会产生大量“宕机”报告；
- 只影响某项功能的问题，可能被放大成“全面宕机”；
- 热门话题带来的报告高峰，不一定对应真实故障。

这类网站可以当作“可能有情况”的提示，但结论应以官方状态页的事件记录为准。官方状态页也可能更新滞后，所以还要结合自己看到的报错文字判断。

## 状态正常但仍无法使用时

如果官方状态页没有相关事件，问题更可能出在本地网络、DNS、浏览器扩展或账号与地区设置上。按顺序排查的方法见 [AI工具网络问题](/ai/network-issues/)；各工具官方资料的横向对照见 [AI工具比较](/ai/compare/)。

## 资料来源与局限

- 原始来源：frontmatter `sources` 所列官方状态页，均于 2026-12-12 打开核对；组件名称按当日页面记录，服务方可能随时调整。
- 尚无资料：Google AI Studio 的状态页内容由脚本渲染，本站未能读取；个人版 Gemini 应用是否另有状态页，本站未找到官方说明。
- 局限：本页不评价各服务的稳定性高低，可用率数字只代表服务方自己的统计口径。栏目索引见 [AI工具百科](/ai/)。
