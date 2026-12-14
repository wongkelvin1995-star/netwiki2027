# IndexNow 报告（INDEXNOW-REPORT）

> 2026-12-12 · 手写报告。

## 状态

- **已完成**：key 文件 `public/b6fc40d5d66e38714e29fa8918a6155e.txt`；配置 `indexnow.config.json`；提交脚本 `scripts/indexnow.mjs`；每日版本核对工作流 `.github/workflows/check-clients.yml` 中的可选提交步骤。
- **已核对**：本机演练（dry-run）2026-12-12：没有上次提交快照、没有版本变化时，待提交 0 个；加 `--initial` 时列出全部可索引 URL（全部内容开放时 128 个；设为第一阶段后 52 个）；演练都没有发出任何网络请求。之后每开放一个阶段，新变为可索引的 URL 会被识别为“新增可索引页面”，由 `npm run indexnow -- --submit` 提交。
- **已测试**：**没有进行过任何真实提交**。`.cache/indexnow-log.json` 不存在。
- **未完成**：网站尚未部署，key 文件还不能在线访问。
- **需要用户授权 / 决定**：首次提交、在 GitHub 仓库中设置 `INDEXNOW_ENABLED` 与 Cloudflare 部署密钥。

## 机制

| 触发 | 提交的 URL |
| --- | --- |
| 客户端版本真实变化（check-client-sources 检测到） | 对应客户端页、版本记录页、/releases/（写入 .cache/changed-urls.json） |
| 内容或品牌资料更新 | 与上次成功提交快照相比 lastmod 变化的 URL |
| 新增页面 | 快照中没有的可索引 URL |
| 首次上线（仅一次） | `--initial`：全部可索引 URL |

- 只提交当前可索引（非 noindex、canonical 指向自身）的 URL；删除或改为 noindex 的页面不会提交。
- 不会在每次构建时重复提交全站。
- 默认演练；只有 `--submit` 才发请求。提交前先在线读取 key 文件，内容不符则中止。
- 每批次的 HTTP 状态码写入 `.cache/indexnow-log.json`；只有 200 / 202 记为“已被接收”。“已被接收”不等于已收录，更不代表排名。
- 有批次失败时保留待提交列表与旧快照，下次重试。

## 命令

```powershell
npm run indexnow
```

```powershell
npm run indexnow -- --submit --initial
```

```powershell
npm run indexnow -- --submit
```

第一条只演练；第二条用于网站首次上线（部署完成且 key 文件可访问之后）；第三条用于之后的日常更新。

## 提交记录

| 日期 | URL 数 | HTTP 状态 | 结果 |
| --- | --- | --- | --- |
| — | — | — | 尚未提交 |
