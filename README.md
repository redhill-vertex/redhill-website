# Redhill 官网（纯静态站点）

AI Agent 开发平台公司官网。纯 HTML + CSS + 原生 JavaScript，**无构建步骤、无第三方依赖、无外部 CDN**，可直接部署到 GitHub Pages。

## 目录结构

```
.
├── index.html          首页（Hero、平台介绍 Build/Deploy/Manage、解决方案、流程、功能、适用人群、安全、价格预览、FAQ）
├── pricing.html        价格页（Free / Pro / Team / Enterprise，月付/年付切换，功能对比表，账单 FAQ）
├── about.html          关于我们（使命、产品与服务、价值观、公司信息）
├── contact.html        联系我们（联系方式 + 联系表单）
├── terms.html          服务条款 Terms of Service
├── privacy.html        隐私政策 Privacy Policy
├── refund.html         退款与取消政策 Refund & Cancellation Policy
├── 404.html            404 页面（自包含，GitHub Pages 自动使用）
├── robots.txt
├── .nojekyll           告诉 GitHub Pages 不要用 Jekyll 处理（"从分支部署"方式需要）
├── .github/workflows/deploy-pages.yml   GitHub Actions 自动部署工作流
└── assets/
    ├── css/style.css
    ├── js/main.js
    └── img/logo.svg    Logo（同时用作 favicon）
```

## 本地预览

直接双击 `index.html` 即可打开；或者启动一个本地服务器（更接近线上效果）：

```bash
python3 -m http.server 8080
# 浏览器打开 http://localhost:8080
```

---

## 部署到 GitHub Pages

> 全站使用**相对路径**，因此无论部署在 `https://<用户名>.github.io/<仓库名>/`（项目站点）、`https://<用户名>.github.io/`（用户站点）还是自定义域名下都能正常工作，无需修改任何路径。

### 第 1 步：创建 GitHub 仓库

1. 登录 GitHub，点击右上角 **+ → New repository**。
2. 填写仓库名（例如 `redhill-website`）。
   - 如果想用 `https://<用户名>.github.io/` 根地址访问，仓库名必须是 `<用户名>.github.io`。
3. 可见性选择 **Public**。（私有仓库使用 Pages 需要 GitHub Pro / Team / Enterprise 付费计划。）
4. **不要**勾选 "Add a README"（本地已有文件），点击 **Create repository**。

### 第 2 步：推送代码

在本目录下执行（把 `<用户名>`、`<仓库名>` 换成你自己的）：

```bash
git init -b main
git add .
git commit -m "Initial website"
git remote add origin https://github.com/<用户名>/<仓库名>.git
git push -u origin main
```

如果安装了 GitHub CLI，也可以一条命令完成创建 + 推送：

```bash
git init -b main && git add . && git commit -m "Initial website"
gh repo create <仓库名> --public --source=. --push
```

### 第 3 步：开启 GitHub Pages（二选一）

#### 方式 A（推荐）：GitHub Actions 自动部署

仓库已包含工作流 `.github/workflows/deploy-pages.yml`，每次 push 到 `main` 分支会自动发布。

1. 打开仓库 **Settings → Pages**。
2. 在 **Build and deployment → Source** 下拉框选择 **GitHub Actions**。
3. 触发一次部署：
   - 再 push 一次任意提交；或
   - 打开 **Actions** 标签页 → 左侧选择 **Deploy to GitHub Pages** → **Run workflow**。
4. 等待工作流变绿（通常 1 分钟内），访问地址会显示在 **Settings → Pages** 顶部，以及工作流运行页的 `deploy` 步骤中。

> 工作流只发布网站文件（`*.html`、`assets/`、`robots.txt`），不会把 README 和工作流文件发布出去。

#### 方式 B：从分支直接部署（无需 Actions）

1. 打开仓库 **Settings → Pages**。
2. **Source** 选择 **Deploy from a branch**。
3. **Branch** 选择 `main`，目录选择 `/ (root)`，点击 **Save**。
4. 1–2 分钟后刷新该页面，即可看到访问地址。
5. 使用此方式时，请**删除** `.github/workflows/deploy-pages.yml`，否则该工作流每次 push 都会因 Pages 未配置为 Actions 来源而运行失败。

### 第 4 步：访问网站

- 项目站点：`https://<用户名>.github.io/<仓库名>/`
- 用户站点（仓库名为 `<用户名>.github.io`）：`https://<用户名>.github.io/`

### 第 5 步（可选）：绑定自定义域名

