(function () {
  var root = document.documentElement;
  root.classList.add("js");

  var STORAGE_KEY = "cnmo-lang";
  var toggle = document.getElementById("langToggle");
  var printBtn = document.getElementById("printBtn");
  var titleEl = document.querySelector("title");
  var descEl = document.querySelector('meta[name="description"]');

  var TITLES = {
    en: "CN-MO — Full-Stack Engineer · Resume",
    zh: "CN-MO — 全栈工程师 · 简历"
  };
  var DESCS = {
    en: "CN-MO — Full-Stack Engineer with 4 years of experience. 183 real-world projects across AI agents, full-stack platforms, reverse engineering, data pipelines and automation.",
    zh: "CN-MO — 全栈工程师，4 年开发经验。183 个真实项目，覆盖 AI Agent 平台、商业全栈、逆向工程、数据采集与自动化。"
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
    try { localStorage.setItem(STORAGE_KEY, key); } catch (e) {}
  }

  var saved = null;
  try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) {}
  if (!saved) {
    var nav = (navigator.language || "en").toLowerCase();
    saved = nav.indexOf("zh") === 0 ? "zh" : "en";
  }
  applyLang(saved);

  if (toggle) {
    toggle.addEventListener("click", function () {
      var current = root.getAttribute("lang") === "zh-CN" ? "zh" : "en";
      applyLang(current === "zh" ? "en" : "zh");
    });
  }

  if (printBtn) {
    printBtn.addEventListener("click", function () { window.print(); });
  }

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce && "IntersectionObserver" in window) {
    var targets = document.querySelectorAll(".section-head, .card, .stat, .metric");
    for (var j = 0; j < targets.length; j++) targets[j].classList.add("reveal");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });
    for (var k = 0; k < targets.length; k++) io.observe(targets[k]);
  }
})();
