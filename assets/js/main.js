/* Redhill — site interactions (vanilla JS, no dependencies) */
(function () {
  "use strict";

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Footer year ---------- */
  $$("[data-year]").forEach(function (el) { el.textContent = String(new Date().getFullYear()); });

  /* ---------- Sticky header style ---------- */
  var header = $("[data-header]");
  if (header) {
    var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 8); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Mobile navigation ---------- */
  var toggle = $(".nav-toggle");
  var menu = $("#nav-menu");
  if (toggle && menu) {
    var setOpen = function (open) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      document.body.classList.toggle("nav-open", open);
    };
    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && document.body.classList.contains("nav-open")) {
        setOpen(false);
        toggle.focus();
      }
    });
    var mq = window.matchMedia("(min-width: 961px)");
    var onMq = function (e) { if (e.matches) setOpen(false); };
    if (mq.addEventListener) mq.addEventListener("change", onMq); else if (mq.addListener) mq.addListener(onMq);
  }

  /* ---------- Reveal on scroll ---------- */
  var revealEls = $$(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Tabs (WAI-ARIA tabs pattern) ---------- */
  $$("[data-tabs]").forEach(function (root) {
    var tabs = $$('[role="tab"]', root);
    var select = function (tab, focus) {
      tabs.forEach(function (t) {
        var selected = t === tab;
        t.setAttribute("aria-selected", String(selected));
        t.tabIndex = selected ? 0 : -1;
        var panel = document.getElementById(t.getAttribute("aria-controls"));
        if (panel) panel.hidden = !selected;
      });
      if (focus) tab.focus();
    };
    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () { select(tab, false); });
      tab.addEventListener("keydown", function (e) {
        var next = null;
        if (e.key === "ArrowRight") next = (i + 1) % tabs.length;
        else if (e.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length;
        else if (e.key === "Home") next = 0;
        else if (e.key === "End") next = tabs.length - 1;
        if (next !== null) { e.preventDefault(); select(tabs[next], true); }
      });
    });
  });

  /* ---------- Billing period toggle (pricing) ---------- */
  var billingButtons = $$("[data-billing]");
  if (billingButtons.length) {
    var setPeriod = function (period) {
      billingButtons.forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-billing") === period)); });
      $$("[data-monthly][data-annual]").forEach(function (el) {
        el.textContent = el.getAttribute("data-" + period);
      });
    };
    billingButtons.forEach(function (b) {
      b.addEventListener("click", function () { setPeriod(b.getAttribute("data-billing")); });
    });
  }

  /* ---------- Hero agent-run animation ---------- */
  var stepsList = $("[data-run-steps]");
  if (stepsList) {
    var steps = $$("li", stepsList);
    var status = $("[data-run-status]");
    var setStatus = function (done) {
      if (!status) return;
      status.textContent = done ? "Completed" : "Running";
      status.classList.toggle("done", done);
      status.classList.toggle("running", !done);
    };
    if (reduceMotion) {
      steps.forEach(function (li) { li.setAttribute("data-state", "done"); });
      setStatus(true);
    } else {
      var idx = 0;
      var timer = null;
      var reset = function () {
        steps.forEach(function (li) { li.setAttribute("data-state", "pending"); });
        idx = 0;
        setStatus(false);
      };
      var tick = function () {
        if (idx > 0) steps[idx - 1].setAttribute("data-state", "done");
        if (idx < steps.length) {
          steps[idx].setAttribute("data-state", "active");
          idx += 1;
          timer = setTimeout(tick, 1400);
        } else {
          setStatus(true);
          timer = setTimeout(function () { reset(); tick(); }, 3600);
        }
      };
      reset();
      timer = setTimeout(tick, 500);
      document.addEventListener("visibilitychange", function () {
        if (document.hidden) { clearTimeout(timer); }
        else { clearTimeout(timer); timer = setTimeout(tick, 600); }
      });
    }
  }

  /* ---------- Contact form (static: composes an email) ---------- */
  var form = $("[data-contact-form]");
  if (form) {
    var params = new URLSearchParams(window.location.search);
    var topicSelect = form.elements.namedItem("topic");
    var planInput = form.elements.namedItem("plan");
    var messageInput = form.elements.namedItem("message");
    var topicParam = params.get("topic");
    var planParam = params.get("plan");

    if (topicParam && topicSelect) {
      var exists = Array.prototype.some.call(topicSelect.options, function (o) { return o.value === topicParam; });
      if (exists) topicSelect.value = topicParam;
    }
    if (planParam && planInput) {
      var planNames = { free: "Free", pro: "Pro", team: "Team", enterprise: "Enterprise" };
      var planName = planNames[planParam];
      if (planName) {
        planInput.value = planName;
        if (messageInput && !messageInput.value) {
          messageInput.value = "Hi Redhill team,\n\nI'd like to get started with the " + planName + " plan.\n\n";
        }
      }
    }

    var routes = {
      sales: "sales", demo: "sales", signup: "sales", partnership: "sales",
      support: "support", billing: "billing", other: "hello"
    };

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = new FormData(form);
      var get = function (k) { return String(data.get(k) || "").trim(); };
      var topic = get("topic");
      var topicLabel = topicSelect ? topicSelect.options[topicSelect.selectedIndex].text : topic;
      var domain = form.getAttribute("data-mail-domain") || "";
      var to = (routes[topic] || "hello") + "@" + domain;

      var subject = "[" + topicLabel + "] " + get("name") + (get("company") ? " — " + get("company") : "");
      var lines = [
        "Name: " + get("name"),
        "Email: " + get("email"),
        "Company: " + (get("company") || "-"),
        "Topic: " + topicLabel
      ];
      if (get("plan")) lines.push("Plan: " + get("plan"));
      var body = lines.join("\n") + "\n\n" + get("message");

      var href = "mailto:" + to + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      window.location.href = href;

      var success = $("[data-form-success]");
      if (success) {
        var link = $("a", success);
        if (link) { link.href = "mailto:" + to; link.textContent = to; }
        success.hidden = false;
      }
    });
  }
})();
