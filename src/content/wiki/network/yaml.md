---
url: /network/yaml/
title: YAML配置是什么？YAML配置格式的基础知识
h1: YAML 配置百科：缩进、映射、列表、锚点与常见报错
description: YAML 是许多代理客户端配置文件采用的数据格式。本页依据 yaml.org 规范讲解 YAML配置的缩进、键值映射、列表、锚点与别名、布尔值差异，用一个虚构的 Clash 风格示例说明结构，并整理常见语法错误与安全提醒。
keyword: YAML配置
secondary: [YAML语法, YAML格式, YAML缩进]
section: 网络百科
breadcrumb: YAML配置
parent: /network/
published: 2026-12-12
updated: 2026-12-12
dataBlock: none
related: [/clients/clash/, /clients/mihomo/, /subscription/formats/, /subscription/errors/, /network/dns/]
sources:
  - label: YAML Ain't Markup Language 规范 1.2 版（2021 年 10 月修订，yaml.org）
    url: https://yaml.org/spec/1.2.2/
  - label: Merge Key Language-Independent Type for YAML 1.1（yaml.org）
    url: https://yaml.org/type/merge.html
  - label: Boolean Language-Independent Type for YAML 1.1（yaml.org）
    url: https://yaml.org/type/bool.html
  - label: mihomo 官方文档：Proxies 通用字段
    url: https://wiki.metacubex.one/en/config/proxies/
  - label: mihomo 官方文档：Proxy Groups 通用字段
    url: https://wiki.metacubex.one/en/config/proxy-groups/
  - label: mihomo 官方文档：Rules 路由规则
    url: https://wiki.metacubex.one/en/config/rules/
  - label: mihomo 官方文档：General 通用配置（mode）
    url: https://wiki.metacubex.one/en/config/general/
faq: []
indexable: false
---

YAML 是一种用缩进表达层级、便于人工阅读的数据序列化格式，Mihomo 文档中的配置示例 `config.yaml` 就是 YAML 写法。读懂一份 YAML配置，关键只有四点：用空格缩进、`键: 值` 映射、`- ` 开头的列表项和 `#` 注释；多数“配置文件解析失败”都出在这几处。

## 概念定义

YAML 规范由 yaml.org 发布，现行版本是 1.2 版在 2021 年 10 月的修订版。规范把数据表示为三类节点：映射（mapping，键值对）、序列（sequence，列表）和标量（scalar，字符串、数字、布尔值等）。同样的数据既可以写成依靠缩进的块（block）样式，也可以写成方括号、花括号包裹的流（flow）样式，后者看起来与 JSON 十分相似。

## 工作原理：解析器如何读出结构

- **缩进只能用空格**：规范原文要求，为保证可移植性，缩进中不得使用 Tab 字符。空格数量没有硬性规定，但同一层级必须对齐。
- **映射**：规范写明映射用“冒号加空格”标记每个键值对，即 `port: 443`。
- **序列**：每一项以“短横线加空格”开头，即 `- 示例节点-A`。
- **注释**：以 `#` 开头，只给人看，不属于数据。
- **文档标记**：`---` 表示文档开始，`...` 表示文档结束而不开始新文档。
- **键必须唯一**：规范要求同一映射中的每个键都不重复，含重复键的文件不符合规范，不应依赖任何程序的容错行为。

### 锚点与别名

用 `&名字` 给一个节点做锚点，之后用 `*名字` 引用它，避免重复书写：

```yaml
shared-list: &common
  - alpha.example.com
  - beta.example.com
group-one: *common
```

常在配置里见到的 `<<: *名字` 合并键，出自 yaml.org 为 YAML 1.1 发布的类型说明，并不在 1.2 规范的核心模式中，某个客户端能否识别要以它的文档为准。

### 布尔值与“意外类型”

