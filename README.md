# Redhill Vertex 官网

纯静态的中英文官网，直接发布 HTML、CSS、原生 JavaScript 和本地资源。运行时无需后端、包管理器、构建工具或外部 CDN。

## 本地预览

在仓库根目录运行以下命令。

```sh
python -m http.server 8080 --bind 127.0.0.1
```

浏览器打开 [首页](http://127.0.0.1:8080/)。用 [中文版](http://127.0.0.1:8080/?lang=zh) 或 [英文版](http://127.0.0.1:8080/?lang=en) 直接查看指定语言。导航栏里的语言按钮会在浏览器本地保存偏好。直接打开 HTML 时，浏览器可能限制字体加载和剪贴板功能。

## 文案审阅

中英文文案集中在 [assets/js/i18n.js](assets/js/i18n.js)。全站共用文案和服务名称排在开头，其余内容按页面和区块排列。每条先列中文 `zh`，再列英文 `en`。

- 修改引号内的纯文本，保留键名和 `{services}`、`{email}` 等占位符。共用文案改一处，引用它的页面都会更新。
- 保存后刷新页面即可预览。服务 ID 和收件邮箱在 [assets/js/config.js](assets/js/config.js)。
- HTML 保留一份英文正文，供脚本加载前和禁用 JavaScript 时使用。两个发布流程都会在发布前从文案文件同步。要在本地同步，运行 `node scripts/sync-copy.mjs`。加上 `--check` 可只检查中英文、占位符和静态正文，无需安装依赖。

## 页面与维护

| 位置 | 内容 |
| --- | --- |
| `index.html` | 首页、产品与服务、团队项目、常见问题 |
| `workspaces.html` | AI SaaS、在线工作空间和云服务的用途及询价入口 |
| `pricing.html` | 项目询价，支持选择多项服务 |
| `contact.html` | 邮件草稿、复制邮件、返回修改服务选择 |
| `about.html` | 公司与研发能力 |
| `terms.html`、`privacy.html`、`refund.html` | 服务、隐私及取消与退款说明 |
| `404.html` | 错误页。更改仓库名或子目录时请核对返回首页的路径 |
| `assets/js/i18n.js` | 全站中英文文案、服务介绍、表单与邮件文案 |
| `assets/js/config.js` | 服务 ID 与主联系邮箱 |
| `assets/js/main.js` | 共用导航及页脚、语言、服务选择和询价交互 |
| `assets/css/style.css` | 布局、主题、移动端和减少动效适配 |
| `assets/img/` | 标志、服务插画和点阵地形图 |
| `assets/fonts/` | Geist 可变字体及 SIL OFL 许可 |

新增文案时，在纯文本元素上写 `data-i18n="home.hero.intro"` 这样的键名。带图标、链接的内容用单独的 `span` 包住文本。翻译属性时，把 `data-i18n-placeholder`、`data-i18n-aria-label` 或 `data-i18n-content` 紧放在对应属性前面。

## 正式发布前核对

- 发布前请确认 `assets/js/config.js` 的收件邮箱。若更换邮箱，也同步更新 `contact.html` 的无脚本备用链接。
- 核对服务介绍、报价流程以及服务、隐私和退款说明，确保中英文文案与实际交付和数据处理安排一致。
- 用 `pricing.html?lang=zh&service=ai&service=cloud` 验证多选、修改服务、切换语言和生成邮件草稿。询价链接只保留语言、服务 ID 和咨询主题。姓名、邮箱和留言由访客选择复制或在邮件客户端中发送。本站没有收款、自动发信或订单后台。

## 部署

### Cloudflare Workers Static Assets

Worker 名称为 `redhill-website`，生产分支为 `main`，根目录为仓库根目录。

| 设置 | 命令 |
| --- | --- |
| Build command | `node scripts/build.mjs` |
| Deploy command | `npx wrangler deploy` |

构建脚本先同步 HTML 英文正文，再重新生成 `dist/`，只复制根目录 HTML、`assets/` 和 `robots.txt`。仅在构建产物中将站内链接和表单目标改为 `/`、`/pricing` 等无后缀路径。Cloudflare 通过 `auto-trailing-slash` 自动将旧的 `.html` 地址重定向到对应页面，缺失页面使用 `404.html`。

本地运行 `node scripts/build.mjs` 后，用 `npx wrangler dev` 检查首页、带查询参数的询价页和不存在的路径。域名绑定在 Cloudflare 控制台管理。

### GitHub Pages

保留现有 GitHub Pages 工作流 `.github/workflows/deploy-pages.yml`。推送到 `main` 或手动运行工作流时，它只发布仓库根目录的 HTML、`assets/` 和 `robots.txt`。资源及站内页面使用相对路径，兼容仓库子路径。
