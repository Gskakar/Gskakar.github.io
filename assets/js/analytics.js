/* Visitor analytics (Umami, no cookies). Records page views and a few interactions so the owner can see
   which pages and projects people use. Nothing here identifies a visitor. If Umami is blocked or not
   loaded, every call below does nothing and the site works as usual.
   Opt out in this browser: open any page with ?analytics=off (turn back on with ?analytics=on). */
(function () {
  "use strict";

  var params = new URLSearchParams(window.location.search);

  /* Opt-out switch, kept in this browser only. */
  var toggle = params.get("analytics");
  try {
    if (toggle === "off") localStorage.setItem("umami.disabled", "1");
    if (toggle === "on") localStorage.removeItem("umami.disabled");
  } catch (e) { /* storage blocked: nothing to do */ }

  var track = function (name, data) {
    if (window.umami && typeof window.umami.track === "function") {
      try { name ? window.umami.track(name, data) : window.umami.track(); } catch (e) { /* ignore */ }
    }
  };

  /* Page view. The short link code (?r=...) is recorded with it, then removed from the address bar. */
  track();
  if (params.has("r") || params.has("analytics")) {
    params.delete("r");
    params.delete("analytics");
    var q = params.toString();
    history.replaceState(history.state, "", window.location.pathname + (q ? "?" + q : "") + window.location.hash);
  }

  var path = window.location.pathname;
  var pageName = function (href) {
    try { return new URL(href, window.location.href).pathname; } catch (e) { return href; }
  };

  /* Clicks: résumé, projects, contact, outside links, images, filters, dashboard tabs. */
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a, button");
    if (!a) return;
    var href = a.getAttribute("href") || "";

    if (a.matches("[data-lightbox]")) return track("image-open", { image: pageName(href).split("/").pop(), page: path });
    if (a.matches("[data-copy]")) return track("contact", { method: "copy-email", page: path });
    if (a.closest("[data-skill-filter]") && a.tagName === "BUTTON") return track("skill-filter", { skill: a.textContent.trim() });
    if (a.closest("[data-hub]") && a.getAttribute("role") === "tab") return track("dashboard-tab", { tab: a.getAttribute("data-tab") });
    if (!href) return;

    if (/\.pdf($|\?)/i.test(href)) {
      var file = pageName(href).split("/").pop();
      return track(/resume/i.test(file) ? "resume-download" : "pdf-open", { file: file, page: path });
    }
    if (href.indexOf("mailto:") === 0) return track("contact", { method: "email", page: path });
    if (href.indexOf("tel:") === 0) return track("contact", { method: "phone", page: path });

    var url;
    try { url = new URL(href, window.location.href); } catch (err) { return; }
    if (url.host === window.location.host) {
      var m = url.pathname.match(/^\/projects\/([^/]+)\/?$/);
      if (m && url.pathname !== path) track("project-open", { project: m[1], from: path });
      return;
    }
    var site = /linkedin\.com/.test(url.host) ? "linkedin"
      : /github\.com/.test(url.host) ? "github"
      : /vercel\.app|netlify\.app|tableau|powerbi/.test(url.host) ? "demo"
      : "other";
    track("outbound", { site: site, url: url.host + url.pathname, page: path });
  }, true);

  /* Dashboard use: one event per dashboard per visit to the page, on the first filter, slider or table click. */
  var usedDash = {};
  var dashUse = function (e) {
    var dash = e.target.closest && e.target.closest("[data-dashboard]");
    if (!dash) return;
    var name = dash.getAttribute("data-dashboard");
    if (usedDash[name]) return;
    usedDash[name] = true;
    track("dashboard-use", { dashboard: name, control: (e.target.tagName || "").toLowerCase() });
  };
  document.addEventListener("change", dashUse, true);
  document.addEventListener("click", dashUse, true);

  /* Scroll depth (25, 50, 75, 100%), only on pages long enough to scroll. */
  var marks = [25, 50, 75, 100];
  var reached = 0;
  var pendingScroll = false;
  var checkScroll = function () {
    pendingScroll = false;
    var doc = document.documentElement;
    var scrollable = doc.scrollHeight - window.innerHeight;
    if (scrollable < window.innerHeight * 0.25) return;
    var pct = Math.min(100, Math.round((window.scrollY / scrollable) * 100));
    while (reached < marks.length && pct >= marks[reached]) {
      track("scroll", { depth: String(marks[reached]) });
      reached++;
    }
    if (reached === marks.length) window.removeEventListener("scroll", onScroll);
  };
  var onScroll = function () {
    if (!pendingScroll) { pendingScroll = true; setTimeout(checkScroll, 400); }
  };
  window.addEventListener("scroll", onScroll, { passive: true });

  /* Active reading time: counts only while the tab is visible and the visitor has moved, scrolled
     or typed in the last 30 seconds. Recorded at 15s, 30s, 1, 2 and 5 minutes. */
  var steps = [15, 30, 60, 120, 300];
  var active = 0;
  var lastInput = Date.now();
  var bump = function () { lastInput = Date.now(); };
  ["scroll", "mousemove", "keydown", "touchstart", "click"].forEach(function (ev) {
    window.addEventListener(ev, bump, { passive: true });
  });
  var timer = setInterval(function () {
    if (document.visibilityState !== "visible" || Date.now() - lastInput > 30000) return;
    active += 5;
    if (active >= steps[0]) {
      track("read-time", { seconds: String(steps.shift()) });
      if (!steps.length) clearInterval(timer);
    }
  }, 5000);
})();