1. **Settings → Pages → Custom domain** 填写域名（如 `www.example.com`），点击 **Save**。
2. 在域名 DNS 服务商处添加解析记录：

   | 域名类型 | 记录类型 | 主机记录 | 记录值 |
   |---|---|---|---|
   | 子域名（推荐，如 `www`） | `CNAME` | `www` | `<用户名>.github.io` |
   | 根域名（如 `example.com`） | `A` | `@` | `185.199.108.153`<br>`185.199.109.153`<br>`185.199.110.153`<br>`185.199.111.153` |
   | 根域名 IPv6（可选） | `AAAA` | `@` | `2606:50c0:8000::153`<br>`2606:50c0:8001::153`<br>`2606:50c0:8002::153`<br>`2606:50c0:8003::153` |

3. DNS 生效后（几分钟到 24 小时），在同一页面勾选 **Enforce HTTPS**。
4. 建议在 GitHub **个人/组织 Settings → Pages** 中对该域名做 **Verify**，防止域名被他人仓库抢占。
5. 说明：使用方式 A（Actions）时，自定义域名只在 Settings 中配置即可，**不需要** `CNAME` 文件；使用方式 B 时，GitHub 会自动在仓库根目录提交一个 `CNAME` 文件，请先 `git pull` 再继续修改。

### 后续更新

修改文件后提交并推送即可，GitHub 会自动重新部署（约 1 分钟生效）：

```bash
git add .
git commit -m "Update pricing"
git push
```

浏览器若仍显示旧内容，按 `Ctrl+F5`（macOS：`Cmd+Shift+R`）强制刷新。

### 常见问题

| 现象 | 原因 / 解决 |
|---|---|
| 页面打开但没有样式 | 检查文件名大小写（GitHub Pages 区分大小写）；不要把资源路径改成以 `/` 开头的绝对路径。 |
| 访问显示 404 | 确认 Pages 已开启、部署已完成；方式 B 需确认选择的是 `main` 分支和 `/ (root)` 目录。 |
| Actions 报错 "Get Pages site failed" | Settings → Pages 的 Source 还没设为 **GitHub Actions**。 |
| 自定义域名 HTTPS 无法勾选 | DNS 尚未生效或证书正在签发，等待一段时间后再试。 |

---

## 公司信息与上线前待办

### 已填入的公司信息

| 内容 | 值 |
|---|---|
| 公司法定名称 | Redhill Vertex Pte. Ltd. |
| UEN（新加坡统一实体编号） | 202652464M |
| 注册地 / 适用法律 | Singapore（服务条款适用新加坡法律；隐私政策按新加坡 PDPA 编写，含 DPO 联系方式） |
| 注册地址 | 60 Paya Lebar Road, #06-28, Paya Lebar Square, Singapore 409051 |
| 品牌名 | Redhill |
| 邮箱域名 | `redhill.top`（hello@ / sales@ / support@ / billing@ / privacy@ / legal@） |
| 收款币种 | SGD（新加坡元） |

> 请确认上述 6 个邮箱地址都已在 `redhill.top` 上实际创建（或设置为转发），否则联系表单和页面上的邮件链接会退信。

### 仍需确认

| 内容 | 当前值 | 所在位置 |
|---|---|---|
| 价格与套餐额度 | S$0 / S$39 / S$79 每席位 / Custom；年付 S$31 / S$63（8 折）；加购 S$15 / 5,000 次运行 | pricing.html、index.html 价格预览 |
| GST | 页面写的是"如适用，会在结账和发票上列明"。若公司已注册 GST，按 IRAS 要求面向公众展示的价格通常需含 GST，请相应调整价格和措辞 | pricing.html 账单 FAQ、terms.html 第 4.4 条 |
| 注册 / 试用按钮链接 | 目前跳转到 `contact.html?topic=signup&plan=...` | 有真实注册页面后替换为产品注册地址 |

修改价格时注意 `pricing.html` 中的 `data-monthly` / `data-annual` 属性（月付/年付切换用）以及 "Billed annually at S$…" 文案要同步更新。

> **法律文本说明**：`terms.html`、`privacy.html`、`refund.html` 为通用模板，请务必由专业律师根据公司注册地和业务实际情况审核修改后再上线。网站中关于加密、SLA、数据不用于训练等描述也请与实际产品能力核对一致。

## 其他说明

- **页眉/页脚**：为保持纯静态（无构建），页眉和页脚直接写在每个页面中。修改导航或页脚时，需要同步修改 7 个页面（index / pricing / about / contact / terms / privacy / refund），可用编辑器的全局替换。
- **联系表单**：纯静态站点没有后端，表单提交时会打开访客的邮件客户端并预填内容（按主题发送到 sales@ / support@ / billing@）。如需在网页内直接提交，可将 `<form>` 接入 Formspree、Getform 等第三方表单服务。
- **URL 参数**：`contact.html?topic=demo`、`contact.html?topic=signup&plan=pro` 等会自动预选表单的主题和套餐。
- **无障碍与动效**：支持键盘操作（Tab 键切换、Esc 关闭菜单）；系统开启"减少动态效果"时自动关闭动画。
