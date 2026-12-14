---
url: /ai/perplexity/
title: Perplexity是什么？AI搜索入口、方案与数据设置
h1: Perplexity 百科：带来源引用的 AI 搜索、订阅方案与模型
description: 截至2026-12-12，本页依据官网、定价页、帮助中心、状态页与隐私声明，整理Perplexity的运营公司、检索后生成带引用回答的工作方式、Free至Enterprise Max方案、可选的第三方模型、AI训练数据开关与状态页组件。
keyword: Perplexity
secondary: [Perplexity是什么, Perplexity Pro, Perplexity官方入口]
section: AI工具百科
breadcrumb: Perplexity
parent: /ai/
published: 2026-12-12
updated: 2026-12-12
dataBlock: ai-tools
related: [/ai/chatgpt/, /ai/claude/, /ai/gemini/, /ai/compare/, /ai/status/]
sources:
  - label: Perplexity 官网
    url: https://www.perplexity.ai/
  - label: Perplexity Pro 定价页（需浏览器渲染）
    url: https://www.perplexity.ai/pro
  - label: Perplexity Help Center：Which Perplexity Subscription Plan is right for you?
    url: https://www.perplexity.ai/help-center/en/articles/11187416-which-perplexity-subscription-plan-is-right-for-you
  - label: Perplexity Help Center：What advanced AI models are included in my subscription?
    url: https://www.perplexity.ai/help-center/en/articles/10354919-what-advanced-ai-models-are-included-in-my-subscription
  - label: Perplexity Help Center：Perplexity Max
    url: https://www.perplexity.ai/help-center/en/articles/11680686-perplexity-max
  - label: Perplexity Help Center：How does Perplexity work?
    url: https://www.perplexity.ai/help-center/en/articles/10352895-how-does-perplexity-work
  - label: Perplexity Help Center：Data Collection at Perplexity
    url: https://www.perplexity.ai/help-center/en/articles/11564572-data-collection-at-perplexity
  - label: Perplexity Help Center：Are third-party model providers training on my data?
    url: https://www.perplexity.ai/help-center/en/articles/10354963-are-third-party-model-providers-training-on-my-data
  - label: Perplexity Privacy Notice（官方隐私声明）
    url: https://www.perplexity.ai/hub/legal/privacy-notice
  - label: Perplexity Status（官方状态页）
    url: https://status.perplexity.com/
faq: []
indexable: false
---

