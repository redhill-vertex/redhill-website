(() => {
  "use strict";
  const { email, plans } = window.REDHILL;
  const query = new URLSearchParams(location.search);
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => Array.from(document.querySelectorAll(selector));
  const preference = "rh-language";
  let lang = query.get("lang");
  try {
    if (!lang) lang = localStorage.getItem(preference);
  } catch { /* Language can still be selected via the URL. */ }
  // Keep the original English alongside the Chinese copy for in-place switching.
  const translations = $$("[data-zh]").map(el => [el, el.textContent]);
  const placeholders = $$("[data-placeholder-zh]").map(el => [el, el.placeholder]);
  const quantities = Object.fromEntries(plans.map(({ id }) => [id, count(query.get(id))]));
  let offer = query.get("package") === "workspace" ? "workspace" : "bundle";
  function count(value) {
    return Math.min(99, Math.max(0, Math.floor(Number(value) || 0)));
  }
  let controller;
  function render() {
    if (controller) controller.abort();
    controller = new AbortController();
    const {signal} = controller;
    const listen = (el, event, handler) => el.addEventListener(event, handler, {signal});
    const zh = lang === "zh";
    const t = (en, cn) => zh ? cn : en;
    const icon = name => `<svg class="icon" aria-hidden="true"><use href="#icon-${name}"></use></svg>`;
    const brand = '<a href="index.html" class="brand"><img src="assets/img/logo.svg" alt="" width="44" height="36">Redhill Vertex</a>';
    const links = plans.filter(plan => plan.id !== "pro").map(plan => [plan.type, plan.name, plan.zh]);
    const workspaceLinks = (icons) => links.map(([id, en, cn]) =>
      `<a href="workspaces.html#${id}">${icons ? icon(id) : ""}${t(en, cn)}</a>`).join("");
    const contact = t("Contact us", "联系我们");
    const teams = t("For teams", "企业服务");
    const company = t("Company", "关于我们");
    const pricing = t("Pricing", "价格");
    const spaces = t("Workspaces", "工作空间");
    const home = location.pathname.endsWith("/") || location.pathname.endsWith("index.html");
    const teamURL = (home ? "" : "index.html") + "#teams";

    document.documentElement.lang = t("en", "zh-CN");
    for (const [el, en] of translations) el.textContent = t(en, el.dataset.zh);
    for (const [el, en] of placeholders) el.placeholder = t(en, el.dataset.placeholderZh);
    $(".site-header").innerHTML = `
      <svg width="0" height="0" style="position:absolute" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
        <symbol id="icon-up-right" viewBox="0 0 24 24"><path d="M5.5 18.5 18 6M6 6h12v12"/></symbol>
        <symbol id="icon-right" viewBox="0 0 24 24"><path d="M4 12h16m-7-7 7 7-7 7"/></symbol>
        <symbol id="icon-down" viewBox="0 0 24 24"><path d="M12 4v16m-7-7 7 7 7-7"/></symbol>
        <symbol id="icon-chevron" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></symbol>
        <symbol id="icon-globe" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.3" ry="9.5"/><path d="M3 12h18"/></symbol>
        <symbol id="icon-copy" viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 5V4a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h.5"/></symbol>
        <symbol id="icon-local" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="13" rx="1.5"/><path d="M2 20h20M8 9l2 2-2 2m5 0h3"/></symbol>
        <symbol id="icon-cloud" viewBox="0 0 24 24"><path d="M7 18.5a5 5 0 1 1 .5-10 6 6 0 0 1 11.6 2 4 4 0 0 1-.6 8Z"/></symbol>
        <symbol id="icon-mac" viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="4"/><path d="M6 14h4m7 0h.5"/></symbol>
      </svg>
      <div class="wrap nav">
        ${brand}
        <nav class="nav-links" id="navigation" aria-label="${t("Main", "主导航")}">
          <div class="menu">
            <button class="nav-trigger" aria-expanded="false" aria-controls="products">${spaces}${icon("chevron")}</button>
            <div class="popover" id="products" hidden>${workspaceLinks(true)}</div>
          </div>
          <a href="${teamURL}">${teams}</a>
          <a href="pricing.html">${pricing}</a>
          <a href="about.html">${company}</a>
          <a href="contact.html" class="mobile-only">${contact}</a>
        </nav>
        <div class="tools">
          <button class="lang" aria-label="${t("切换到中文", "Switch to English")}">${icon("globe")}${t("中文", "EN")}</button>
          <a class="btn" href="contact.html">${contact} ${icon("up-right")}</a>
          <button class="nav-toggle" aria-controls="navigation" aria-label="${t("Menu", "菜单")}" aria-expanded="false"></button>
        </div>
      </div>`;
    $(".site-footer").innerHTML = `
      <div class="wrap footer-grid">
        <div>${brand}<p>${t("Developer infrastructure", "开发基础设施")}<br>${t("Singapore", "新加坡")}</p></div>
        <div><h3>${spaces}</h3>${workspaceLinks(false)}</div>
        <div><h3>Redhill Vertex</h3><a href="${teamURL}">${teams}</a><a href="pricing.html">${pricing}</a><a href="about.html">${company}</a></div>
        <div><h3>${contact}</h3><a href="mailto:${email}">${email}</a><a href="contact.html">${t("Request a quote", "获取报价")} ↗</a></div>
      </div>
      <div class="wrap fine">
        <span>© ${new Date().getFullYear()} Redhill Vertex Pte. Ltd.</span>
        <nav aria-label="${t("Legal", "政策")}">
          <a href="privacy.html">${t("Privacy", "隐私政策")}</a><a href="terms.html">${t("Terms", "服务条款")}</a><a href="refund.html">${t("Refunds", "退款政策")}</a>
        </nav>
      </div>`;
    $$(".nav-links>a").forEach(a => {
      if (a.pathname === location.pathname && !a.hash) a.setAttribute("aria-current", "page");
    });
    const trigger = $(".nav-trigger");
    const toggle = $(".nav-toggle");
    const menu = $("#products");
    const setProducts = open => {
      menu.hidden = !open;
      trigger.setAttribute("aria-expanded", String(open));
    };
    const setNav = open => {
      $("#navigation").classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
      if (!open) setProducts(false);
    };
    listen(trigger, "click", () => setProducts(menu.hidden));
    listen(toggle, "click", () => {
      const opening = toggle.getAttribute("aria-expanded") !== "true";
      setNav(opening);
      if (opening) trigger.focus();
    });
    listen(document, "click", e => {
      if (!e.target.closest(".menu")) setProducts(false);
      if (!e.target.closest(".nav") || e.target.closest("a")) setNav(false);
    });
    listen(document, "focusin", e => {
      if (!e.target.closest(".menu")) setProducts(false);
      if (!e.target.closest(".nav")) setNav(false);
    });
    listen(document, "keydown", e => {
      if (e.key !== "Escape") return;
      if (!menu.hidden) { setProducts(false); trigger.focus(); }
      else if (toggle.getAttribute("aria-expanded") === "true") { setNav(false); toggle.focus(); }
    });
    listen(matchMedia("(max-width:940px)"), "change", () => setNav(false));
    listen($(".lang"), "click", () => {
      const next = t("zh", "en");
      const url = new URL(location.href);
      url.searchParams.set("lang", next);
      try { localStorage.setItem("rh-language", next); } catch { /* URL fallback */ }
      if (location.protocol !== "file:") history.replaceState(null, "", url);
      query.set("lang", next);
      lang = next;
      render();
      $(".lang").focus({preventScroll:true});
    });
    const clock = $(".sg-clock");
    if (clock) {
      const format = new Intl.DateTimeFormat("en-GB", {timeZone:"Asia/Singapore",hour:"2-digit",minute:"2-digit",second:"2-digit"});
      const tick = () => { clock.textContent = format.format(new Date()); };
      tick();
      const timer = setInterval(tick, 1000);
      signal.addEventListener("abort", () => clearInterval(timer));
    }
    // Only known plan IDs and bounded whole quantities enter a quote.
    const amount = value => "S$" + value.toLocaleString("en-SG");
    const planName = plan => t(plan.name, plan.zh);
    const chosen = () => plans.filter(plan => quantities[plan.id]);
    const unitPrice = plan => plan[offer];
    const total = () => plans.reduce((sum, plan) => sum + quantities[plan.id] * unitPrice(plan), 0);
    const packageName = () => offer === "bundle"
      ? t("Claude Team Premium subscription + managed proxy", "Claude Team Premium 订阅 + 托管网络代理")
      : t("Workspace only · No subscription or proxy", "仅工作空间 · 不含订阅及网络代理");
    function selectionURL(path) {
      const url = new URL(path, location.href);
      url.searchParams.set("package", offer);
      for (const { id } of plans) {
        if (quantities[id]) url.searchParams.set(id, quantities[id]);
        else url.searchParams.delete(id);
      }
      if (query.has("lang")) url.searchParams.set("lang", lang);
      return url.href;
    }
    $$("[data-price]").forEach(el => {
      const plan = plans.find(plan => plan.id === el.dataset.price);
      el.textContent = amount(plan.bundle);
    });
    $$("[data-spec]").forEach(el => {
      const plan = plans.find(plan => plan.id === el.dataset.spec);
      el.textContent = t(plan.spec, plan.specZh);
    });
    function receipt() {
      return chosen().map(plan => `<div><span>${planName(plan)} × ${quantities[plan.id]}</span><b>${amount(unitPrice(plan) * quantities[plan.id])}</b></div>`).join("");
    }
    if ($(".estimator")) {
      const lines = $(".estimate-lines");
      lines.replaceChildren();
      const update = () => {
        const hasItems = chosen().length > 0;
        $(".quote-type").textContent = packageName();
        $(".receipt").innerHTML = receipt() || t("Add a workspace to see the breakdown.", "请选择工作空间，查看费用明细。");
        $("#total").textContent = amount(total());
        $(".request").href = selectionURL("contact.html?topic=quote");
        $(".request span").textContent = hasItems ? t("Request a quote", "获取报价") : t("Ask about pricing", "咨询价格");
      };
      for (const plan of plans) {
        const id = plan.id;
        const row = document.createElement("div");
        row.className = "plan";
        row.innerHTML = `
          <img src="assets/img/${plan.type}.svg" alt="" width="66" height="50">
          <div class="plan-text"><h3>${planName(plan)}</h3><p>${t(plan.spec, plan.specZh)}</p></div>
          <span class="price" data-unit="${id}"></span>
          <div class="stepper">
            <button type="button" aria-label="${t("Remove", "减少")} ${planName(plan)}">−</button>
            <input type="number" min="0" max="99" step="1" inputmode="numeric" aria-label="${planName(plan)} ${t("quantity","数量")}">
            <button type="button" aria-label="${t("Add", "增加")} ${planName(plan)}">+</button>
          </div>`;
        lines.append(row);
        const [less, more] = row.querySelectorAll("button");
        const input = row.querySelector("input");
        const set = (value, editing = false) => {
          quantities[id] = count(value);
          if (!editing || value !== "") input.value = quantities[id];
          less.disabled = quantities[id] === 0;
          more.disabled = quantities[id] === 99;
          update();
        };
        set(quantities[id]);
        listen(more, "click", () => set(quantities[id] + 1));
        listen(less, "click", () => set(quantities[id] - 1));
        listen(input, "input", () => set(input.value, true));
        listen(input, "blur", () => set(input.value));
      }
      const showPackage = () => {
        $$("[data-package]").forEach(btn => btn.setAttribute("aria-pressed", String(btn.dataset.package === offer)));
        $$("[data-description]").forEach(el => { el.hidden = el.dataset.description !== offer; });
        for (const plan of plans) {
          lines.querySelector(`[data-unit="${plan.id}"]`).textContent = amount(unitPrice(plan));
        }
        update();
      };
      $(".package-switch").hidden = false;
      $$("[data-package]").forEach(btn => listen(btn, "click", () => {
        offer = btn.dataset.package;
        showPackage();
        remember();
      }));
      showPackage();
      // Back navigation and language changes should retain the estimate.
      listen(lines, "input", remember);
      listen(lines, "click", remember);
      function remember() {
        if (location.protocol !== "file:") history.replaceState(null, "", selectionURL(location.href));
      }
    }

    const form = $(".inquiry");
    if (form) {
      const topic = form.elements.topic;
      const selection = $("#selection");
      const fallback = $("#manual-copy");
      const status = $("#form-status");
      $(".email").href = "mailto:" + email;
      $(".email").textContent = email;
      if (form.hidden && [...topic.options].some(o => o.value === query.get("topic"))) topic.value = query.get("topic");
      function showQuote() {
        selection.hidden = topic.value !== "quote" || !chosen().length;
        if (selection.hidden) return;
        selection.innerHTML = `<p class="quote-type">${packageName()}</p>
          <div class="receipt">${receipt()}</div>
          <div class="edit"><b>${amount(total())} ${t("/ month", "每月")}</b>
          <a class="text-link">${t("Edit selection","修改配置")}</a></div>`;
        selection.querySelector("a").href = selectionURL("pricing.html");
      }
      showQuote();
      form.hidden = false;
      $("#copy-email").hidden = false;
      status.textContent = "";
      $("#copy-status").textContent = "";
      listen(topic, "change", showQuote);
      listen(form, "input", () => { status.textContent = ""; fallback.hidden = true; });
      function draft() {
        const subject = "[Redhill Vertex] " + topic.selectedOptions[0].textContent;
        const lines = [form.elements.sender.value.trim(), form.elements.email.value.trim(), ""];
        if (!selection.hidden) {
          lines.push(packageName());
          chosen().forEach(plan => {
            const spec = t(plan.spec, plan.specZh);
            lines.push(`${planName(plan)} × ${quantities[plan.id]} (${spec}) · ${amount(unitPrice(plan))} × ${quantities[plan.id]} = ${amount(unitPrice(plan) * quantities[plan.id])}`);
          });
          lines.push(t("Monthly estimate ", "月费估算 ") + amount(total()), "");
        }
        lines.push(form.elements.message.value.trim());
        return {subject, body:lines.join("\n")};
      }
      async function copy(value, target, manual) {
        try {
          await navigator.clipboard.writeText(value);
          target.textContent = t("Copied to clipboard.", "已复制。");
        } catch {
          target.textContent = t("Select and copy the text manually.", "请手动选择并复制文本。");
          if (manual) {
            fallback.value = value;
            fallback.hidden = false;
            fallback.select();
          }
        }
      }
      listen($("#copy-email"), "click", () => copy(email, $("#copy-status"), false));
      listen($("#copy-draft"), "click", () => {
        if (!form.reportValidity()) return;
        const {subject, body} = draft();
        copy(subject + "\n\n" + body, status, true);
      });
      listen(form, "submit", e => {
        e.preventDefault();
        const {subject, body} = draft();
        status.textContent = t("If your email app didn’t open, copy the message and email ", "如果邮件应用未打开，请复制内容并发送至 ") + email;
        location.href = "mailto:" + email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      });
    }
    $$("[data-email]").forEach(el => { el.href = "mailto:" + email; el.textContent = email; });
    // Keep the selected language across pages even if local storage is disabled.
    if (lang === "zh" || query.has("lang")) {
      $$('a[href*=".html"]').forEach(a => {
        if (a.protocol !== "mailto:") {
          const url = new URL(a.href);
          url.searchParams.set("lang", t("en","zh"));
          a.href = url.href;
        }
      });
    }
  }
  render();
})();
