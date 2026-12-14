import { defineConfig } from 'astro/config';

// NetWiki 2027 · 网络百科
// 全站静态 HTML；规范地址统一为 https、非 www、带尾部斜杠的目录形式。
export default defineConfig({
  site: 'https://netwiki2027.wiki',
  trailingSlash: 'always',
  output: 'static',
  compressHTML: true,
  build: {
    format: 'directory',
    inlineStylesheets: 'always',
  },
  devToolbar: { enabled: false },
});