YAML 1.2 核心模式只把 `true`、`True`、`TRUE`、`false`、`False`、`FALSE` 识别为布尔值；而 YAML 1.1 的类型说明还把 `yes`、`no`、`on`、`off`、`y`、`n` 等也算作布尔值。不同解析器遵循的版本不同，所以想表达文字时最好加引号，例如 `"on"`。

## 实际应用知识：一个虚构的 Clash 风格示例

下面的片段只演示结构，地址全部为虚构的 example.com，协议必需的其他字段已省略，不能直接使用：

```yaml
mode: rule
proxies:
  - name: "示例节点-A"
    type: ss
    server: node-a.example.com
    port: 443
    # 其余协议字段省略
  - name: "示例节点-B"
    type: ss
    server: node-b.example.com
    port: 443
proxy-groups:
  - name: "自动选择"
    type: url-test
    proxies:
      - "示例节点-A"
      - "示例节点-B"
    url: "https://example.com/generate_204"
    interval: 300
rules:
  - DOMAIN-SUFFIX,example.org,自动选择
  - MATCH,DIRECT
```

对照 mihomo 官方文档来读：`mode` 可取 `rule`、`global`、`direct`；`proxies` 是一个由映射组成的列表，文档要求 `name` 必填且必须唯一；`proxy-groups` 里引用的节点名必须与上面逐字一致；`url` 是健康检查地址，`interval` 以秒为单位；`rules` 每一行都是“类型,参数,策略”格式的字符串，文档说明规则从上到下依次匹配，`MATCH` 兜底。更完整的结构说明见 [Clash百科](/clients/clash/) 与 [Mihomo内核](/clients/mihomo/) 词条，订阅内容可能采用的其他格式见[订阅格式](/subscription/formats/)。

## 相关术语

- **标量 / 映射 / 序列**：YAML 的三类基本节点。
- **块样式 / 流样式**：依靠缩进的写法与依靠括号的写法。
- **锚点 / 别名**：`&` 定义、`*` 引用的复用机制。
- **核心模式（Core Schema）**：YAML 1.2 规定的标量类型识别规则，决定 `true`、`0x1A`、`~` 等会被解析成什么类型。

## 常见误区

1. **Tab 和空格看起来一样，就能混用**：规范明确禁止用 Tab 缩进，编辑器里看不出差别，解析器却会报错。
2. **冒号后面空不空格无所谓**：`port:443` 会被当作一个普通字符串，而不是键值对，整段结构随之错位。
3. **中文输入法下的符号也能用**：全角冒号“：”、全角空格不是 YAML 的语法符号，复制粘贴时最容易混入。
4. **名字里可以随便放特殊符号**：以 `*`、`&`、`!` 开头的值，或包含“冒号加空格”“空格加 #”的值，必须加引号，否则会被当成别名、锚点、标签或注释。
5. **报错一定是节点失效**：很多“无法加载”其实是语法或引用名称不一致，排查思路见[订阅更新失败原因](/subscription/errors/)与 [Clash故障排查](/clients/clash/troubleshooting/)。

## 风险说明

配置文件里往往含有节点密码、订阅地址等敏感信息，不要整份发到公开群组或论坛求助，提问前先删除或替换这些字段，详见[订阅链接安全](/subscription/security/)。来源不明的“整合配置”可能带有把流量导向未知服务器的节点或远程规则，使用前应逐段读懂；在线“YAML 格式化 / 转换”网站会把粘贴的内容上传给第三方，同样存在泄露风险。DNS 相关字段写错还可能导致查询绕开预期路径，见 [DNS](/network/dns/) 词条。

## 资料来源与局限

YAML 语法规则引自 yaml.org 发布的 YAML 1.2 规范（2021 年 10 月修订版）与 YAML 1.1 [合并键类型说明](https://yaml.org/type/merge.html)、布尔类型说明；示例中的字段名称与含义只依据 [mihomo 官方文档](https://wiki.metacubex.one/en/config/proxies/) 已列出的内容，不代表其他 Clash 系客户端的全部行为。示例为虚构数据，不能当作可用配置；客户端版本信息请以各客户端页面的版本面板为准。
