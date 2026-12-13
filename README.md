# Redhill Vertex 官网

纯静态的中英文官网，直接发布 HTML、CSS、原生 JavaScript 和本地资源。运行时无需后端、包管理器、构建工具或外部 CDN。

## 本地预览

在仓库根目录运行以下命令。

```sh
python -m http.server 8080 --bind 127.0.0.1
```

浏览器打开 [首页](http://127.0.0.1:8080/)。用 [中文版](http://127.0.0.1:8080/?lang=zh) 或 [英文版](http://127.0.0.1:8080/?lang=en) 直接查看指定语言。导航栏里的语言按钮会在浏览器本地保存偏好。直接打开 HTML 时，浏览器可能限制字体加载和剪贴板功能。

## 页面与维护

| 位置 | 内容 |
| --- | --- |
| `index.html` | 首页、三种工作空间、企业团队服务、常见问题 |
| `workspaces.html` | 本地、Linux VM 和独享 Mac 的用途、规格与估价入口 |
| `pricing.html` | 可组合的月费估算，支持从链接恢复数量 |
| `contact.html` | 邮件草稿、复制邮件、返回修改配置 |
| `about.html` | 公司与研发能力 |
| `terms.html`、`privacy.html`、`refund.html` | 服务、隐私及取消与退款说明 |
| `404.html` | 自包含错误页。更改仓库名或子目录时请核对返回首页的路径 |
| `assets/js/config.js` | 报价与主联系邮箱 |
| `assets/js/main.js` | 共用导航及页脚、语言、报价和询价交互 |
| `assets/css/style.css` | 布局、主题、移动端和减少动效适配 |
| `assets/img/` | 标志、工作空间插画和点阵地形图 |
| `assets/fonts/` | Geist 可变字体及 SIL OFL 许可 |

默认英文正文在 HTML 中，中文译文写在对应元素的 `data-zh` 属性中。翻译只替换纯文本，带图标、链接等子元素的内容需单独包一层文本元素。导航和价格组件由脚本渲染。

## 正式发布前核对

- `assets/js/config.js` 当前使用示例新币月价和待确认的邮箱。若更换邮箱，也同步更新 `contact.html` 的无脚本备用链接。
- 价格页默认显示含 Claude Team Premium 席位和托管网络代理的套餐。改价时在 `assets/js/config.js` 的 `plans` 中编辑 `bundle`（含订阅套餐月费总价）和 `workspace`（仅工作空间月费），两者不会相加。规格由 `spec` 与 `specZh` 提供。
- 正式报价前核对订阅授权、客户与地区资格、网络服务、硬件库存和租赁条件。当前套餐为估价演示，未接入订阅交付。
- 服务、隐私和退款说明为网站草稿，请按实际流程、合同和数据处理安排审核中英文文案。
- 用 `pricing.html?package=bundle&local=1&standard=1&pro=1&mac=2` 验证报价与询价单一致。将 `package` 换成 `workspace` 可检查基础报价。单项数量范围为 0 到 99。链接只记录套餐、数量、咨询主题和语言等信息。姓名、邮箱和留言由访客选择复制或在邮件客户端中发送。本站没有收款、自动发信或订单后台。

## 部署

保留现有 GitHub Pages 工作流 `.github/workflows/deploy-pages.yml`。推送到 `main` 或手动运行工作流时，它只发布仓库根目录的 HTML、`assets/` 和 `robots.txt`。资源及站内页面使用相对路径，兼容仓库子路径。
