# 移动端与多宽度 UI 审计（MOBILE-UI-AUDIT）

> 生成：2026-12-14 10:37 UTC · 由 `npm run reports`（scripts/gen-reports.mjs）根据当前数据与审计结果生成，请勿手工修改数字。

## 状态

- **已完成**：三栏布局：≥1280 左目录 + 正文 + 右侧栏；960–1279 隐藏右侧栏（目录改为正文内折叠）；<960 单栏，知识目录移到正文之后并在顶栏提供跳转链接。
- **已核对**：宽表格放在可横向滚动的容器内；修复了 .sr-only 元素逃出滚动容器导致的整页横向滚动（2026-12-12）。
- **已测试**：2026-12-14T10:34:13.071Z 用 chrome.exe（playwright-core，无头模式）在本机测试 9 个宽度 × 14 个页面 = 126 次，失败 0 次。
- **未完成**：未在真实手机（iOS Safari / Android Chrome）上测试；未测试横屏与系统字体放大。
- **需要用户授权 / 决定**：—

## 检查项

- 横向溢出（documentElement.scrollWidth > clientWidth）
- 每页只有 1 个 H1
- 页面 JS 错误
- 顶栏可点击元素高度 ≥ 24px；正文字号 ≥ 12px

## 按宽度的布局

| 宽度 | 右侧栏 | 知识目录位置 | 顶栏“知识目录”按钮 | 首页正文宽度 |
| --- | --- | --- | --- | --- |
| 360 | 隐藏 | 正文之后 | 显示 | 328px |
| 375 | 隐藏 | 正文之后 | 显示 | 343px |
| 390 | 隐藏 | 正文之后 | 显示 | 358px |
| 430 | 隐藏 | 正文之后 | 显示 | 398px |
| 768 | 隐藏 | 正文之后 | 显示 | 736px |
| 1024 | 隐藏 | 左侧 | 隐藏 | 728px |
| 1280 | 显示 | 左侧 | 隐藏 | 688px |
| 1440 | 显示 | 左侧 | 隐藏 | 848px |
| 1920 | 显示 | 左侧 | 隐藏 | 928px |

## 结果

