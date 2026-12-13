// Indicative monthly prices in SGD. Confirm contact details and pricing before launch.
window.REDHILL = {
  email: "hello@redhill.top",
  // Both amounts are full monthly totals. bundle includes one Claude Team Premium seat and proxy service.
  plans: [
    { id: "local", type: "local", name: "Local setup", zh: "本地开发",
      bundle: 330, workspace: 49, spec: "Your computer · Per developer", specZh: "自有电脑 · 按开发者计费" },
    { id: "standard", type: "cloud", name: "Cloud VM", zh: "云端虚拟机",
      bundle: 360, workspace: 129, spec: "2 vCPU · 8 GB RAM", specZh: "2 核 · 8 GB 内存" },
    { id: "pro", type: "cloud", name: "Cloud VM Pro", zh: "云端虚拟机 Pro",
      bundle: 388, workspace: 199, spec: "4 vCPU · 16 GB RAM", specZh: "4 核 · 16 GB 内存" },
    { id: "mac", type: "mac", name: "Dedicated Mac", zh: "独享 Mac",
      bundle: 459, workspace: 249, spec: "Mac mini M6 · 16 GB RAM · 256 GB SSD", specZh: "Mac mini M6 · 16 GB 内存 · 256 GB SSD" }
  ]
};