Perplexity 是 Perplexity AI, Inc. 运营的 AI 搜索问答服务：它先理解问题，再检索网页，用自家及第三方模型生成回答，并在回答中附上带编号的来源引用。官方入口为 [www.perplexity.ai](https://www.perplexity.ai)，另有 Comet 浏览器、桌面应用和移动应用。

## 基本档案

| 项目 | 内容（截至 2026-12-12） |
| --- | --- |
| 工具名称 | Perplexity |
| 开发组织 | Perplexity AI, Inc. |
| 官方入口 | [www.perplexity.ai](https://www.perplexity.ai) |
| 服务状态 | status.perplexity.com（status.perplexity.ai 会跳转至此） |
| 帮助中心 | [www.perplexity.ai/help-center](https://www.perplexity.ai/help-center) |
| 产品类型 | AI 搜索问答 |

## 工作方式与适用场景

帮助中心的“How does Perplexity work?”一文说明，Perplexity 会解读问题、借助 GPT、Claude 等模型检索网页，再给出带引用的对话式回答，每条回答都附有指向原始来源的编号链接，方便读者核对。帮助中心列出的模式包括：

- **Search**：默认的快速问答，模型选项为 Best 时由系统按问题自动选择模型。
- **Deep Research**：阅读更多来源，生成带图表的长报告。
- **Learn Mode** 与 **Model Council**：前者用于学习和测验，后者让多个模型同时回答同一问题，仅 Max 与 Enterprise Max 在网页端提供。
- **Comet** 与 **Perplexity Computer**：前者代为浏览网页和完成浏览器任务，后者可执行长时间的自主任务，需要订阅并消耗积分。

由此看，它更适合需要查看出处的资料检索与核对；回答质量仍取决于检索到的来源，引用链接需要自己点开确认。

## 公开价格资料

[帮助中心的方案说明](https://www.perplexity.ai/help-center/en/articles/11187416-which-perplexity-subscription-plan-is-right-for-you) 列出个人方案 Standard（免费）、Pro、Max、Education Pro，企业方案 Enterprise Pro、Enterprise Max，以及按量付费的 API Platform。截至 2026-12-12 核对到的标价与额度如下：

| 方案 | 官方页面显示 |
| --- | --- |
| 免费版 | Pro 搜索每天 3 次，Research 每月 1 次，不能手动选择高级模型 |
| Pro | 定价页显示每月 17 美元，并注明“或按年结算时的等值金额” |
| Max | 帮助中心写明每月 200 美元或每年 2,000 美元；定价页显示每月 167 美元，同样注明按年结算口径 |
| Education Pro | 每月 10 美元，需通过 SheerID 验证学生或教师身份 |
| Enterprise Pro | 每席位每月 40 美元或每年 400 美元起 |

定价页内容需浏览器渲染，月付与年付的实际扣款以结账页面为准。帮助中心还写明，Max 的年付只能在网页端新开订阅时选择。

## 模型信息

[帮助中心的模型说明](https://www.perplexity.ai/help-center/en/articles/10354919-what-advanced-ai-models-are-included-in-my-subscription) 给出了截至 2026-11-19 的 Search 模型快照，并提醒产品内的模型选择器才是准确依据：

| 模型 | 提供方 | Pro | Max |
| --- | --- | --- | --- |
| GPT-6.2 Sol | OpenAI | 是 | 是 |
| GPT-6.2 Astra | OpenAI | 否 | 是 |
| Gemini 4 Neon / Gemini 4 Carbon | Google | Neon 是 / Carbon 否 | 均可用 |
| Claude Sonnet 5.5 | Anthropic | 是 | 是 |
| Claude Opus 5.5 / Claude Fable 5.2 | Anthropic | 否 | 是 |
| Kimi K3、GLM 5.3、Grok 4.7、Nemotron 3.5 Super VL | Moonshot AI、Z.ai、xAI、NVIDIA | 是 | 是 |

这意味着同一个第三方模型在 Perplexity 中的额度和功能，由 Perplexity 自己的方案规则决定，与 [ChatGPT](/ai/chatgpt/)、[Claude](/ai/claude/)、[Gemini](/ai/gemini/) 官方应用中的额度无关。

## 服务状态来源

[Perplexity 官方状态页](https://status.perplexity.com/) 列出 Website、App、Computer、API 四个组件。2026-12-12 核对时，页面顶部显示“We're currently experiencing issues”，事件为第三方 Computer 连接器不可用（状态为 Monitoring，已持续约 1 周），而四个组件的可用率仍显示为 100%。这说明某项细分功能出现问题时，组件层面的数字不一定随之变化，需要阅读具体事件说明。查询方法见 [AI服务状态](/ai/status/)。

## 隐私注意事项

隐私声明适用于 Perplexity 网站、Comet 浏览器和移动应用，不适用于 Perplexity 作为服务提供方处理的企业版与 API 数据；声明写明收集的数据可用于改进或创建包括 AI 模型在内的产品。帮助中心的数据收集说明补充：

- Free、Pro、Max 用户的“AI Data Retention”默认开启，可在账号设置中关闭以退出 AI 训练数据收集。
- 退出只对退出之后收集的数据生效，已经收集的训练数据不能删除。
- Enterprise 数据不会用于 AI 训练；帮助中心另写明，与 OpenAI、Anthropic 等模型提供方的协议禁止它们用 Perplexity 数据训练模型。
- 使用 Comet 并同步账号时，视设置会记录浏览历史。

## 资料来源与局限

- 原始来源：frontmatter `sources` 所列官方页面，均于 2026-12-12 打开核对；定价页依靠浏览器读取。
- 口径差异：Max 的价格在定价页与帮助中心的表述方式不同，本页并列写出，以结账页面为准。
- 局限：模型列表为帮助中心的时间快照，可能已变化；本页不作性能评价。六款工具的对照见 [AI工具比较](/ai/compare/)，栏目索引见 [AI工具百科](/ai/)。