| 宽度 | 页面 | 结果 | 溢出 px | H1 | JS 错误 |
| --- | --- | --- | --- | --- | --- |
| 360 | / | 通过 | 0 | 1 | 0 |
| 360 | /compatibility/ | 通过 | 0 | 1 | 0 |
| 360 | /providers/lingdongyun/ | 通过 | 0 | 1 | 0 |
| 360 | /clients/clash/ | 通过 | 0 | 1 | 0 |
| 360 | /clients/v2rayn/ | 通过 | 0 | 1 | 0 |
| 360 | /clients/shadowrocket/ | 通过 | 0 | 1 | 0 |
| 360 | /selection/ | 通过 | 0 | 1 | 0 |
| 360 | /pricing/ | 通过 | 0 | 1 | 0 |
| 360 | /releases/ | 通过 | 0 | 1 | 0 |
| 360 | /network/ | 通过 | 0 | 1 | 0 |
| 360 | /ai/ | 通过 | 0 | 1 | 0 |
| 360 | /articles/ | 通过 | 0 | 1 | 0 |
| 360 | /author/kelvin/ | 通过 | 0 | 1 | 0 |
| 360 | /search/?q=clash | 通过 | 0 | 1 | 0 |
| 375 | / | 通过 | 0 | 1 | 0 |
| 375 | /compatibility/ | 通过 | 0 | 1 | 0 |
| 375 | /providers/lingdongyun/ | 通过 | 0 | 1 | 0 |
| 375 | /clients/clash/ | 通过 | 0 | 1 | 0 |
| 375 | /clients/v2rayn/ | 通过 | 0 | 1 | 0 |
| 375 | /clients/shadowrocket/ | 通过 | 0 | 1 | 0 |
| 375 | /selection/ | 通过 | 0 | 1 | 0 |
| 375 | /pricing/ | 通过 | 0 | 1 | 0 |
| 375 | /releases/ | 通过 | 0 | 1 | 0 |
| 375 | /network/ | 通过 | 0 | 1 | 0 |
| 375 | /ai/ | 通过 | 0 | 1 | 0 |
| 375 | /articles/ | 通过 | 0 | 1 | 0 |
| 375 | /author/kelvin/ | 通过 | 0 | 1 | 0 |
| 375 | /search/?q=clash | 通过 | 0 | 1 | 0 |
| 390 | / | 通过 | 0 | 1 | 0 |
| 390 | /compatibility/ | 通过 | 0 | 1 | 0 |
| 390 | /providers/lingdongyun/ | 通过 | 0 | 1 | 0 |
| 390 | /clients/clash/ | 通过 | 0 | 1 | 0 |
| 390 | /clients/v2rayn/ | 通过 | 0 | 1 | 0 |
| 390 | /clients/shadowrocket/ | 通过 | 0 | 1 | 0 |
| 390 | /selection/ | 通过 | 0 | 1 | 0 |
| 390 | /pricing/ | 通过 | 0 | 1 | 0 |
| 390 | /releases/ | 通过 | 0 | 1 | 0 |
| 390 | /network/ | 通过 | 0 | 1 | 0 |
| 390 | /ai/ | 通过 | 0 | 1 | 0 |
| 390 | /articles/ | 通过 | 0 | 1 | 0 |
| 390 | /author/kelvin/ | 通过 | 0 | 1 | 0 |
| 390 | /search/?q=clash | 通过 | 0 | 1 | 0 |
| 430 | / | 通过 | 0 | 1 | 0 |
| 430 | /compatibility/ | 通过 | 0 | 1 | 0 |
| 430 | /providers/lingdongyun/ | 通过 | 0 | 1 | 0 |
| 430 | /clients/clash/ | 通过 | 0 | 1 | 0 |
| 430 | /clients/v2rayn/ | 通过 | 0 | 1 | 0 |
| 430 | /clients/shadowrocket/ | 通过 | 0 | 1 | 0 |
| 430 | /selection/ | 通过 | 0 | 1 | 0 |
| 430 | /pricing/ | 通过 | 0 | 1 | 0 |
| 430 | /releases/ | 通过 | 0 | 1 | 0 |
| 430 | /network/ | 通过 | 0 | 1 | 0 |
| 430 | /ai/ | 通过 | 0 | 1 | 0 |
| 430 | /articles/ | 通过 | 0 | 1 | 0 |
| 430 | /author/kelvin/ | 通过 | 0 | 1 | 0 |
| 430 | /search/?q=clash | 通过 | 0 | 1 | 0 |
| 768 | / | 通过 | 0 | 1 | 0 |
| 768 | /compatibility/ | 通过 | 0 | 1 | 0 |
| 768 | /providers/lingdongyun/ | 通过 | 0 | 1 | 0 |
| 768 | /clients/clash/ | 通过 | 0 | 1 | 0 |
| 768 | /clients/v2rayn/ | 通过 | 0 | 1 | 0 |
| 768 | /clients/shadowrocket/ | 通过 | 0 | 1 | 0 |
| 768 | /selection/ | 通过 | 0 | 1 | 0 |
| 768 | /pricing/ | 通过 | 0 | 1 | 0 |
| 768 | /releases/ | 通过 | 0 | 1 | 0 |
| 768 | /network/ | 通过 | 0 | 1 | 0 |
| 768 | /ai/ | 通过 | 0 | 1 | 0 |
| 768 | /articles/ | 通过 | 0 | 1 | 0 |
| 768 | /author/kelvin/ | 通过 | 0 | 1 | 0 |
| 768 | /search/?q=clash | 通过 | 0 | 1 | 0 |
| 1024 | / | 通过 | 0 | 1 | 0 |
| 1024 | /compatibility/ | 通过 | 0 | 1 | 0 |
| 1024 | /providers/lingdongyun/ | 通过 | 0 | 1 | 0 |
| 1024 | /clients/clash/ | 通过 | 0 | 1 | 0 |
| 1024 | /clients/v2rayn/ | 通过 | 0 | 1 | 0 |
| 1024 | /clients/shadowrocket/ | 通过 | 0 | 1 | 0 |
| 1024 | /selection/ | 通过 | 0 | 1 | 0 |
| 1024 | /pricing/ | 通过 | 0 | 1 | 0 |
| 1024 | /releases/ | 通过 | 0 | 1 | 0 |
| 1024 | /network/ | 通过 | 0 | 1 | 0 |
| 1024 | /ai/ | 通过 | 0 | 1 | 0 |
| 1024 | /articles/ | 通过 | 0 | 1 | 0 |
| 1024 | /author/kelvin/ | 通过 | 0 | 1 | 0 |
| 1024 | /search/?q=clash | 通过 | 0 | 1 | 0 |
| 1280 | / | 通过 | 0 | 1 | 0 |
| 1280 | /compatibility/ | 通过 | 0 | 1 | 0 |
| 1280 | /providers/lingdongyun/ | 通过 | 0 | 1 | 0 |
| 1280 | /clients/clash/ | 通过 | 0 | 1 | 0 |
| 1280 | /clients/v2rayn/ | 通过 | 0 | 1 | 0 |
| 1280 | /clients/shadowrocket/ | 通过 | 0 | 1 | 0 |
| 1280 | /selection/ | 通过 | 0 | 1 | 0 |
| 1280 | /pricing/ | 通过 | 0 | 1 | 0 |
| 1280 | /releases/ | 通过 | 0 | 1 | 0 |
| 1280 | /network/ | 通过 | 0 | 1 | 0 |
| 1280 | /ai/ | 通过 | 0 | 1 | 0 |
| 1280 | /articles/ | 通过 | 0 | 1 | 0 |
| 1280 | /author/kelvin/ | 通过 | 0 | 1 | 0 |
| 1280 | /search/?q=clash | 通过 | 0 | 1 | 0 |
| 1440 | / | 通过 | 0 | 1 | 0 |
| 1440 | /compatibility/ | 通过 | 0 | 1 | 0 |
| 1440 | /providers/lingdongyun/ | 通过 | 0 | 1 | 0 |
| 1440 | /clients/clash/ | 通过 | 0 | 1 | 0 |
| 1440 | /clients/v2rayn/ | 通过 | 0 | 1 | 0 |
| 1440 | /clients/shadowrocket/ | 通过 | 0 | 1 | 0 |
| 1440 | /selection/ | 通过 | 0 | 1 | 0 |
| 1440 | /pricing/ | 通过 | 0 | 1 | 0 |
| 1440 | /releases/ | 通过 | 0 | 1 | 0 |
| 1440 | /network/ | 通过 | 0 | 1 | 0 |
| 1440 | /ai/ | 通过 | 0 | 1 | 0 |
| 1440 | /articles/ | 通过 | 0 | 1 | 0 |
| 1440 | /author/kelvin/ | 通过 | 0 | 1 | 0 |
| 1440 | /search/?q=clash | 通过 | 0 | 1 | 0 |
| 1920 | / | 通过 | 0 | 1 | 0 |
| 1920 | /compatibility/ | 通过 | 0 | 1 | 0 |
| 1920 | /providers/lingdongyun/ | 通过 | 0 | 1 | 0 |
| 1920 | /clients/clash/ | 通过 | 0 | 1 | 0 |
| 1920 | /clients/v2rayn/ | 通过 | 0 | 1 | 0 |
| 1920 | /clients/shadowrocket/ | 通过 | 0 | 1 | 0 |
| 1920 | /selection/ | 通过 | 0 | 1 | 0 |
| 1920 | /pricing/ | 通过 | 0 | 1 | 0 |
| 1920 | /releases/ | 通过 | 0 | 1 | 0 |
| 1920 | /network/ | 通过 | 0 | 1 | 0 |
| 1920 | /ai/ | 通过 | 0 | 1 | 0 |
| 1920 | /articles/ | 通过 | 0 | 1 | 0 |
| 1920 | /author/kelvin/ | 通过 | 0 | 1 | 0 |
| 1920 | /search/?q=clash | 通过 | 0 | 1 | 0 |

截图：.cache/mobile/（360 / 768 / 1440 宽度的首页、兼容性表、Clash 百科、筛选中心）。
