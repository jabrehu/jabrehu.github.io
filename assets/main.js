(function () {
  "use strict";
  var root = document.documentElement;
  var STORE = "jabrehu-lang";

  function applyLang(lang) {
    root.setAttribute("lang", lang);
    root.setAttribute("data-lang", lang);
    document.querySelectorAll("[data-en][data-es]").forEach(function (el) {
      var v = el.getAttribute(lang === "en" ? "data-en" : "data-es");
      if (v !== null && v !== "") el.textContent = v;
    });
    document.querySelectorAll("[data-en-html][data-es-html]").forEach(function (el) {
      var hv = el.getAttribute(lang === "en" ? "data-en-html" : "data-es-html");
      if (hv !== null && hv !== "") el.innerHTML = hv;
    });
    document.querySelectorAll(".lang-opt").forEach(function (el) {
      el.classList.toggle("active", el.getAttribute("data-code") === lang);
    });
    try { localStorage.setItem(STORE, lang); } catch (e) {}
  }

  var current = "es";
  try {
    var saved = localStorage.getItem(STORE);
    if (saved === "es" || saved === "en") current = saved;
    else if ((navigator.language || "").toLowerCase().indexOf("es") !== 0) current = "en";
  } catch (e) {}
  applyLang(current);

  var toggle = document.getElementById("langToggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      applyLang(current === "es" ? "en" : "es");
      current = current === "es" ? "en" : "es";
    });
  }

  var snippet = [
    '{',
    '  role: "Senior Full Stack Developer & AI Engineer",',
    '  years: 11,',
    '  harness: ["AGENTS.md", "Graphify", "MCP x9", "350 skills"],',
    '  loop: ["context", "spec", "code", "gate", "memory"],',
    '  stack: ["Laravel", "NestJS", "Angular", "TypeScript", "Flutter"],',
    '  data: ["PostgreSQL 18", "MySQL 8", "Redis"],',
    '  infra: ["Docker", "Kubernetes", "Cloudflare"],',
    '  models: ["Claude Code", "Gemini", "Antigravity", "NotebookLM"],',
    '  available: true',
    '}'
  ];
  var typed = document.getElementById("typed");
  if (typed) {
    var li = 0, ci = 0, txt = "";
    var paint = function () {
      typed.innerHTML = txt.replace(/(".*?")/g, '<span class="s">$1</span>')
        .replace(new RegExp("(" + String.fromCharCode(47) + String.fromCharCode(47) + ".*)$", "gm"), '<span class="c">$1</span>');
    };
    var tick = function () {
      var line = snippet[li];
      if (ci <= line.length) {
        txt = snippet.slice(0, li).join("\n") + (li < snippet.length ? "\n" : "") + line.slice(0, ci);
        if (li < snippet.length) txt += "\n";
        paint();
        ci++;
        if (ci > line.length) { li++; ci = 0; }
      } else {
        txt = snippet.join("\n");
        paint();
      }
    };
    paint();
    setInterval(tick, 45);
  }

  var revealables = document.querySelectorAll(".card, .timeline li, .stats > div, .sec-head");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    revealables.forEach(function (el, i) {
      el.classList.add("reveal");
      el.style.transitionDelay = Math.min(i % 8, 7) * 45 + "ms";
      io.observe(el);
    });
  }

  var links = Array.prototype.slice.call(document.querySelectorAll(".nav-links a"));
  var sections = links.map(function (a) {
    return document.querySelector(a.getAttribute("href"));
  }).filter(Boolean);
  var onScroll = function () {
    var y = window.scrollY + 140, currentId = null;
    sections.forEach(function (s, i) {
      if (s.offsetTop <= y) currentId = links[i].getAttribute("href");
    });
    links.forEach(function (a) {
      a.style.color = a.getAttribute("href") === currentId ? "var(--text)" : "";
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
