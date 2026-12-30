(function () {
  var root = document.documentElement;
  root.classList.add("js");

  /* ---------- language ---------- */
  var LANG_KEY = "cnmo-lang";
  var toggle = document.getElementById("langToggle");
  var printBtn = document.getElementById("printBtn");
  var titleEl = document.querySelector("title");
  var descEl = document.querySelector('meta[name="description"]');
  var themeColorEl = document.querySelector('meta[name="theme-color"]');

  var TITLES = {
    en: "CN-MO — Full-Stack Engineer · Resume",
    zh: "CN-MO — 全栈工程师 · 简历"
  };
  var DESCS = {
    en: "CN-MO — Full-Stack Engineer with 4 years of experience. 183 real-world projects across AI agents, full-stack platforms, software analysis, data engineering and automation.",
    zh: "CN-MO — 全栈工程师，4 年开发经验。183 个真实项目，覆盖 AI Agent 平台、商业全栈、软件分析与开发工具、数据工程与自动化。"
  };

  function applyLang(lang) {
    var key = lang === "zh" ? "zh" : "en";
    var nodes = document.querySelectorAll("[data-en]");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var value = el.getAttribute("data-" + key);
      if (value !== null) el.textContent = value;
    }
    root.setAttribute("lang", key === "zh" ? "zh-CN" : "en");
    if (titleEl) titleEl.textContent = TITLES[key];
    if (descEl) descEl.setAttribute("content", DESCS[key]);
    if (toggle) toggle.textContent = key === "zh" ? "EN" : "中文";
    try { localStorage.setItem(LANG_KEY, key); } catch (e) {}
  }

  var savedLang = null;
  try { savedLang = localStorage.getItem(LANG_KEY); } catch (e) {}
  if (!savedLang) {
    var nav = (navigator.language || "en").toLowerCase();
    savedLang = nav.indexOf("zh") === 0 ? "zh" : "en";
  }
  applyLang(savedLang);

  if (toggle) {
    toggle.addEventListener("click", function () {
      var current = root.getAttribute("lang") === "zh-CN" ? "zh" : "en";
      applyLang(current === "zh" ? "en" : "zh");
    });
  }

  /* ---------- theme ---------- */
  var THEME_KEY = "cnmo-theme";
  var themeToggle = document.getElementById("themeToggle");

  function applyTheme(theme) {
    var value = theme === "dark" ? "dark" : "light";
    root.setAttribute("data-theme", value);
    if (themeColorEl) themeColorEl.setAttribute("content", value === "dark" ? "#12110f" : "#f4f1ea");
    if (themeToggle) themeToggle.setAttribute("aria-pressed", value === "dark" ? "true" : "false");
    try { localStorage.setItem(THEME_KEY, value); } catch (e) {}
  }

  var savedTheme = null;
  try { savedTheme = localStorage.getItem(THEME_KEY); } catch (e) {}
  applyTheme(savedTheme || "light");

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      applyTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
    });
  }

  /* ---------- print ---------- */
  if (printBtn) {
    printBtn.addEventListener("click", function () { window.print(); });
  }

  /* ---------- header state ---------- */
  var header = document.getElementById("siteHeader");
  function onScroll() {
    if (!header) return;
    if (window.scrollY > 8) header.classList.add("scrolled");
    else header.classList.remove("scrolled");
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- reveal ---------- */
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce && "IntersectionObserver" in window) {
    var targets = document.querySelectorAll(".reveal");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06, rootMargin: "0px 0px -30px 0px" });
    for (var k = 0; k < targets.length; k++) io.observe(targets[k]);
  } else {
    var all = document.querySelectorAll(".reveal");
    for (var j = 0; j < all.length; j++) all[j].classList.add("in");
  }
})();
