# AI 工具来源审计（AI-TOOLS-SOURCE-AUDIT）

> 生成：2026-12-14 10:37 UTC · 由 `npm run reports`（scripts/gen-reports.mjs）根据当前数据与审计结果生成，请勿手工修改数字。

## 状态

- **已完成**：6 个 AI 工具单页 + 比较页、状态页、网络问题页、隐私文章；入口登记在 src/data/ai-tools.json。
- **已核对**：2026-12-12 逐个打开官方入口、状态页、隐私政策、定价页并记录 HTTP 状态与最终地址（见 ai-tools.json 的 verification 字段）。
- **已测试**：没有登录或付费使用任何 AI 工具；模型功能描述只引用官方页面原文。
- **未完成**：Gemini 未找到专用公开状态页；各家价格按地区加载，未转写数字。
- **需要用户授权 / 决定**：—

## 记录事项

- Grok：2026-12-12 官方页面（grok.com、隐私政策）把开发方写作 SpaceX Super Intelligence（SpaceXSI），x.ai 法律页跳转到 spacexsi.com；API 仍为 api.x.ai。页面按当日写法记录，并说明名称变化。
- Claude：claude.ai 对脚本请求返回标题为“Just a moment...”的验证页（HTTP 403），浏览器可正常打开；status.anthropic.com 跳转到 status.claude.com。
- 价格：官方定价页的金额由脚本按访问地区加载（抓取时显示 MYR 等当地货币），因此不转写具体价格，只链接定价页。
- 不写“国内直连”“免翻”等规避地区限制的方法；涉及支持地区时只引用各家官方的支持地区政策并附链接。

## 官方入口

| 工具 | 组织（按官方页面） | 官方入口 | 状态页 | 隐私政策 | 本站页面 |
| --- | --- | --- | --- | --- | --- |
| ChatGPT | OpenAI | https://chatgpt.com/ | https://status.openai.com/ | https://openai.com/policies/privacy-policy/ | /ai/chatgpt/ |
| Claude | Anthropic | https://claude.com/ | https://status.claude.com/ | https://www.anthropic.com/legal/privacy | /ai/claude/ |
| Gemini | Google | https://gemini.google.com/ | 未找到公开状态页 | https://support.google.com/gemini/answer/13594961 | /ai/gemini/ |
| DeepSeek | DeepSeek（杭州深度求索人工智能基础技术研究有限公司） | https://www.deepseek.com/ | https://status.deepseek.com/ | https://cdn.deepseek.com/policies/zh-CN/deepseek-privacy-policy.html | /ai/deepseek/ |
| Grok | SpaceX Super Intelligence（SpaceXSI） | https://grok.com/ | https://status.x.ai/ | https://spacexsi.com/legal/privacy-policy | /ai/grok/ |
| Perplexity | Perplexity AI, Inc. | https://www.perplexity.ai/ | https://status.perplexity.com/ | https://www.perplexity.ai/hub/legal/privacy-notice | /ai/perplexity/ |
