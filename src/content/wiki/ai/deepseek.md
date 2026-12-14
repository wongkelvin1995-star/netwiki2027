---
url: /ai/deepseek/
title: DeepSeek是什么？官方入口、API价格与开放权重
h1: DeepSeek 百科：深度求索的对话服务、API 与公开模型权重
description: 截至2026-12-12，本页依据深度求索官网、API文档、状态页、隐私政策及GitHub与Hugging Face官方组织页，整理DeepSeek的开发组织、对话与API服务、模型名称、分时段计费方式、开放权重发布情况，以及它与其他AI工具的实际区别。
keyword: DeepSeek
secondary: [DeepSeek是什么, DeepSeek与其他AI工具有哪些实际区别, DeepSeek开放权重]
section: AI工具百科
breadcrumb: DeepSeek
parent: /ai/
published: 2026-12-12
updated: 2026-12-12
dataBlock: ai-tools
related: [/ai/chatgpt/, /ai/claude/, /ai/compare/, /ai/status/, /ai/network-issues/]
sources:
  - label: DeepSeek 官网（深度求索）
    url: https://www.deepseek.com/
  - label: DeepSeek API 文档：模型与价格（中文版）
    url: https://api-docs.deepseek.com/zh-cn/quick_start/pricing/
  - label: DeepSeek API 文档：首次调用 API
    url: https://api-docs.deepseek.com/
  - label: DeepSeek Status（官方状态页）
    url: https://status.deepseek.com/
  - label: DeepSeek 隐私政策（中文版）
    url: https://cdn.deepseek.com/policies/zh-CN/deepseek-privacy-policy.html
  - label: deepseek-ai（Hugging Face 官方组织页）
    url: https://huggingface.co/deepseek-ai
  - label: deepseek-ai/DeepSeek-V4-Pro 模型卡（Hugging Face）
    url: https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro
  - label: deepseek-ai/DeepSeek-V4.1-Flash 模型卡（Hugging Face）
    url: https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash
  - label: deepseek-ai（GitHub 官方组织页）
    url: https://github.com/deepseek-ai
faq:
  - q: DeepSeek 的模型权重应该从哪里获取？
    a: 从官方渠道获取：深度求索在 Hugging Face 的 deepseek-ai 组织页发布模型，本站核对的 V4-Pro 与 V4.1-Flash 两个模型卡写明权重采用 MIT 许可。不要从网盘或来源不明的镜像下载。
indexable: false
---

DeepSeek 是杭州深度求索人工智能基础技术研究有限公司推出的 AI 服务，包括网页对话、手机 App 和 API 开放平台。与本站收录的其他几款工具相比，本站核对到的主要区别是：在 Hugging Face 官方组织页公开了部分模型的权重，并在 API 文档中公开了按 token 计费、分高峰与空闲时段的价格表。

## 基本档案

| 项目 | 内容（截至 2026-12-12） |
| --- | --- |
| 工具名称 | DeepSeek |
| 开发组织 | 杭州深度求索人工智能基础技术研究有限公司（英文隐私政策写作 Hangzhou DeepSeek Artificial Intelligence Co., Ltd.） |
| 官方入口 | `www.deepseek.com`；网页对话 chat.deepseek.com（浏览器打开后进入登录页） |
| 服务状态 | status.deepseek.com |
| 文档 | api-docs.deepseek.com（未找到面向网页版用户的独立帮助中心） |
| 产品类型 | 通用对话助手、API 平台、开放权重模型 |

## 主要功能与适用场景

官网首页把“深度思考”和“智能搜索”列为对话服务的两项能力，并列出网页版、App 下载、API 开放平台、DeepSeek Harness 与桌面端入口；API 文档称 DeepSeek Harness 目前处于面向智能体开发者的开发者预览阶段。

API 文档写明接口兼容 OpenAI 与 Anthropic 两种格式，可直接用这两家的 SDK 或兼容工具接入；价格页还列出搜索与网页抓取 API、文件解析与 OCR、语音合成与语音识别等按次或按量计费的服务。因此它既适合直接在网页或 App 中对话，也适合开发者以较低改动成本接入已有工具链。

## 公开价格资料

