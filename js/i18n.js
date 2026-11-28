/* ==========================================================================
   4-Language Auto-Detection & Persistence (zh-TW, zh-CN, en, vi)
   Matches llk2-ur game engine OS locale detection logic
   ========================================================================== */

(function () {
  "use strict";

  var SUPPORTED = ["zh-TW", "zh-CN", "en", "vi"];
  var STORAGE_KEY = "llk2_ur_lang";

  window.LLK2_LOCALES = window.LLK2_LOCALES || {};

  function normalizeLang(raw) {
    if (!raw || typeof raw !== "string") return null;
    var s = raw.trim().toLowerCase().replace(/_/g, "-");
    if (s === "zh-tw" || s === "zh-hk" || s === "zh-mo" || s.indexOf("zh-hant") === 0) {
      return "zh-TW";
    }
    if (s === "zh-cn" || s === "zh-sg" || s.indexOf("zh-hans") === 0 || s === "zh") {
      return "zh-CN";
    }
    if (s === "vi" || s.indexOf("vi-") === 0) {
      return "vi";
    }
    if (s === "en" || s.indexOf("en-") === 0) {
      return "en";
    }
    return null;
  }

  function detectInitialLang() {
    // 1. Optional ?lang= query parameter
    try {
      var params = new URLSearchParams(window.location.search);
      var fromQuery = normalizeLang(params.get("lang"));
      if (fromQuery) return fromQuery;
    } catch (_) {}

    // 2. Saved preference in localStorage
    try {
      var saved = normalizeLang(window.localStorage.getItem(STORAGE_KEY));
      if (saved) return saved;
    } catch (_) {}

    // 3. Browser navigator.languages / navigator.language
    var candidates = [];
    if (Array.isArray(navigator.languages) && navigator.languages.length > 0) {
      candidates = navigator.languages;
    } else if (navigator.language) {
      candidates = [navigator.language];
    }
    for (var i = 0; i < candidates.length; i++) {
      var mapped = normalizeLang(candidates[i]);
      if (mapped) return mapped;
    }

    // 4. Fallback to English (matching llk2-ur desktop binaries)
    return "en";
  }

  var currentLang = detectInitialLang();
  var changeListeners = [];

  function setLang(lang, persist) {
    if (SUPPORTED.indexOf(lang) === -1) lang = "en";
    currentLang = lang;
    document.documentElement.setAttribute("lang", lang);
    if (persist !== false) {
      try { window.localStorage.setItem(STORAGE_KEY, lang); } catch (_) {}
    }
    changeListeners.forEach(function (fn) {
      try { fn(lang); } catch (_) {}
    });
  }

  function getData() {
    return window.LLK2_LOCALES[currentLang] || window.LLK2_LOCALES["en"] || window.LLK2_LOCALES["zh-TW"];
  }

  window.LLK2_I18N = {
    SUPPORTED: SUPPORTED,
    getLang: function () { return currentLang; },
    setLang: setLang,
    getData: getData,
    onChange: function (fn) { changeListeners.push(fn); }
  };

  document.documentElement.setAttribute("lang", currentLang);
})();
