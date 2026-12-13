# Redhill Vertex 官网

纯静态的中英文官网，直接发布 HTML、CSS、原生 JavaScript 和本地资源。运行时无需后端、包管理器、构建工具或外部 CDN。

## 本地预览

在仓库根目录运行以下命令。

```sh
python -m http.server 8080 --bind 127.0.0.1
```

浏览器打开 [首页](http://127.0.0.1:8080/)。用 [中文版](http://127.0.0.1:8080/?lang=zh) 或 [英文版](http://127.0.0.1:8080/?lang=en) 直接查看指定语言。导航栏里的语言按钮会在浏览器本地保存偏好。直接打开 HTML 时，浏览器可能限制字体加载和剪贴板功能。

## 文案审阅

中英文文案集中在 [assets/js/i18n.js](assets/js/i18n.js)。全站共用文案和套餐规格排在开头，其余内容按页面和区块排列。每条先列中文 `zh`，再列英文 `en`。

- 修改引号内的纯文本，保留键名和 `{plan}`、`{amount}` 等占位符。共用文案改一处，引用它的页面都会更新。
- 保存后刷新页面即可预览。价格数字和收件邮箱在 [assets/js/config.js](assets/js/config.js)。
- HTML 保留一份英文正文，供脚本加载前和禁用 JavaScript 时使用。GitHub Pages 发布前自动从文案文件同步。要在本地同步，运行 `node scripts/sync-copy.mjs`。加上 `--check` 可只检查中英文、占位符和静态正文，无需安装依赖。

## 页面与维护

| 位置 | 内容 |
| --- | --- |
| `index.html` | 首页、三种工作空间、企业团队服务、常见问题 |
| `workspaces.html` | 本地、Linux VM 和独享 Mac 的用途、规格与估价入口 |
| `pricing.html` | 可组合的月费估算，支持从链接恢复数量 |
| `contact.html` | 邮件草稿、复制邮件、返回修改配置 |
| `about.html` | 公司与研发能力 |
| `terms.html`、`privacy.html`、`refund.html` | 服务、隐私及取消与退款说明 |
| `404.html` | 错误页。更改仓库名或子目录时请核对返回首页的路径 |
| `assets/js/i18n.js` | 全站中英文文案、套餐名称和规格、表单与邮件文案 |
| `assets/js/config.js` | 报价与主联系邮箱 |
| `assets/js/main.js` | 共用导航及页脚、语言、报价和询价交互 |
| `assets/css/style.css` | 布局、主题、移动端和减少动效适配 |
| `assets/img/` | 标志、工作空间插画和点阵地形图 |
| `assets/fonts/` | Geist 可变字体及 SIL OFL 许可 |

新增文案时，在纯文本元素上写 `data-i18n="home.hero.intro"` 这样的键名。带图标、链接的内容用单独的 `span` 包住文本。翻译属性时，把 `data-i18n-placeholder`、`data-i18n-aria-label` 或 `data-i18n-content` 紧放在对应属性前面。

## 正式发布前核对

- 发布前请确认 `assets/js/config.js` 的收件邮箱。若更换邮箱，也同步更新 `contact.html` 的无脚本备用链接。
- 价格在 `assets/js/config.js` 维护。`plans[].bundle` 是含 Claude Team Premium 席位和托管代理的完整人民币月价，按人数或设备台数计费，不再加工作空间费。`plans[].workspace` 保留原新币月价。币种和库存状态见 `offers`。「仅工作空间」当前无货，旧链接不载入数量，以免将原来的新币报价转换为人民币套餐。规格和计价单位见 `assets/js/i18n.js`。
- 正式报价前核对订阅授权、客户与地区资格、网络服务、硬件库存和租赁条件。当前套餐为估价演示，未接入订阅交付。
- 服务、隐私和退款说明为网站草稿，请按实际流程、合同和数据处理安排审核中英文文案。
- 用 `pricing.html?package=bundle&local=1&standard=1&pro=1&mac=1` 验证四档合计 ¥7,896，核对价格页、询价单及邮件草稿。将 `package` 换成 `workspace` 应提示无货且不生成原报价。单项数量范围为 0 到 99。链接只记录套餐、数量、咨询主题和语言等信息。姓名、邮箱和留言由访客选择复制或在邮件客户端中发送。本站没有收款、自动发信或订单后台。

## 部署

保留现有 GitHub Pages 工作流 `.github/workflows/deploy-pages.yml`。推送到 `main` 或手动运行工作流时，它只发布仓库根目录的 HTML、`assets/` 和 `robots.txt`。资源及站内页面使用相对路径，兼容仓库子路径。