本站核对的官网首页与 API 文档没有列出网页版对话的付费订阅方案；公开的是 API 价格。[中文版价格页](https://api-docs.deepseek.com/zh-cn/quick_start/pricing/) 在 2026-12-12 显示（单位：元 / 百万 tokens）：

| 计费项 | deepseek-flash 高峰 | deepseek-flash 空闲 | deepseek-v4-pro 高峰 | deepseek-v4-pro 空闲 |
| --- | --- | --- | --- | --- |
| 输入（缓存命中） | 0.04 | 0.02 | 0.30 | 0.15 |
| 输入（缓存未命中） | 2 | 1 | 9.0 | 4.5 |
| 输出 | 8 | 4 | 27.0 | 13.5 |

价格页说明空闲时段为高峰时段的半价；高峰时段为北京时间周一至周五（不含法定节假日）9:00–12:00 与 14:00–18:00，其余时间均为空闲时段。费用从充值余额或赠送余额中扣除，优先扣赠送余额。英文版价格页以美元标价，两者不要混用。

## 模型信息

截至 2026-12-12，API 文档列出两个模型名：deepseek-flash 对应模型版本 DeepSeek-V4.1-Flash-1017，deepseek-v4-pro 对应 DeepSeek-V4-Pro-0813。两者上下文长度均为 1M，最大输出 384K，支持思考与非思考模式（默认思考）；图像理解只有 Flash 支持。文档还说明旧模型名 deepseek-v4-flash 仍可调用，但对应模型已下线，请求改由 Flash 提供服务。官网“研究”栏目另列出 DeepSeek V4.1、V4、V3.2、V3.1、R1、V3 等发布。

## DeepSeek与其他AI工具有哪些实际区别

以下区别只基于 2026-12-12 核对到的官方页面：

1. **模型权重可下载**：[Hugging Face 官方组织页](https://huggingface.co/deepseek-ai) 列出 106 个模型仓库；[DeepSeek-V4-Pro 模型卡](https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro) 与 DeepSeek-V4.1-Flash 模型卡都写明仓库和模型权重采用 MIT 许可。[GitHub 官方组织页](https://github.com/deepseek-ai) 显示共 47 个仓库，包括推理框架 DeepInfer、FlashMLA、DeepEP、3FS 等。
2. **计费方式**：API 公开分时段价格，空闲时段半价；网页对话未见分档订阅。
3. **接口兼容**：API 同时兼容 OpenAI 与 Anthropic 格式。
4. **数据存储与实名**：中文隐私政策写明境内运营中收集的个人信息存储在中国境内，注册需要手机号。

本站这次只核对了 DeepSeek 的权重发布页，[ChatGPT](/ai/chatgpt/)、[Claude](/ai/claude/) 等工具的开发方是否以其他名义发布开放模型，不在本页核对范围内。六款工具的横向对照见 [AI工具比较](/ai/compare/)。

## 服务状态来源

[DeepSeek 官方状态页](https://status.deepseek.com/) 以中英双语列出组件：DeepSeek V4 Pro API 服务、DeepSeek V4.1 Flash API 服务、搜索 API 服务、抓取 API 服务，以及包含对话、上传文件、搜索三个子组件的对话服务。页面提供订阅更新与历史事件入口，官网页脚的“服务状态”也链接到这里。查询方法见 [AI服务状态](/ai/status/)。

## 隐私注意事项

[中文版隐私政策](https://cdn.deepseek.com/policies/zh-CN/deepseek-privacy-policy.html) 的要点：

- 注册和登录需要提供本人手机号码、设置密码并输入验证码，政策说明手机号是履行网络实名制要求的必要信息。
- 在经安全加密和去标识化处理的前提下，输入及对应输出可能用于模型训练和服务优化；不希望被使用时，可在产品内关闭“数据用于优化体验”。
- 开发者基于开放平台构建的下游应用，其个人信息处理规则不在该政策范围内，应由该应用的开发者披露。

下载 App 或模型时只使用官网与官方组织页的链接，仿冒安装包的风险可参考本站对[假冒客户端](/security/fake-clients/)的说明。

## 资料来源与局限

- 原始来源：frontmatter `sources` 所列官方页面，均于 2026-12-12 打开核对。chat.deepseek.com 对脚本请求只返回 HTTP 202 空页，浏览器打开后进入登录页。
- 尚无资料：本站未找到 DeepSeek 公布的支持国家和地区列表，也未核对 App 内购价格。
- 局限：模型版本与价格变化较快，本页不作性能评价；本栏目索引见 [AI工具百科](/ai/)。
