(() => {
  "use strict";
  const { email, plans, offers } = window.REDHILL;
  const query = new URLSearchParams(location.search);
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => Array.from(document.querySelectorAll(selector));
  const preference = "rh-language";
  let lang = query.get("lang");
  try {
    if (!lang) lang = localStorage.getItem(preference);
  } catch { /* Language can still be selected via the URL. */ }
  const messages = window.REDHILL_I18N;
  const escapeHTML = text => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;").replaceAll('"', "&quot;");
  const requested = query.get("package") === "workspace" ? "workspace" : "bundle";
  // Never reprice an old, unavailable selection as a different package.
  let unavailable = !offers[requested].available;
  let offer = unavailable ? "bundle" : requested;
  const quantities = Object.fromEntries(plans.map(({ id }) => [id, unavailable ? 0 : count(query.get(id))]));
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
    const t = (key, values) => {
      const text = messages[key][zh ? "zh" : "en"];
      return values ? text.replace(/\{(\w+)\}/g, (_, name) => values[name]) : text;
    };
    // Only escaped text goes into HTML templates. Form fields and drafts use plain text.
    const h = (key, values) => escapeHTML(t(key, values));
    const icon = name => `<svg class="icon" aria-hidden="true"><use href="#icon-${name}"></use></svg>`;
    const brand = `<a href="index.html" class="brand"><img src="assets/img/logo.svg" alt="" width="44" height="36">${h("common.brand")}</a>`;
    const links = plans.filter(plan => plan.id !== "pro");
    const workspaceLinks = (icons) => links.map(({type}) =>
      `<a href="workspaces.html#${type}">${icons ? icon(type) : ""}${h("workspaces." + type + ".name")}</a>`).join("");
    const contact = h("nav.contact");
    const teams = h("nav.teams");
    const company = h("nav.company");
    const pricing = h("nav.pricing");
    const spaces = h("nav.workspaces");
    const home = location.pathname.endsWith("/") || location.pathname.endsWith("index.html");
    const teamURL = (home ? "" : "index.html") + "#teams";

    document.documentElement.lang = zh ? "zh-CN" : "en";
    $$("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
    for (const attr of ["content", "placeholder", "aria-label"]) {
      const key = "data-i18n-" + attr;
      $$("[" + key + "]").forEach(el => el.setAttribute(attr, t(el.getAttribute(key))));
    }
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
        <nav class="nav-links" id="navigation" aria-label="${h("nav.main")}">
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
          <button class="lang" aria-label="${h("nav.switchLabel")}">${icon("globe")}${h("nav.switchText")}</button>
          <a class="btn" href="contact.html">${contact} ${icon("up-right")}</a>
          <button class="nav-toggle" aria-controls="navigation" aria-label="${h("nav.menu")}" aria-expanded="false"></button>
        </div>
      </div>`;
    $(".site-footer").innerHTML = `
      <div class="wrap footer-grid">
        <div>${brand}<p>${h("common.tagline")}</p></div>
        <div><h3>${spaces}</h3>${workspaceLinks(false)}</div>
        <div><h3>${h("common.brand")}</h3><a href="${teamURL}">${teams}</a><a href="pricing.html">${pricing}</a><a href="about.html">${company}</a></div>
        <div><h3>${contact}</h3><a href="mailto:${escapeHTML(email)}">${escapeHTML(email)}</a><a href="contact.html">${h("common.quote")} ↗</a></div>
      </div>
      <div class="wrap fine">
        <span>© ${new Date().getFullYear()} ${h("common.company")}</span>
        <nav aria-label="${h("footer.legal")}">
          <a href="privacy.html">${h("footer.privacy")}</a><a href="terms.html">${h("footer.terms")}</a><a href="refund.html">${h("footer.refund")}</a>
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
      const next = zh ? "en" : "zh";
      const url = new URL(location.href);
      url.searchParams.set("lang", next);
      try { localStorage.setItem(preference, next); } catch { /* URL fallback */ }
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
    const amount = (value, kind = offer) => {
      const currency = offers[kind].currency;
      const prefix = currency === "CNY" && zh ? "¥" : currency + " ";
      return prefix + value.toLocaleString("en-US");
    };
    const notice = $(".stock-notice");
    if (notice) notice.hidden = !unavailable;
    const planName = plan => t("plans." + plan.id + ".name");
    const chosen = () => plans.filter(plan => quantities[plan.id]);
    const unitPrice = plan => plan[offer];
    const total = () => plans.reduce((sum, plan) => sum + quantities[plan.id] * unitPrice(plan), 0);
    const packageName = () => t("pricing.summary." + offer);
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
      el.textContent = amount(plan.bundle, "bundle");
    });
    function receipt() {
      return chosen().map(plan => `<div><span>${escapeHTML(planName(plan))} × ${quantities[plan.id]}</span><b>${amount(unitPrice(plan) * quantities[plan.id])}</b></div>`).join("");
    }
    if ($(".estimator")) {
      const lines = $(".estimate-lines");
      lines.replaceChildren();
      const update = () => {
        const hasItems = chosen().length > 0;
        $(".quote-type").textContent = packageName();
        $(".receipt").innerHTML = receipt() || h("pricing.summary.empty");
        $("#total").textContent = amount(total());
        $(".request").href = selectionURL("contact.html?topic=quote");
        $(".request span").textContent = hasItems ? t("common.quote") : t("pricing.ask");
      };
      for (const plan of plans) {
        const id = plan.id;
        const name = planName(plan);
        const row = document.createElement("div");
        row.className = "plan";
        row.innerHTML = `
          <img src="assets/img/${plan.type}.svg" alt="" width="66" height="50">
          <div class="plan-text"><h3>${escapeHTML(name)}</h3><p>${h("plans." + id + ".spec")}</p></div>
          <div class="plan-rate"><span class="price" data-unit="${id}"></span><small>${h("plans.per." + plan.type)}</small></div>
          <div class="stepper">
            <button type="button" aria-label="${h("pricing.remove", {plan: name})}">−</button>
            <input type="number" min="0" max="99" step="1" inputmode="numeric" aria-label="${h("pricing.quantity", {plan: name})}">
            <button type="button" aria-label="${h("pricing.add", {plan: name})}">+</button>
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
        $$("[data-package]").forEach(btn => {
          const kind = btn.dataset.package;
          btn.disabled = !offers[kind].available;
          btn.setAttribute("aria-pressed", String(kind === offer));
        });
        $$("[data-description]").forEach(el => { el.hidden = el.dataset.description !== offer; });
        for (const plan of plans) {
          lines.querySelector(`[data-unit="${plan.id}"]`).textContent = amount(unitPrice(plan));
        }
        update();
      };
      $$("[data-package]").forEach(btn => listen(btn, "click", () => {
        if (!offers[btn.dataset.package].available) return;
        offer = btn.dataset.package;
        showPackage();
        remember();
      }));
      showPackage();
      // Back navigation and language changes should retain the estimate.
      listen(lines, "input", remember);
      listen(lines, "click", remember);
      function remember() {
        unavailable = false;
        notice.hidden = true;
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
        selection.innerHTML = `<p class="quote-type">${escapeHTML(packageName())}</p>
          <div class="receipt">${receipt()}</div>
          <div class="edit"><b>${amount(total())} ${h("plans.month")}</b>
          <a class="text-link">${h("contact.edit")}</a></div>`;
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
        const subject = t("contact.draft.subject", {brand: t("common.brand"), topic: topic.selectedOptions[0].textContent});
        const lines = [form.elements.sender.value.trim(), form.elements.email.value.trim(), ""];
        if (!selection.hidden) {
          lines.push(packageName(), t("contact.draft.currency", {currency: offers[offer].currency}));
          chosen().forEach(plan => {
            const spec = t("plans." + plan.id + ".spec");
            const quantity = quantities[plan.id];
            const rate = amount(unitPrice(plan)) + " " + t("plans.per." + plan.type);
            lines.push(`${planName(plan)} (${spec}) · ${rate} × ${quantity} = ${amount(unitPrice(plan) * quantity)}`);
          });
          lines.push(t("contact.draft.total", {amount: amount(total())}), "");
        }
        lines.push(form.elements.message.value.trim());
        return {subject, body:lines.join("\n")};
      }
      async function copy(value, target, manual) {
        try {
          await navigator.clipboard.writeText(value);
          target.textContent = t("contact.copied");
        } catch {
          target.textContent = t("contact.manual");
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
        status.textContent = t("contact.mailFallback", {email});
        location.href = "mailto:" + email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      });
    }
    $$("[data-email]").forEach(el => { el.href = "mailto:" + email; el.textContent = email; });
    // Keep the selected language across pages even if local storage is disabled.
    if (lang === "zh" || query.has("lang")) {
      $$('a[href*=".html"]').forEach(a => {
        if (a.protocol !== "mailto:") {
          const url = new URL(a.href);
          url.searchParams.set("lang", zh ? "zh" : "en");
          a.href = url.href;
        }
      });
    }
  }
  render();
})();
