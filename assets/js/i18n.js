// Redhill Vertex 官网文案 · 同一条文案先中文 (zh)，再英文 (en)。
// 审阅时只改引号内的文案，保留左侧键名和 {plan} 等占位符。这里写纯文本，无需 HTML。
// 全站共用的名称、按钮和套餐规格在开头。月费数字和收件邮箱见同目录 config.js。

globalThis.REDHILL_I18N = {
  // 01 · 全站通用
  "common.brand": {
    zh: "Redhill Vertex",
    en: "Redhill Vertex"
  },
  "common.company": {
    zh: "Redhill Vertex Pte. Ltd.",
    en: "Redhill Vertex Pte. Ltd."
  },
  "common.tagline": {
    zh: "开发工具与基础设施",
    en: "Developer tools and infrastructure"
  },
  "common.location": {
    zh: "新加坡",
    en: "Singapore"
  },
  "common.timezone": {
    zh: "新加坡 · UTC+8",
    en: "Singapore · UTC+8"
  },
  "common.quote": {
    zh: "获取团队报价",
    en: "Request a team quote"
  },
  "common.skip": {
    zh: "跳到正文",
    en: "Skip to content"
  },

  // 导航与语言切换（切换按钮显示目标语言）
  "nav.workspaces": {
    zh: "工作空间",
    en: "Workspaces"
  },
  "nav.teams": {
    zh: "团队方案",
    en: "For teams"
  },
  "nav.pricing": {
    zh: "价格",
    en: "Pricing"
  },
  "nav.company": {
    zh: "关于我们",
    en: "Company"
  },
  "nav.contact": {
    zh: "联系我们",
    en: "Contact us"
  },
  "nav.contactShort": {
    zh: "联系",
    en: "Contact"
  },
  "nav.main": {
    zh: "主导航",
    en: "Main"
  },
  "nav.menu": {
    zh: "菜单",
    en: "Menu"
  },
  "nav.switchText": {
    zh: "EN",
    en: "中文"
  },
  "nav.switchLabel": {
    zh: "Switch to English",
    en: "切换到中文"
  },

  // 页脚
  "footer.legal": {
    zh: "条款与政策",
    en: "Legal"
  },
  "footer.privacy": {
    zh: "隐私说明",
    en: "Privacy"
  },
  "footer.terms": {
    zh: "服务条款",
    en: "Terms"
  },
  "footer.refund": {
    zh: "取消与退款",
    en: "Refunds"
  },

  // 02 · 套餐名称、规格与计费单位
  "workspaces.local.name": {
    zh: "本地开发",
    en: "Local setup"
  },
  "workspaces.cloud.name": {
    zh: "云端虚拟机",
    en: "Cloud VM"
  },
  "workspaces.mac.name": {
    zh: "独享 Mac",
    en: "Dedicated Mac"
  },
  "plans.local.name": {
    zh: "Basic · 本地开发",
    en: "Basic · Local setup"
  },
  "plans.local.spec": {
    zh: "自有电脑",
    en: "Your own computer"
  },
  "plans.standard.name": {
    zh: "Standard · 云端虚拟机",
    en: "Standard · Cloud VM"
  },
  "plans.standard.spec": {
    zh: "2 vCPU · 8 GB 内存",
    en: "2 vCPUs · 8 GB RAM"
  },
  "plans.pro.name": {
    zh: "Pro · 云端虚拟机",
    en: "Pro · Cloud VM"
  },
  "plans.pro.spec": {
    zh: "4 vCPU · 16 GB 内存",
    en: "4 vCPUs · 16 GB RAM"
  },
  "plans.mac.name": {
    zh: "Max · 独享 Mac",
    en: "Max · Dedicated Mac"
  },
  "plans.mac.spec": {
    zh: "Mac mini M6 · 16 GB 内存 · 256 GB SSD",
    en: "Mac mini M6 · 16 GB RAM · 256 GB SSD"
  },
  "plans.standard.tier": {
    zh: "Standard",
    en: "Standard"
  },
  "plans.pro.tier": {
    zh: "Pro",
    en: "Pro"
  },
  "plans.unit.local": {
    zh: "每人每月",
    en: "per developer per month"
  },
  "plans.unit.cloud": {
    zh: "每台每月",
    en: "per VM per month"
  },
  "plans.unit.mac": {
    zh: "每台每月",
    en: "per Mac per month"
  },
  "plans.per.local": {
    zh: "/ 人",
    en: "per developer"
  },
  "plans.per.cloud": {
    zh: "/ 台",
    en: "per VM"
  },
  "plans.per.mac": {
    zh: "/ 台",
    en: "per Mac"
  },
  "plans.month": {
    zh: "每月",
    en: "/ month"
  },
  "plans.withClaude": {
    zh: "含 Claude 订阅",
    en: "With Claude"
  },

  // 03 · 首页 / index.html
  "home.title": {
    zh: "研发团队的托管开发环境 · Redhill Vertex",
    en: "Managed development environments for teams | Redhill Vertex"
  },
  "home.description": {
    zh: "Redhill Vertex 为团队提供本地开发配置、托管 Linux 虚拟机和独享 Mac mini。每份套餐含 1 个 Claude Team Premium 席位和托管网络代理。",
    en: "Redhill Vertex offers local setups, hosted Linux VMs and dedicated Mac minis. Each bundle includes one Claude Team Premium seat and a managed proxy."
  },

  // 首屏
  "home.hero.line1": {
    zh: "研发团队的",
    en: "Managed dev"
  },
  "home.hero.line2": {
    zh: "托管开发环境",
    en: "environments"
  },
  "home.hero.intro": {
    zh: "我们为团队配置本地 AI 编程工具，也在海外托管 Linux 虚拟机和独享 Mac mini。每份套餐含 1 个 Claude Team Premium 席位和托管网络代理。",
    en: "We set up AI coding tools on your computers and host Linux VMs and dedicated Mac minis. Each bundle includes one Claude Team Premium seat and a managed proxy."
  },
  "home.hero.explore": {
    zh: "对比方案",
    en: "Compare options"
  },
  "home.hero.pricing": {
    zh: "估算月费",
    en: "Estimate costs"
  },

  // 工作空间卡片
  "home.options.heading": {
    zh: "选择开发环境",
    en: "Choose a development environment"
  },
  "home.options.local": {
    zh: "沿用现有电脑和编辑器。我们协助配置命令行和 AI 编程工具，项目工作副本保存在本机。",
    en: "Keep your editor and local working copy. We help configure your command line and AI coding tools."
  },
  "home.options.cloud": {
    zh: "通过 SSH 连接 Linux 虚拟机。日常开发和测试可选 Standard，容器开发和大型项目构建可选 Pro。",
    en: "Connect to Linux over SSH. Choose Standard for everyday coding and tests, or Pro for containers and larger builds."
  },
  "home.options.mac": {
    zh: "远程使用独享的 Mac mini M6，通过 Xcode 构建应用，在 iOS 模拟器中测试。",
    en: "Build apps in Xcode and test them in the iOS Simulator on a dedicated Mac mini M6."
  },

  // 企业服务
  "home.teams.heading": {
    zh: "多种开发环境，一张月度账单",
    en: "One monthly bill for all workspaces"
  },
  "home.teams.intro": {
    zh: "后端工程师用 Linux 虚拟机，iOS 开发者用独享 Mac，其他成员沿用自己的电脑。团队可以按岗位组合方案。",
    en: "Mix Linux VMs for backend engineers, dedicated Macs for iOS developers and local setups for the rest of your team."
  },
  "home.teams.tools": {
    zh: "为同一岗位配置一致的开发工具和运行时",
    en: "Standardize tools and runtimes by role"
  },
  "home.teams.access": {
    zh: "成员入职、转岗或离职时，调整工作空间权限",
    en: "Update access when people join, change roles or leave"
  },
  "home.teams.billing": {
    zh: "按工作空间类型和数量核对月费",
    en: "Check monthly costs by workspace type and quantity"
  },
  "home.teams.cta": {
    zh: "咨询团队方案",
    en: "Discuss a team setup"
  },

  // 常见问题
  "home.faq.label": {
    zh: "常见问题",
    en: "FAQ"
  },
  "home.faq.heading": {
    zh: "工作空间与订阅",
    en: "Workspaces and subscriptions"
  },
  "home.faq.editor.question": {
    zh: "需要更换编辑器吗？",
    en: "Can we keep our current editors?"
  },
  "home.faq.editor.answer": {
    zh: "本地开发可以沿用现有编辑器。连接 Linux 虚拟机时，可使用支持 SSH 远程开发的编辑器或终端。",
    en: "Yes. For local work, keep your editor. For a Linux VM, use an editor with SSH support or connect from a terminal."
  },
  "home.faq.subscription.question": {
    zh: "月费包含 Claude 订阅和网络代理吗？",
    en: "Does the monthly price include Claude and a proxy?"
  },
  "home.faq.subscription.answer": {
    zh: "是的。每份在售套餐的月费已含 1 个 Claude Team Premium 席位和托管网络代理，无需另付工作空间费用。「仅工作空间」目前无货。订阅仅面向符合服务商资格与地区要求的客户提供。",
    en: "Yes. Each available bundle covers the workspace, one Claude Team Premium seat and a managed proxy. The workspace-only option is out of stock. Subscriptions are subject to provider eligibility and regional restrictions."
  },
  "home.faq.code.question": {
    zh: "代码存放在哪里？",
    en: "Where is our code stored?"
  },
  "home.faq.code.answer": {
    zh: "本地开发的工作副本保存在开发者电脑上。远程开发的工作副本保存在新加坡的虚拟机或 Mac 上。代码同步到哪里、哪些内容会发给 AI 服务，取决于仓库和工具设置。",
    en: "Your working copy lives on your computer or on your VM or Mac in Singapore. Your repository and AI tool settings determine where code syncs and what AI services receive."
  },
  "home.faq.mix.question": {
    zh: "团队能在同一份报价中组合不同方案吗？",
    en: "Can we combine workspace types in one quote?"
  },
  "home.faq.mix.answer": {
    zh: "可以。在价格页分别填写本地开发人数、虚拟机和独享 Mac 的台数，即可查看月费合计并获取一份团队报价。",
    en: "Yes. Enter the number of local setups, VMs and dedicated Macs on the pricing page to see the monthly total and request a team quote."
  },

  // 04 · 工作空间 / workspaces.html
  "workspaces.title": {
    zh: "开发环境与配置服务 · Redhill Vertex",
    en: "Development workspaces and setup | Redhill Vertex"
  },
  "workspaces.description": {
    zh: "对比本地开发、托管 Linux 虚拟机和独享 Mac mini，了解我们负责配置哪些工具，以及团队需要管理哪些资源。",
    en: "Compare local setups, managed Linux VMs and dedicated Mac minis. See what we configure and what your team manages."
  },
  "workspaces.heading": {
    zh: "选择开发环境",
    en: "Choose a development environment"
  },
  "workspaces.bundle": {
    zh: "含 Claude Team Premium 席位和托管网络代理",
    en: "Claude Team Premium + managed proxy"
  },
  "workspaces.estimate": {
    zh: "估算月费",
    en: "Estimate costs"
  },

  // 本地开发
  "workspaces.local.caption": {
    zh: "自有电脑",
    en: "Your computer"
  },
  "workspaces.local.intro": {
    zh: "开发和构建都在团队自己的电脑上完成。我们远程协助配置开发工具，团队自行管理操作系统和硬件。",
    en: "Developers write and build code on their own computers. We help set up their tools remotely. Your team manages the hardware and operating system."
  },
  "workspaces.local.tools": {
    zh: "沿用团队的编辑器、终端和插件。",
    en: "Keep your preferred editor, terminal and extensions."
  },
  "workspaces.local.subscription": {
    zh: "我们协助配置 AI 编程工具和命令行环境。",
    en: "We help configure your AI coding tools and command line."
  },
  "workspaces.local.test": {
    zh: "用示例项目测试配置，并提供可复用的配置指南。",
    en: "We test the setup with a sample project and provide a setup guide for your team."
  },
  "workspaces.local.note": {
    zh: "配置支持按开发者人数计费，不含远程主机。",
    en: "Setup support is billed per developer. No remote host is included."
  },

  // 云端虚拟机
  "workspaces.cloud.caption": {
    zh: "托管 Linux",
    en: "Managed Linux"
  },
  "workspaces.cloud.intro": {
    zh: "通过 SSH 连接我们托管的 Linux 虚拟机，在远端构建和测试。项目依赖、代码仓库和业务数据由团队管理。",
    en: "Connect over SSH to build and test on a Linux VM we host. Your team manages project dependencies, repositories and data."
  },
  "workspaces.cloud.setup": {
    zh: "我们安装语言运行时和构建工具，并配置 SSH 密钥访问。",
    en: "We install language runtimes and build tools and set up SSH key access."
  },
  "workspaces.cloud.subscription": {
    zh: "两档套餐均按台计费，每台含 1 个 Claude Team Premium 席位和托管网络代理。",
    en: "Both plans are billed per VM. Each VM comes with one Claude Team Premium seat and a managed proxy."
  },
  "workspaces.cloud.note": {
    zh: "日常编程、脚本和测试可选 Standard。Pro 提供更多 CPU 和内存，适合大型项目构建、容器开发和多服务联调。",
    en: "Choose Standard for coding, scripts and tests. Pro adds CPU and memory for larger builds, containers and concurrent services."
  },

  // 独享 Mac
  "workspaces.mac.intro": {
    zh: "远程连接 Mac mini，使用 Xcode 编译、测试和打包应用。我们配置主机和网络，团队管理项目和构建流程。",
    en: "Connect to your Mac mini remotely to build, test and package apps in Xcode. We set up the Mac and network. Your team manages projects and builds."
  },
  "workspaces.mac.exclusive": {
    zh: "租期内，整台 Mac mini 由团队独享。",
    en: "Your team has exclusive use of the Mac mini throughout the lease."
  },
  "workspaces.mac.compatibility": {
    zh: "交付前共同确认兼容的 macOS 和 Xcode 版本。",
    en: "We confirm compatible macOS and Xcode versions with you before setup."
  },
  "workspaces.mac.accounts": {
    zh: "如需签名或发布应用，团队自行管理 Apple 开发者账号、签名证书和描述文件。",
    en: "If you sign or distribute apps, your team manages the Apple Developer account, signing certificates and provisioning profiles."
  },
  "workspaces.mac.note": {
    zh: "仅限许可范围内的软件开发与测试。预订前需确认硬件库存、交付时间和授权要求。",
    en: "For eligible software development and testing only. We confirm hardware availability, delivery dates and licensing requirements before booking."
  },

  // 团队咨询
  "workspaces.team.heading": {
    zh: "为团队组合开发环境",
    en: "Combine workspaces for your team"
  },
  "workspaces.team.intro": {
    zh: "告诉我们各岗位的人数和开发工具，我们会据此提供配置建议和报价。",
    en: "Share your headcount and tools by role so we can recommend a setup and prepare a quote."
  },
  "workspaces.team.cta": {
    zh: "咨询团队方案",
    en: "Discuss a team setup"
  },

  // 05 · 价格 / pricing.html
  "pricing.title": {
    zh: "工作空间价格与团队月费估算 · Redhill Vertex",
    en: "Workspace pricing and team estimates | Redhill Vertex"
  },
  "pricing.description": {
    zh: "按开发人数、虚拟机和独享 Mac 的台数估算团队月费。含 Claude Team Premium 订阅和托管网络代理的套餐以人民币（CNY）计价。",
    en: "Estimate monthly team costs in Chinese yuan (CNY) for local setups, Linux VMs and dedicated Macs with Claude Team Premium and a managed proxy."
  },
  "pricing.heading": {
    zh: "估算团队月费",
    en: "Estimate your team’s monthly costs"
  },
  "pricing.packageLabel": {
    zh: "套餐类型",
    en: "Plan type"
  },
  "pricing.workspaceOnly": {
    zh: "仅工作空间",
    en: "Workspace only"
  },
  "pricing.outOfStock": {
    zh: "无货",
    en: "Out of stock"
  },
  "pricing.unavailable": {
    zh: "「仅工作空间」目前无货，原链接中的配置未载入。",
    en: "Workspace only is out of stock. Your previous selection hasn’t been loaded."
  },
  "pricing.reselect": {
    zh: "重新选择套餐",
    en: "Choose a new plan"
  },
  "pricing.bundleInfo": {
    zh: "选择各套餐的数量，查看月费明细。每份套餐含 1 个 Claude Team Premium 席位和托管网络代理。",
    en: "Select a quantity for each plan to see your monthly breakdown. Each bundle includes one Claude Team Premium seat and a managed proxy."
  },
  "pricing.workspaceInfo": {
    zh: "仅含工作空间和配置支持，不含订阅和网络代理。",
    en: "Workspace and setup support only. No subscription or proxy is included."
  },

  // 数量与月费估算（套餐摘要也用于询价邮件）
  "pricing.remove": {
    zh: "减少 {plan}",
    en: "Remove {plan}"
  },
  "pricing.quantity": {
    zh: "{plan} 数量",
    en: "{plan} quantity"
  },
  "pricing.add": {
    zh: "增加 {plan}",
    en: "Add {plan}"
  },
  "pricing.disclaimer": {
    zh: "以上为人民币（CNY）税前月费估算。订阅资格、地区可用性、设备库存、结算币种及最终金额以书面报价为准。独享 Mac 仅限许可范围内的软件开发与测试。",
    en: "Monthly estimates are in Chinese yuan (CNY) before tax. We confirm subscription eligibility, regional availability, hardware availability, billing currency and final pricing in writing. Dedicated Macs are for permitted software development and testing only."
  },
  "pricing.workspaceDisclaimer": {
    zh: "工作空间单独计费，以上为新加坡元（SGD）税前月费估算。设备库存、结算币种及最终金额以书面报价为准。",
    en: "Workspace-only estimates are in Singapore dollars (SGD) per month before tax. The written quote confirms availability, billing currency and the final amount."
  },
  "pricing.compare": {
    zh: "对比工作空间",
    en: "Compare workspaces"
  },
  "pricing.estimate": {
    zh: "月费估算",
    en: "Monthly estimate"
  },
  "pricing.summary.bundle": {
    zh: "每份含 1 个 Claude Team Premium 席位和托管网络代理",
    en: "One Claude Team Premium seat and a managed proxy per workspace"
  },
  "pricing.summary.workspace": {
    zh: "仅工作空间 · 不含订阅和网络代理",
    en: "Workspace only · No subscription or proxy"
  },
  "pricing.summary.empty": {
    zh: "选择数量后即可查看月费明细。",
    en: "Enter quantities to see your monthly breakdown."
  },
  "pricing.ask": {
    zh: "咨询价格",
    en: "Ask about pricing"
  },
  "pricing.review": {
    zh: "询价不会创建订单、预留设备或产生费用。",
    en: "Requesting a quote does not place an order, reserve hardware or start billing."
  },

  // 企业方案
  "pricing.team.heading": {
    zh: "定制配置与分批部署",
    en: "Custom setups and phased rollouts"
  },
  "pricing.team.intro": {
    zh: "如需更高配置或分批开通，请在询价时说明团队人数、开发任务和预计启用时间。",
    en: "For custom configurations or a phased rollout, include your team size, workloads and target start date in your request."
  },
  "pricing.team.cta": {
    zh: "咨询定制方案",
    en: "Request a custom quote"
  },

  // 未启用 JavaScript 时的提示
  "pricing.noScript": {
    zh: "请启用 JavaScript 估算月费，或",
    en: "Enable JavaScript to estimate costs or"
  },
  "pricing.noScriptContact": {
    zh: "通过邮件询价",
    en: "email us for a quote"
  },

  // 06 · 关于我们 / about.html
  "about.title": {
    zh: "关于我们 · Redhill Vertex",
    en: "Company | Redhill Vertex"
  },
  "about.description": {
    zh: "了解 Redhill Vertex 如何为研发团队配置开发工具、托管构建环境，并用示例项目验证配置。",
    en: "See how Redhill Vertex sets up development tools, hosts build environments and verifies each setup with a sample project."
  },
  "about.intro": {
    zh: "我们为研发团队配置本地开发工具，并托管用于远程构建和测试的 Linux 虚拟机和 Mac mini。",
    en: "We configure local development tools for software teams and host Linux VMs and Mac minis for remote builds and tests."
  },
  "about.cta": {
    zh: "联系我们",
    en: "Contact us"
  },

  // 我们的工作
  "about.work.label": {
    zh: "服务方式",
    en: "How we work"
  },
  "about.work.heading": {
    zh: "从一次项目构建开始",
    en: "Start with a sample build"
  },
  "about.work.setup": {
    zh: "同一个项目，换台电脑就可能因为运行时或编译器版本不同而构建失败。我们先与团队确认项目依赖，确定哪些工具装在本地，哪些任务在远端运行。",
    en: "A change in compiler or runtime version can break a build on a new machine. We review your dependencies and decide with you which tools to run locally and which tasks to move to a remote host."
  },
  "about.work.test": {
    zh: "我们用示例项目验证配置，记录工具版本和安装步骤，方便新成员复用。后续支持和人员交接范围在开通前约定。",
    en: "We test a sample build and document tool versions and setup steps for new team members. We agree on support and handovers before setup."
  },
  "about.work.research": {
    zh: "我们也在开发客户端配置工具和 AI Agent 调度工具，自动完成重复配置和任务分派。",
    en: "We also build tools to automate client setup and assign tasks to AI agents."
  },
  "about.work.explore": {
    zh: "查看工作空间",
    en: "Explore workspaces"
  },

  // 07 · 联系我们 / contact.html
  "contact.title": {
    zh: "联系与询价 · Redhill Vertex",
    en: "Contact and quotes | Redhill Vertex"
  },
  "contact.description": {
    zh: "联系 Redhill Vertex 获取团队报价、讨论部署计划或咨询现有工作空间的技术支持。",
    en: "Contact Redhill Vertex for a team quote, deployment planning or help with an existing workspace."
  },
  "contact.heading": {
    zh: "联系与询价",
    en: "Contact our team"
  },
  "contact.intro": {
    zh: "如需报价，请说明团队使用的开发工具、所需工作空间的类型和数量，以及计划启用时间。",
    en: "For a quote, tell us which tools you use, how many workspaces of each type you need and when you’d like to start."
  },
  "contact.copy": {
    zh: "复制",
    en: "Copy"
  },

  // 表单与咨询主题
  "contact.form.heading": {
    zh: "撰写咨询邮件",
    en: "Prepare an inquiry"
  },
  "contact.form.name": {
    zh: "姓名",
    en: "Your name"
  },
  "contact.form.email": {
    zh: "工作邮箱",
    en: "Work email"
  },
  "contact.form.topic": {
    zh: "咨询主题",
    en: "Topic"
  },
  "contact.topic.quote": {
    zh: "工作空间询价",
    en: "Workspace quote"
  },
  "contact.topic.team": {
    zh: "团队部署",
    en: "Team rollout"
  },
  "contact.topic.support": {
    zh: "工作空间技术支持",
    en: "Workspace support"
  },
  "contact.topic.general": {
    zh: "其他咨询",
    en: "General inquiry"
  },
  "contact.form.message": {
    zh: "留言",
    en: "Message"
  },
  "contact.form.placeholder": {
    zh: "例如，后端团队使用 Node.js 和 Docker，iOS 项目需要 Xcode，计划下月初启用。",
    en: "For example, our backend team uses Node.js and Docker. We also need Xcode for iOS builds. We plan to start next month."
  },
  "contact.form.note": {
    zh: "表单不会自动发送。请在邮件应用中核对后发送，或复制内容自行发信。请勿填写密码、私钥或 API 密钥。",
    en: "Review and send the draft in your email app, or copy the message and send it yourself. Leave out passwords, private keys and API keys."
  },
  "contact.form.open": {
    zh: "打开邮件草稿",
    en: "Open email draft"
  },
  "contact.form.copy": {
    zh: "复制邮件内容",
    en: "Copy message"
  },
  "contact.form.manualLabel": {
    zh: "邮件内容",
    en: "Email text"
  },

  // 报价、邮件草稿与操作反馈
  "contact.edit": {
    zh: "修改配置",
    en: "Edit selection"
  },
  "contact.draft.subject": {
    zh: "[{brand}] {topic}",
    en: "[{brand}] {topic}"
  },
  "contact.draft.currency": {
    zh: "税前月费估算（{currency}）",
    en: "Estimated monthly costs before tax ({currency})"
  },
  "contact.draft.total": {
    zh: "月费估算 {amount}",
    en: "Monthly estimate {amount}"
  },
  "contact.copied": {
    zh: "已复制到剪贴板。",
    en: "Copied to clipboard."
  },
  "contact.manual": {
    zh: "无法自动复制，请手动选择并复制。",
    en: "Select and copy the text manually."
  },
  "contact.mailFallback": {
    zh: "若邮件应用未打开，请复制邮件内容并发送至 {email}。",
    en: "If your email app didn’t open, copy the message and send it to {email}."
  },

  // 08 · 政策页共用联系方式
  "legal.contactLink": {
    zh: "前往联系页面",
    en: "Go to contact page"
  },
  "legal.contact": {
    zh: "联系方式",
    en: "Contact"
  },

  // 服务条款 / terms.html
  "terms.title": {
    zh: "服务条款 · Redhill Vertex",
    en: "Service terms | Redhill Vertex"
  },
  "terms.description": {
    zh: "了解 Redhill Vertex 的报价、工作空间开通、软件授权及项目访问条款。",
    en: "Read the terms for Redhill Vertex quotes, workspace setup, software licensing and project access."
  },
  "terms.heading": {
    zh: "服务条款",
    en: "Service terms"
  },
  "terms.orders.heading": {
    zh: "估价与订单",
    en: "Estimates and orders"
  },
  "terms.orders.body": {
    zh: "网站显示的是税前月费估算。含订阅套餐以人民币（CNY）计价，结算币种和最终金额以书面报价为准。估算费用或提交询价不会创建订单、预留设备或产生费用。",
    en: "Prices are monthly estimates before tax. Bundles with a subscription are priced in Chinese yuan (CNY). The written quote confirms the billing currency and final amount. Estimating costs or requesting a quote does not place an order, reserve hardware or start billing."
  },
  "terms.confirmation.heading": {
    zh: "开通与服务范围",
    en: "Setup and service scope"
  },
  "terms.confirmation.body": {
    zh: "开通前，双方书面确认配置、起算日期、费用、支持范围和服务终止时的交接安排。具体权利义务以双方确认的服务协议为准。",
    en: "Before setup, both parties confirm the configuration, start date, fees, support and end-of-service handover in writing. The agreed service contract governs each order."
  },
  "terms.software.heading": {
    zh: "账号与软件授权",
    en: "Accounts and licensing"
  },
  "terms.software.body": {
    zh: "请仅使用已获授权的账号和软件。第三方订阅、超额用量收费、软件许可和可用地区以相应服务商的规定为准。独享 Mac 仅限许可范围内的软件开发与测试。",
    en: "Use only authorized accounts and licensed software. Each provider sets its own subscription terms, overage charges, licensing rules and regional availability. Dedicated Macs are for permitted software development and testing only."
  },
  "terms.access.heading": {
    zh: "访问权限与备份",
    en: "Access and backups"
  },
  "terms.access.body": {
    zh: "请妥善保管凭证。开通前，双方需书面确认授权人员、数据备份与恢复方式，以及权限回收流程。请勿在询价邮件中发送密码或密钥。",
    en: "Keep credentials private. Before setup, confirm in writing who has access, how to back up and restore data, and how to revoke access. Keep passwords and keys out of inquiry emails."
  },

  // 网站隐私说明 / privacy.html
  "privacy.title": {
    zh: "网站隐私说明 · Redhill Vertex",
    en: "Website privacy | Redhill Vertex"
  },
  "privacy.description": {
    zh: "了解 Redhill Vertex 官网如何处理访问信息、语言偏好、月费估算和邮件咨询。",
    en: "How Redhill Vertex handles website visits, language preferences, cost estimates and email inquiries."
  },
  "privacy.heading": {
    zh: "网站隐私说明",
    en: "Website privacy"
  },
  "privacy.visit.heading": {
    zh: "网站访问",
    en: "Website visits"
  },
  "privacy.visit.body": {
    zh: "本站提供静态页面、字体和插图，未嵌入广告追踪脚本。托管服务商在响应访问请求时，可能会处理 IP 地址等连接信息。",
    en: "This site serves static pages, fonts and images without advertising trackers. Our hosting provider may process connection details such as IP addresses when serving these files."
  },
  "privacy.preferences.heading": {
    zh: "语言与月费估算",
    en: "Language and estimates"
  },
  "privacy.preferences.body": {
    zh: "浏览器允许时，本站会在本地保存语言偏好。月费在浏览器内计算。语言、套餐、工作空间数量和咨询主题可能出现在网址、浏览历史或分享链接中。",
    en: "Your browser calculates estimates and, when permitted, saves your language preference. The URL, browsing history and shared links may show your language, plan, quantities and inquiry topic."
  },
  "privacy.inquiry.heading": {
    zh: "邮件咨询",
    en: "Email inquiries"
  },
  "privacy.inquiry.body": {
    zh: "联系表单在本机生成邮件草稿或复制文本，不会直接提交信息。发送邮件后，我们才会收到姓名、工作邮箱和留言，仅用于回复咨询、提供报价及后续沟通。",
    en: "The form prepares a draft or copies text locally. We receive your name, work email and message only when you send the email. We use them only for replies, quotes and follow-up."
  },
  "privacy.workspace.heading": {
    zh: "工作空间数据",
    en: "Workspace data"
  },
  "privacy.workspace.body": {
    zh: "本说明仅适用于官网。将代码或业务数据传入托管工作空间前，请与我们书面确认访问权限、存储位置、备份策略及服务终止后的数据删除安排。",
    en: "This notice covers the public website only. Before transferring code or business data to a hosted workspace, confirm access, storage location, backups and deletion arrangements with us in writing."
  },

  // 取消与退款 / refund.html
  "refund.title": {
    zh: "取消与退款 · Redhill Vertex",
    en: "Cancellations and refunds | Redhill Vertex"
  },
  "refund.description": {
    zh: "了解如何变更或取消工作空间订单、确认退款条件，以及在关闭前导出文件。",
    en: "How to change or cancel a workspace order, check refund terms and export your files before closing a workspace."
  },
  "refund.heading": {
    zh: "取消与退款",
    en: "Cancellations and refunds"
  },
  "refund.before.heading": {
    zh: "订单确认前",
    en: "Before confirmation"
  },
  "refund.before.body": {
    zh: "双方书面确认订单前，可随时调整配置或停止询价。网站的估价工具和联系表单均不收款。",
    en: "You can revise your estimate or stop an inquiry at any time before written confirmation. Neither the calculator nor the contact form takes payment."
  },
  "refund.after.heading": {
    zh: "订单确认后",
    en: "After confirmation"
  },
  "refund.after.body": {
    zh: "服务期限、续费方式、取消通知期和退款条件以双方书面确认的报价单或服务协议为准。预留独享 Mac 等硬件前，请先核对相关条款。",
    en: "Your confirmed quote or service agreement sets the service period, renewal terms, cancellation notice and refund eligibility. Review these terms before reserving hardware such as a dedicated Mac."
  },
  "refund.change.heading": {
    zh: "申请变更或取消",
    en: "Changes and cancellations"
  },
  "refund.change.body": {
    zh: "请用订单关联邮箱发信，注明订单编号、涉及的工作空间和期望生效日期。我们核实后会书面回复。请勿发送银行卡信息或密码。",
    en: "Email us from the address on your order. Include the order reference, affected workspaces and requested date. We’ll confirm the outcome in writing. Do not send card details or passwords."
  },
  "refund.files.heading": {
    zh: "关闭前导出文件",
    en: "Exporting your files"
  },
  "refund.files.body": {
    zh: "归还设备或关闭工作空间前，请导出所需代码和文件，并与我们书面确认停机和数据删除时间。",
    en: "Before returning hardware or closing a workspace, export the files you need and confirm shutdown and data deletion dates with us in writing."
  },

  // 09 · 未找到页面 / 404.html
  "notFound.title": {
    zh: "未找到页面 · Redhill Vertex",
    en: "Page not found | Redhill Vertex"
  },
  "notFound.heading": {
    zh: "未找到该页面",
    en: "Page not found"
  },
  "notFound.back": {
    zh: "返回网站首页",
    en: "Back to home page"
  }
};
