# fushi.moe — 给 AI 助手的约定

站点结构、构建与验证见 README.md；这里只写协作规则。

## 常见问题（faq/）

- **每篇文章必须有站点全部 17 种语言**：简体原文 `faq/<slug>.md`、英文 `faq/<slug>.en.md`（`lang: en`，对着原文写）、
  繁体 `faq/<slug>.zh-HK.md`（`lang: zh-HK`，由 `npm run faq:zh-hk` 从简体机器转换生成，**不要手改**），以及其余 14 种
  `faq/<slug>.<lang>.md`（ja / ko / de / es / fr / it / nl / pt-BR / ru / tr / vi / th / id / ar，从英文版翻译）。
  缺任何一种都不算完成；`tool/lang-routes.test.mjs` 会因缺文件、繁体版过期或链接用错语言路由而失败。
- 各语言版和原文的 `order` / `date` / `draft` 保持一致；`category` 用各自语言，同一个中文分组在每种语言里必须始终是同一个译名
  （照抄同分组现有文章的译名；新分组要在 17 种语言里各定一次）。
- 站内链接：`/faq/<slug>` → `/faq/<slug>.<lang>`；下载 / 沉浸页走该语言的路由——英文 `/download`、`/immersion`，其余
  `/<前缀>/download`（前缀见 `.vitepress/theme/lang-routes.mjs` 的 `PREFIX`，如 `/ja`、`/pt-br`）。
- App 的界面名称（设置项、按钮）在各语言里照抄 Fushi 仓库对应语言的字符串表 `fushi/lib/i18n/strings_<lang>.i18n.json`。
- 流程：写简体 → 写英文 → 从英文译出其余 14 种 → 跑 `npm run faq:zh-hk` → 跑单测。
- 改了中文原文的事实性内容（步骤、设置项名、支持情况）时，英文与其余 14 种同步改、繁体重新生成；纯措辞润色可以只改简体，繁体仍要重新生成。
- 文章 frontmatter 的字段、`title` 就是问题本身、正文不写一级标题——见 README「常见问题」和 `faq/free.md` 里的样板注释。
- 写 Fushi 功能时以 [hajisensai/Fushi](https://github.com/hajisensai/Fushi) 仓库的字符串表（`fushi/lib/i18n/strings_zh-CN.i18n.json`）
  和 `docs/specs`、`docs/bugs` 为准，设置项名称照抄，不臆测。
- 不写盗版资源的获取渠道；网络代理相关内容不写。

## 改动范围

- 只在被要求时改常见问题之外的页面（首页 `public/index.html`、下载页、沉浸页）。
- 不主动提交、不推送；PR 由用户决定。

## 验证

- `node --test tool/lang-routes.test.mjs` 必过；改了页壳 / 侧栏 / 样式还要 `npm run docs:build` 后跑 `node tool/verify-faq.mjs`
  （本机 Chrome 不开 CDP 端口时 `FUSHI_BROWSER` 指向 Edge）。
