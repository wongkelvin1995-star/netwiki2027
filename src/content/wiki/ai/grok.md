---
url: /ai/grok/
title: Grok是什么？官方入口、套餐层级与隐私设置
h1: Grok 百科：SpaceXSI 的 AI 助手、套餐层级与数据控制
description: 截至2026-12-12，本页依据grok.com、官方API文档、状态页、隐私政策与Consumer FAQs，整理Grok的开发组织名称、Plus至Ultra套餐层级、文档列出的模型与API价格、状态页组件，以及“Improve the Model”训练设置与私密对话的保留规则。
keyword: Grok
secondary: [Grok是什么, Grok官方入口, Grok隐私设置]
section: AI工具百科
breadcrumb: Grok
parent: /ai/
published: 2026-12-12
updated: 2026-12-12
dataBlock: ai-tools
related: [/ai/chatgpt/, /ai/perplexity/, /ai/compare/, /ai/status/, /ai/network-issues/]
sources:
  - label: Grok 官方网页入口
    url: https://grok.com/
  - label: Grok Plans（官方套餐页，需浏览器渲染）
    url: https://grok.com/plans
  - label: Grok API documentation（SpaceXSI Docs）
    url: https://docs.grok.com/overview
  - label: SpaceXSI Status（官方状态页）
    url: https://status.x.ai/
  - label: SpaceX Super Intelligence Privacy Policy（官方隐私政策）
    url: https://spacexsi.com/legal/privacy-policy
  - label: SpaceXSI Consumer FAQs
    url: https://spacexsi.com/legal/faq
faq: []
indexable: false
---

Grok 是一款 AI 助手，官方网页入口为 grok.com，另有 iOS 与 Android 应用；按官网描述，它可以对话、生成图像、编写代码，并结合网页和 X 平台的内容实时回答。截至 2026-12-12，grok.com 与官方隐私政策把开发方写作 SpaceX Super Intelligence（简称 SpaceXSI）。

## 基本档案

| 项目 | 内容（截至 2026-12-12） |
| --- | --- |
| 工具名称 | Grok |
| 开发组织 | SpaceX Super Intelligence LLC（SpaceXSI），隐私政策称其为美国公司 |
| 官方入口 | grok.com；隐私政策另列 iOS、Android 应用 |
| 服务状态 | status.x.ai（页面标题 SpaceXSI Status） |
| 帮助资料 | Consumer FAQs（spacexsi.com/legal/faq）、API 文档 docs.grok.com |
| 产品类型 | 通用对话助手 |

## 开发组织名称的说明

不少读者熟悉的名称是 xAI。本站在 2026-12-12 看到的官方页面情况是：grok.com 的页面描述写作“Grok is an AI assistant built by SpaceXSI”；grok.com 链接的 x.ai 法律页面在浏览器中会跳转到 spacexsi.com；API 文档从 docs.x.ai 跳转到 docs.grok.com，站名为 SpaceXSI Docs，但接口地址仍是 api.x.ai。第三方平台的说法不统一，例如 Perplexity 帮助中心仍把 Grok 模型的提供方标为 xAI。

隐私政策还特别说明 SpaceXSI 与 X Corp.（原 Twitter）是不同的公司。本站没有找到说明名称变化的官方公告原文，因此不推断两个名称之间的法律关系。

## 主要功能与模式

grok.com 页面返回的模式配置列出四种模式：Auto（在 Fast 与 Expert 之间自动选择）、Fast（快速回答，未登录时的默认模式）、Expert（标注“Thinks hard · Grok 4.7”）与 Heavy（标注“Team of Experts · Grok 4.7”）；未登录状态下，除 Fast 外的模式都标记为需要升级。

[官方 API 文档](https://docs.grok.com/overview) 说明 Grok API 覆盖代码、文本、语音、图像和视频，服务端工具包括网页搜索、X 搜索和代码执行，还支持把文件存入集合供检索。适用场景因此偏向需要结合 X 平台实时讨论的问答，以及开发者调用模型。

## 公开价格资料

[官方套餐页](https://grok.com/plans) 的内容需要浏览器渲染。本站用浏览器打开时看到四档：Plus、Premium、Super、Ultra，价格按访问地区以当地货币显示（核查时为马来西亚令吉），并注明不含税、自动续订，因此本页不转写金额。可以确认的层级关系是：

- Plus 为入门方案，AI 用量在各产品间共享，包含 Grok Chat、Voice、Imagine、Build，以及 Grok API、Cursor 相关权益和一组 X 平台权益（例如更少的时间线广告、Premium 认证标记）。
- Premium 的用量为 Plus 的 4 倍，增加 Grok Bot、最新 Grok 模型、云端智能体等；Super 为 Plus 的 15 倍，高峰时段优先使用模型；Ultra 为 Plus 的 50 倍。

API 文档在 2026-12-12 列出的价格为：Grok 4.7 每百万输入 token 2 美元、每百万输出 token 6 美元，上下文 500k tokens。

## 模型信息

API 文档把 Grok 4.7 标为“Latest”，描述为面向代码与智能体的旗舰模型，支持工具调用和可配置的推理强度；同一文档还列出语音 API（语音对语音、语音合成、语音识别）和最高 1080p 的图像与视频生成 API。网页版各模式与模型的对应关系以 grok.com 当前显示为准。

## 服务状态来源

[官方状态页](https://status.x.ai/) 的标题为 SpaceXSI Status，组件包括 Grok Build（Cursor）、Grok Bot、Grok、Grok API、Origin，以及“服务”分组下的 Accounts and Billing、Websites、Third-party Model Providers，每项显示近 90 天的状态，并提供订阅入口。spacexsi.com 隐私政策页底部的 Status 链接也指向这里。

需要注意，该状态页和 x.ai 域名对脚本请求返回 HTTP 403 拦截页，用普通浏览器可以打开。查询方法见 [AI服务状态](/ai/status/)，打不开时的排查顺序见 [AI工具网络问题](/ai/network-issues/)。

## 隐私注意事项

[SpaceXSI 隐私政策](https://spacexsi.com/legal/privacy-policy) 适用于 Grok 移动应用和 Grok.com，不适用于 API 等企业业务数据；在 X 平台内使用 Grok 适用 X 的隐私政策与条款。结合 [Consumer FAQs](https://spacexsi.com/legal/faq)，要点如下：

- SpaceXSI 可能使用用户的提示、搜索和回答训练模型；网页版在设置的 Data 中、移动应用在 Data Controls 中关闭“Improve the Model”即可选择不用于训练，此后的新对话不再用于训练。
- Private Chat（私密对话）不用于训练，并在 30 天内从系统删除；删除对话或账号后，数据也在 30 天内删除，法律、合规或安全需要保留的除外。
- 如果在 grok.com 同时开启广告与分析 Cookie 后下载 Grok Bot 桌面应用，政策说明可能把访客标识与 Anysphere 共享。

## 资料来源与局限

- 原始来源：frontmatter `sources` 所列官方页面，均于 2026-12-12 打开核对；状态页与套餐页依靠浏览器读取，脚本请求未能读取。
- 尚无资料：各地区的具体价格；Grok 的支持国家和地区列表本站未找到。
- 局限：组织名称与套餐结构近期有变化，本页只记录核对当日的页面内容，不作性能评价。与 [ChatGPT](/ai/chatgpt/)、[Perplexity](/ai/perplexity/) 等工具的定位对照见 [AI工具比较](/ai/compare/)，栏目索引见 [AI工具百科](/ai/)。
