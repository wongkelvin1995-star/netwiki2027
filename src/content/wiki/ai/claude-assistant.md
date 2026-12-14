---
url: /ai/claude/
title: Claude是什么？Anthropic官方入口、方案与模型
h1: Claude 百科：Anthropic AI 助手的入口、方案与隐私选项
description: 截至2026-12-12，本页依据Anthropic官方产品页、定价页、模型文档、状态页与隐私政策，整理Claude的开发组织、Free到Enterprise六类方案及公开价格、官方文档列出的当前模型、状态页组件，以及对话用于训练时的退出设置。
keyword: Claude
secondary: [Claude是什么, Claude官方入口, Claude模型]
section: AI工具百科
breadcrumb: Claude
parent: /ai/
published: 2026-12-12
updated: 2026-12-12
dataBlock: ai-tools
related: [/ai/chatgpt/, /ai/gemini/, /ai/perplexity/, /ai/compare/, /ai/status/]
sources:
  - label: Claude by Anthropic 官方产品主页
    url: https://claude.com/
  - label: Claude Plans & pricing（官方定价页）
    url: https://claude.com/pricing
  - label: Claude Platform Docs：Models overview（官方模型文档）
    url: https://platform.claude.com/docs/en/models/overview
  - label: Claude Status（官方状态页）
    url: https://status.claude.com/
  - label: Anthropic Privacy Policy（官方隐私政策）
    url: https://www.anthropic.com/legal/privacy
  - label: Anthropic Supported Regions Policy（支持地区政策）
    url: https://www.anthropic.com/legal/supported-regions
  - label: Claude Help Center（官方帮助中心）
    url: https://support.claude.com/en/
faq:
  - q: Claude 的 Free 方案可以使用哪些模型？
    a: 截至 2026-12-12，定价页比较表显示 Free 方案可用 Sonnet 与 Haiku，Opus 从 Pro 起提供；Fable 在 Pro 中需以使用额度付费，在 Max 与 Ultra 中最多可用每周额度的一半。
indexable: false
---

Claude 是 Anthropic 开发的 AI 助手，产品主页为 claude.com，网页版应用位于 claude.ai，并提供桌面端与 iOS、Android 应用。截至 2026-12-12，官方定价页列出 Free、Pro、Max、Ultra、Team、Enterprise 六类方案，并公开了各方案的标价。

## 基本档案

| 项目 | 内容（截至 2026-12-12） |
| --- | --- |
| 工具名称 | Claude |
| 开发组织 | Anthropic（官网页脚署名 Anthropic PBC） |
| 官方入口 | claude.com（产品主页）、claude.ai（网页版应用，浏览器打开后跳转到登录页） |
| 服务状态 | status.claude.com（旧地址 status.anthropic.com 会跳转至此） |
| 帮助中心 | support.claude.com |
| 产品类型 | 通用对话助手 |

数据面板记录了这些地址的打开结果。需要注意，claude.ai 对脚本请求返回的是标题为“Just a moment...”的 HTTP 403 验证页，用浏览器则可以正常打开；这类验证页本身不代表服务故障。

## 主要功能与适用场景

