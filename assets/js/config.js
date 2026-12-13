// Monthly estimates before tax. Each price covers the entire selected offer.
window.REDHILL = {
  email: "hello@redhill.top",
  offers: {
    bundle: { currency: "CNY", available: true },
    workspace: { currency: "SGD", available: false }
  },
  // A bundle includes one Claude Team Premium seat and a managed proxy.
  plans: [
    { id: "local", type: "local", bundle: 1699, workspace: 49 },
    { id: "standard", type: "cloud", bundle: 1799, workspace: 129 },
    { id: "pro", type: "cloud", bundle: 1999, workspace: 199 },
    { id: "mac", type: "mac", bundle: 2399, workspace: 249 }
  ]
};
