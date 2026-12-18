# my-wiki

VitePress 个人 Wiki 站，托管在 Cloudflare Pages。
线上：https://yiciyuantongxun-wiki.pages.dev

## 命令
- 本地预览：`npm run docs:dev`
- 构建：`npm run docs:build`（输出 `docs/.vitepress/dist`，Cloudflare 会自动跑）
- 新增页面后同步更新 `docs/.vitepress/config.mjs` 里的 sidebar

## 约定
- 全部 UTF-8，中文内容，站点语言 zh-CN
- 内容在 `docs/*.md`，配置在 `docs/.vitepress/config.mjs`
- 主题定制走 `docs/.vitepress/theme/`（CSS 或 Vue 组件）

## 不要做
- 别整份重写 package.json（用 npm 命令改，否则会丢依赖）
- 别提交 node_modules、.vitepress/cache、.vitepress/dist
- 别直接推 main：开分支改，提 PR 我来 review