[官方定价页](https://claude.com/pricing) 列出的 Free 方案功能包括：在网页、桌面和移动端对话，联网搜索、创建文件和运行代码，跨对话记忆，连接外部应用与工具（Connectors），创建 Artifacts，以及 Claude Design、Slides、Docs。Pro 方案在此基础上增加 Research、交接与定时任务、Claude Code、Claude Science，以及 Claude in Chrome 和 Microsoft 365 集成等；Projects 在 Free 方案中最多 5 个，Pro 起不再标注数量。

产品菜单还列出面向编程的 Claude Code、面向协作与长任务的 Claude Cowork、主动型代理 Claude Duet，以及供开发者调用模型的 Claude Platform。官网 FAQ 列举的用途包括处理大量信息、头脑风暴、生成文本和代码、帮助理解学科内容等；结合产品线来看，它覆盖个人对话、编程辅助和团队协作几类场景。具体功能在不同方案中的开放情况以定价页比较表为准。

## 公开价格资料

以下金额为定价页在 2026-12-12 显示的标价（页面以美元符号标示，Enterprise 一栏写明 US$），页面注明不含适用税费，价格和方案可能调整：

| 方案 | 定价页显示 | 用量说明 |
| --- | --- | --- |
| Free | 0 美元 | 每 5 小时与每周有使用上限 |
| Pro | 年付折合每月 17 美元（预付 200 美元）；月付每月 20 美元 | 多于 Free |
| Max | 每月 100 美元 | Pro 的 5 倍；含每月 100 美元 API 额度 |
| Ultra | 每月 200 美元 | 无 5 小时上限（限已验证账号），每周为 Pro 的 10 倍；含每月 200 美元 API 额度 |
| Team | 标准席位年付每席位每月 20 美元、月付 25 美元；高级席位年付 100 美元、月付 125 美元 | 适用 2–150 人团队 |
| Enterprise | 每席位每月 20 美元另加按 API 费率计算的用量，年付，至少 20 个席位 | 由管理员设置额度 |

定价页的脚注说明，触达上限的快慢取决于所用模型、对话长度和文件大小。

## 模型信息

定价页把模型分为 Mythos（含 Fable）、Opus、Sonnet、Haiku 四个系列。[官方模型文档](https://platform.claude.com/docs/en/models/overview) 的“Latest models”表格在 2026-12-12 列出 Claude Fable 5.2、Claude Opus 5.5、Claude Sonnet 5.5、Claude Haiku 5.5 四个当前模型，上下文窗口均为 100 万 token，并写明全部支持文本与图像输入。

在网页版方案中，比较表显示 Free 可用 Sonnet 与 Haiku，Opus 从 Pro 起提供；Fable 在 Pro 中需用使用额度付费，在 Max 与 Ultra 中最多占每周额度的 50%。通过 API 调用模型时按 token 计费，价格见模型文档，与网页订阅分开结算。

## 服务状态来源

[Claude 官方状态页](https://status.claude.com/) 分组件显示状态，组件包括 claude.ai、Claude Console（platform.claude.com）、Claude API（api.anthropic.com）、Claude Code、Claude Cowork、Claude for Government 以及云平台上的 Claude 服务。页面提供过去 90 天的可用性条带和逐日事件记录，可通过邮件、短信、Slack、Microsoft Teams、Webhook 或 Atom/RSS 订阅。

事件记录会写明影响范围和时段，例如 12 月 7 日的一条记录说明 claude.ai、Claude API、Claude Code 和 Claude Cowork 曾出现报错升高，并给出约 1 小时的影响区间。状态页的通用读法见 [AI服务状态](/ai/status/)。

## 隐私注意事项

[Anthropic 隐私政策](https://www.anthropic.com/legal/privacy) 适用于网站、Claude.ai 等服务，不适用于 Enterprise 等企业客户的内容。政策写明，Anthropic 可能使用用户的输入和输出训练模型，除非用户在账号设置中选择退出；即使退出，对话被标记为安全审查或用户主动提交反馈时，相关内容仍可能用于模型改进。

- 删除单个对话后，它会立即从对话历史中移除，并在 30 天内从后端自动删除。
- 定价页对 Free、Pro、Max、Ultra 的“Model training”一栏标注为“Opt-out”，Team 方案注明默认不使用内容训练模型。
- 各方案都列出无痕对话（Incognito chats）功能。

## 地区与使用条款

Anthropic 的 [Supported Regions Policy](https://www.anthropic.com/legal/supported-regions) 写明，Claude.ai、Claude Code 等应用和 API 只在列出的国家和地区提供，未列出的地区均不受支持，身处这些地区时使用也包括在内。读者应以该政策和服务条款为准，遇到地区提示时不要尝试规避，具体判断方法见 [AI工具网络问题](/ai/network-issues/)。

## 资料来源与局限

- 原始来源：frontmatter `sources` 所列 Anthropic 官方页面，均于 2026-12-12 打开核对。
- 价格口径：表中金额为定价页当日显示的标价，不含税；其他货币、其他地区或应用商店内购价格未核对。
- 局限：模型与方案调整频繁，本页不作性能评价。与 [ChatGPT](/ai/chatgpt/)、[Gemini](/ai/gemini/) 的定位对照见 [AI工具比较](/ai/compare/)；[Perplexity](/ai/perplexity/) 等第三方服务也提供部分 Claude 模型，但其额度规则由第三方自行规定。
