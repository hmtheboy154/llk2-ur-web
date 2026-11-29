/* ==========================================================================
   KAWAI連連看2 — Unofficial Remastered (llk2-ur)
   CPS Classic Portal SPA Router, View Renderers, LED Counter, Lightbox & UX
   ========================================================================== */

(function () {
  "use strict";

  var VALID_ROUTES = [
    "news", "overview", "play", "about", "features", "downloads",
    "assets", "history", "faq", "links"
  ];

  var DEFAULT_ROUTE = "overview";

  // DOM References
  var viewRoot = document.getElementById("view-root");
  var navList = document.getElementById("nav-list");
  var langSwitcher = document.getElementById("lang-switcher");
  var themeSwitcher = document.getElementById("theme-switcher");
  var themeLightBtn = document.getElementById("theme-light-btn");
  var themeDarkBtn = document.getElementById("theme-dark-btn");
  var ledCounter = document.getElementById("led-counter");
  var metaCounterLabel = document.getElementById("meta-counter-label");
  var topVersionLink = document.getElementById("top-version-link");
  var metaSince = document.getElementById("meta-since");
  var metaBest = document.getElementById("meta-best");
  var menuToggle = document.getElementById("menu-toggle");
  var menuToggleLabel = document.getElementById("menu-toggle-label");
  var sidebar = document.getElementById("cps-sidebar");
  var drawerBackdrop = document.getElementById("drawer-backdrop");
  var mainPane = document.getElementById("cps-main");

  // Lightbox References
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightbox-img");
  var lightboxCaption = document.getElementById("lightbox-caption");
  var lbIndex = document.getElementById("lb-index");
  var lbPrev = document.getElementById("lb-prev");
  var lbNext = document.getElementById("lb-next");
  var lbClose = document.getElementById("lb-close");
  var toastEl = document.getElementById("cps-toast");

  var currentShots = [];
  var activeShotIdx = 0;
  var toastTimer = null;
  var lastSyncedPlayLang = null;

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.hidden = true;
    }, 2000);
  }

  function copyText(text) {
    var t = window.LLK2_I18N.getData();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast(t.meta.copied);
      }).catch(function () {
        fallbackCopy(text, t.meta.copied);
      });
    } else {
      fallbackCopy(text, t.meta.copied);
    }
  }

  function fallbackCopy(text, msg) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(msg);
    } catch (_) {}
    document.body.removeChild(ta);
  }

  /* ------------------------------------------------------------------------
     7-Segment LED Counter (uses 15x20 assets/img/0.gif .. 9.gif)
     ------------------------------------------------------------------------ */

  function renderLedCounter() {
    if (!ledCounter) return;
    var rel = window.LLK2_RELEASES.getState();
    var t = window.LLK2_I18N.getData();

    var value;
    if (rel.source === "live") {
      value = rel.totalDownloads || 0;
      ledCounter.title = t.meta.counterTitle + ": " + value;
      if (metaCounterLabel) metaCounterLabel.textContent = t.meta.counterLabel;
    } else {
      // Classic fallback matching version digits (v1.2.0 -> 001200)
      var nums = String(rel.tag || "1.2.0").replace(/[^0-9]/g, "");
      value = parseInt((nums + "00").slice(0, 4), 10) || 1200;
      ledCounter.title = t.meta.counterFallbackTitle + " (" + rel.tag + ")";
      if (metaCounterLabel) metaCounterLabel.textContent = t.meta.counterFallbackLabel.replace("{tag}", rel.tag);
    }

    var digits = String(Math.min(999999, Math.max(0, value))).padStart(6, "0");
    var html = "";
    for (var i = 0; i < digits.length; i++) {
      var d = digits.charAt(i);
      html += '<img src="assets/img/' + d + '.gif" width="15" height="20" alt="' + d + '">';
    }
    ledCounter.innerHTML = html;
  }

  /* ------------------------------------------------------------------------
     Routing (#section or #section/sub)
     ------------------------------------------------------------------------ */

  function parseRoute() {
    var raw = (window.location.hash || "").replace(/^#\/?/, "").trim();
    if (!raw) return { section: DEFAULT_ROUTE, param: null };

    // Direct FAQ anchor shortcut (#Q008 -> faq / Q008)
    if (/^Q\d{3}$/i.test(raw)) {
      return { section: "faq", param: raw.toUpperCase() };
    }

    var parts = raw.split("/");
    var sec = parts[0].toLowerCase();
    var param = parts.slice(1).join("/") || null;

    if (VALID_ROUTES.indexOf(sec) === -1) {
      return { section: DEFAULT_ROUTE, param: null };
    }
    return { section: sec, param: param };
  }

  /* ------------------------------------------------------------------------
     Chrome Rendering (Top Bar + Left Sidebar)
     ------------------------------------------------------------------------ */

  var THEME_STORAGE_KEY = "llk2_ur_theme";
  var currentTheme = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";

  function applyTheme(theme, persist) {
    currentTheme = theme === "dark" ? "dark" : "light";
    if (currentTheme === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.setAttribute("data-theme", "light");
    }
    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", currentTheme === "dark" ? "#12151c" : "#0080FF");
    if (persist !== false) {
      try { window.localStorage.setItem(THEME_STORAGE_KEY, currentTheme); } catch (_) {}
    }
    updateThemeButtons();
    var playFrame = document.getElementById("llk2-play-iframe");
    if (playFrame && playFrame.contentWindow) {
      try {
        playFrame.contentWindow.postMessage({ type: "llk2-theme", theme: currentTheme }, window.location.origin);
      } catch (_) {}
    }
    var playPopout = document.getElementById("llk2-play-popout");
    if (playPopout) {
      playPopout.href = "play/?lang=" + encodeURIComponent(window.LLK2_I18N.getLang()) + "&theme=" + encodeURIComponent(currentTheme);
    }
  }

  function updateThemeButtons() {
    var t = window.LLK2_I18N.getData();
    if (themeLightBtn) themeLightBtn.textContent = t.meta.themeLight;
    if (themeDarkBtn) themeDarkBtn.textContent = t.meta.themeDark;
    if (!themeSwitcher) return;
    themeSwitcher.querySelectorAll("[data-theme-val]").forEach(function (btn) {
      var active = btn.getAttribute("data-theme-val") === currentTheme;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function renderChrome(activeSection) {
    var t = window.LLK2_I18N.getData();
    var lang = window.LLK2_I18N.getLang();
    var rel = window.LLK2_RELEASES.getState();

    if (menuToggleLabel) menuToggleLabel.textContent = t.meta.menuToggle;
    if (metaSince) metaSince.textContent = t.meta.since;
    if (metaBest) metaBest.textContent = t.meta.best;
    if (topVersionLink) topVersionLink.textContent = rel.tag;

    // Language active state
    if (langSwitcher) {
      var btns = langSwitcher.querySelectorAll(".cps-lang-btn");
      btns.forEach(function (btn) {
        var isCur = btn.getAttribute("data-lang") === lang;
        btn.classList.toggle("is-active", isCur);
        btn.setAttribute("aria-pressed", isCur ? "true" : "false");
      });
    }

    updateThemeButtons();

    // Sidebar Links (classic CPS function.html order + Play Now!)
    if (navList) {
      navList.innerHTML = t.nav.map(function (item) {
        var curAttr = item.id === activeSection ? ' aria-current="page"' : "";
        var extraCls = item.id === "play" ? " cps-nav-link-play" : "";
        return '<li><a class="cps-nav-link' + extraCls + '" href="#' + item.id + '"' + curAttr + '>' + esc(item.label) + "</a></li>";
      }).join("");
    }

    renderLedCounter();
  }

  /* ------------------------------------------------------------------------
     Template Renderers (10 Authentic CPS Page Templates)
     ------------------------------------------------------------------------ */

  function registerShot(src, caption) {
    var idx = currentShots.length;
    currentShots.push({ src: src, caption: caption });
    return idx;
  }

  function renderFooter(t) {
    return '<div class="cps-footer-note">' + esc(t.meta.footerNote) + "</div>";
  }

  // 1. NEWS (news.htm: hot.gif 60x45 + 95% left-aligned table + blue links)
  function renderNews(t) {
    var html = '<div class="cps-page-news theme-blue-links">';
    html += '<h1 class="cps-news-heading"><img class="cps-gif" src="assets/img/hot.gif" width="60" height="45" alt="HOT"><span>' + esc(t.news.heading) + "</span></h1>";
    html += '<hr class="cps-hr cps-hr-95">';

    t.news.entries.forEach(function (entry) {
      html += '<article class="cps-news-entry">';
      html += '<div class="cps-news-date">' + esc(entry.date) + "</div>";
      html += '<ul class="cps-news-ul">';
      html += '<li><span class="cps-news-highlight">' + esc(entry.highlight) + "</span></li>";
      entry.bullets.forEach(function (b) {
        html += "<li>" + b + "</li>";
      });
      html += "</ul>";
      html += '<hr class="cps-hr">';
      html += "</article>";
    });

    html += renderFooter(t);
    html += "</div>";
    return html;
  }

  // 2. OVERVIEW (d4s.htm + kawai2005.htm: default landing showcase)
  function renderOverview(t) {
    var ov = t.overview;
    var rel = window.LLK2_RELEASES.getState();
    var fmtSize = window.LLK2_RELEASES.formatSize;

    var html = '<div class="cps-page-600 theme-red-links">';
    html += '<div class="cps-page-header">';
    html += '<h1 class="cps-title-main">' + esc(ov.title) + "</h1>";
    html += '<p class="cps-version-line">' + esc(ov.latestPrefix) + "<strong>" + esc(rel.tag) + "</strong> &nbsp;(" + esc(rel.date) + ")</p>";
    html += '<p class="cps-quick-links">';
    html += '﹝<a href="#play">&nbsp;<strong>' + esc(ov.quickPlay) + '</strong>&nbsp;</a>﹞&nbsp;';
    html += '﹝<a href="#downloads">&nbsp;' + esc(ov.quickDownloads) + '&nbsp;</a>﹞&nbsp;';
    html += '﹝<a href="#features">&nbsp;' + esc(ov.quickFeatures) + '&nbsp;</a>﹞&nbsp;';
    html += '﹝<a href="#assets">&nbsp;' + esc(ov.quickAssets) + "&nbsp;</a>﹞";
    html += "</p>";
    html += '<hr class="cps-hr">';
    html += "</div>";

    // Execution Screens 1..4
    ov.shots.forEach(function (s) {
      var idx = registerShot(s.src, s.caption);
      html += '<div class="cps-section-bar"><img class="cps-gif" src="assets/img/hdowna.gif" width="37" height="22" alt=""><span>' + esc(s.section) + "</span></div>";
      html += '<div class="cps-shot-wrap">';
      html += '<button type="button" class="cps-shot-btn" data-shot-idx="' + idx + '" title="' + esc(t.meta.clickZoom) + '">';
      html += '<img class="cps-shot-img" src="' + esc(s.src) + '" alt="' + esc(s.caption) + '" loading="lazy">';
      html += "</button>";
      html += '<div class="cps-shot-caption">' + esc(s.caption) + '<br><span class="cps-shot-zoom">' + esc(t.meta.clickZoom) + "</span></div>";
      html += "</div>";
      html += '<hr class="cps-hr">';
    });

    // Game Rules
    var rulesIdx = registerShot(ov.rulesShot.src, ov.rulesShot.caption);
    html += '<div class="cps-section-bar"><img class="cps-gif" src="assets/img/hdowna.gif" width="37" height="22" alt=""><span>' + esc(ov.rulesSection) + "</span></div>";
    html += '<div class="cps-shot-wrap">';
    html += '<button type="button" class="cps-shot-btn" data-shot-idx="' + rulesIdx + '" title="' + esc(t.meta.clickZoom) + '">';
    html += '<img class="cps-shot-img" src="' + esc(ov.rulesShot.src) + '" alt="' + esc(ov.rulesShot.caption) + '" loading="lazy">';
    html += "</button>";
    html += '<div class="cps-shot-caption">' + esc(ov.rulesShot.caption) + "</div>";
    html += "</div>";
    html += "<p>" + esc(ov.rulesText) + "</p>";
    html += '<hr class="cps-hr">';

    // System Requirements
    html += '<div class="cps-section-bar"><img class="cps-gif" src="assets/img/hdowna.gif" width="37" height="22" alt=""><span>' + esc(ov.sysReqSection) + "</span></div>";
    html += '<ul class="cps-list">';
    ov.sysReqItems.forEach(function (item) {
      html += "<li>" + item + "</li>";
    });
    html += "</ul>";

    // Vivid Cyan Notice Box (exact kawai2005.htm #00FFFF)
    html += '<div class="cps-section-bar cps-section-bar-red">' + esc(ov.noticeTitle) + "</div>";
    html += '<div class="cps-cyan-notice">';
    ov.noticeParagraphs.forEach(function (p) {
      html += "<p>" + p + "</p>";
    });
    html += "</div>";
    html += '<hr class="cps-hr">';

    // Latest Version Changelog
    html += '<div class="cps-section-bar"><img class="cps-gif" src="assets/img/hdowna.gif" width="37" height="22" alt=""><span>' + esc(ov.changelogPrefix + rel.tag) + "</span></div>";
    html += '<ul class="cps-list">';
    ov.changelogItems.forEach(function (c) {
      html += "<li>" + c + "</li>";
    });
    html += "</ul>";
    html += '<hr class="cps-hr">';

    // Classic Download Block (free.gif + download.gif linking straight to #downloads)
    html += '<div class="cps-section-bar"><img class="cps-gif" src="assets/img/hdowna.gif" width="37" height="22" alt=""><span>' + esc(ov.downloadSection) + "</span></div>";
    html += '<div class="cps-dl-free-line"><span>' + esc(ov.freewareText) + '</span><img class="cps-gif" src="assets/img/free.gif" width="40" height="30" alt="FREE"></div>';
    html += '<div class="cps-dl-row">';
    html += '<img class="cps-gif" src="assets/img/download.gif" width="32" height="32" alt="">';
    html += '<a href="#downloads"><u>&nbsp;' + esc(ov.dlAllLink) + "&nbsp;</u></a>";
    html += "</div>";
    html += '<hr class="cps-hr">';
    html += renderFooter(t);
    html += "</div>";
    return html;
  }

  // 2B. PLAY NOW (Embedded WebAssembly llk2-imgui Player)
  function renderPlay(t) {
    var p = t.play;
    var lang = window.LLK2_I18N.getLang();
    lastSyncedPlayLang = lang;
    var embedUrl = "play/?embed=1&lang=" + encodeURIComponent(lang) + "&theme=" + encodeURIComponent(currentTheme);
    var fullUrl = "play/?lang=" + encodeURIComponent(lang) + "&theme=" + encodeURIComponent(currentTheme);

    var html = '<div class="cps-page-play theme-red-links">';
    html += '<div class="cps-page-header">';
    html += '<h1 class="cps-title-main" id="llk2-play-title">' + esc(p.title) + "</h1>";
    html += '<p class="cps-quick-links">';
    html += '﹝<a id="llk2-play-popout" href="' + esc(fullUrl) + '" target="_blank" rel="noopener">&nbsp;<span id="llk2-play-popout-lbl">' + esc(p.openFullBtn) + '</span> &#8599;&nbsp;</a>﹞&nbsp;';
    html += '﹝<a href="#assets">&nbsp;<span id="llk2-play-assets-lbl">' + esc(p.assetsLink) + '</span>&nbsp;</a>﹞&nbsp;';
    html += '﹝<a href="#downloads">&nbsp;<span id="llk2-play-dl-lbl">' + esc(p.downloadsLink) + "</span>&nbsp;</a>﹞";
    html += "</p>";
    html += "</div>";

    html += '<div class="cps-play-frame-wrap">';
    html += '<iframe id="llk2-play-iframe" class="cps-play-iframe" src="' + esc(embedUrl) + '" title="' + esc(p.title) + '" allow="fullscreen; gamepad" allowfullscreen></iframe>';
    html += "</div>";

    html += '<div class="cps-play-tips" id="llk2-play-tips">';
    html += '<strong id="llk2-play-tips-title">' + esc(p.tipsTitle) + "</strong>";
    html += '<ul id="llk2-play-tips-list">' + p.tips.map(function (item) { return "<li>" + item + "</li>"; }).join("") + "</ul>";
    html += "</div>";

    html += renderFooter(t);
    html += "</div>";
    return html;
  }

  function updatePlayViewInPlace(t) {
    var p = t.play;
    var lang = window.LLK2_I18N.getLang();
    var titleEl = document.getElementById("llk2-play-title");
    var popoutEl = document.getElementById("llk2-play-popout");
    var popoutLbl = document.getElementById("llk2-play-popout-lbl");
    var assetsLbl = document.getElementById("llk2-play-assets-lbl");
    var dlLbl = document.getElementById("llk2-play-dl-lbl");
    var tipsTitle = document.getElementById("llk2-play-tips-title");
    var tipsList = document.getElementById("llk2-play-tips-list");
    var footerEl = viewRoot.querySelector(".cps-footer-note");
    if (titleEl) titleEl.textContent = p.title;
    if (popoutEl) popoutEl.href = "play/?lang=" + encodeURIComponent(lang) + "&theme=" + encodeURIComponent(currentTheme);
    if (popoutLbl) popoutLbl.textContent = p.openFullBtn;
    if (assetsLbl) assetsLbl.textContent = p.assetsLink;
    if (dlLbl) dlLbl.textContent = p.downloadsLink;
    if (tipsTitle) tipsTitle.textContent = p.tipsTitle;
    if (tipsList) tipsList.innerHTML = p.tips.map(function (item) { return "<li>" + item + "</li>"; }).join("");
    if (footerEl) footerEl.textContent = t.meta.footerNote;

    if (lang !== lastSyncedPlayLang) {
      lastSyncedPlayLang = lang;
      var playFrame = document.getElementById("llk2-play-iframe");
      if (playFrame && playFrame.contentWindow) {
        try {
          playFrame.contentWindow.postMessage({ type: "llk2-lang", lang: lang }, window.location.origin);
        } catch (_) {}
      }
    }
  }

  // 3. ABOUT (personal.htm: 600px #0080FF bordered table with 【...】 azure headers)
  function renderAbout(t) {
    var html = '<div class="cps-page-600 theme-red-links">';
    html += '<table class="cps-box-azure"><tbody>';
    t.about.sections.forEach(function (sec) {
      html += "<tr><th>" + esc(sec.title) + "</th></tr>";
      html += "<tr><td>" + sec.html + "</td></tr>";
    });
    html += "</tbody></table>";
    html += renderFooter(t);
    html += "</div>";
    return html;
  }

  // 4. FEATURES (menu_pc.htm: red notice box + #0000FF/#0080FF/#BBFFFF catalog tables)
  function renderFeatures(t) {
    var f = t.features;
    var html = '<div class="cps-page-600 theme-magenta-links">';

    // Top Red Notice Box
    html += '<table class="cps-box-red"><tbody>';
    html += "<tr><th>" + esc(f.noticeTitle) + "</th></tr>";
    html += "<tr><td><ul>" + f.noticeItems.map(function (li) { return "<li>" + li + "</li>"; }).join("") + "</ul></td></tr>";
    html += "</tbody></table>";

    // Table 1: Three Frontends + Launcher
    html += '<div class="cps-table-wrap"><table class="cps-table-cyan"><thead>';
    html += '<tr class="row-banner"><th colspan="4">' + esc(f.frontendsBanner) + "</th></tr>";
    html += '<tr class="row-subhead">' + f.frontendsCols.map(function (c) { return "<th>" + esc(c) + "</th>"; }).join("") + "</tr>";
    html += "</thead><tbody>";
    f.frontendsRows.forEach(function (row) {
      var idx = registerShot(row.thumb.src, row.thumb.caption);
      html += "<tr>";
      html += '<td class="col-center cps-nowrap"><strong><code>' + esc(row.name) + "</code></strong></td>";
      html += "<td>" + row.desc + "</td>";
      html += '<td class="col-center"><button type="button" class="cps-shot-thumb-btn" data-shot-idx="' + idx + '" title="' + esc(t.meta.clickZoom) + '">';
      html += '<img class="cps-shot-thumb" src="' + esc(row.thumb.src) + '" alt="' + esc(row.thumb.caption) + '" loading="lazy"></button></td>';
      html += '<td class="col-center">' + esc(row.license) + "</td>";
      html += "</tr>";
    });
    html += "</tbody></table></div>";

    // Table 2: Remastered vs 1999 VB5
    html += '<div class="cps-table-wrap"><table class="cps-table-cyan is-zebra"><thead>';
    html += '<tr class="row-banner"><th colspan="3">' + esc(f.compareBanner) + "</th></tr>";
    html += '<tr class="row-subhead">' + f.compareCols.map(function (c) { return "<th>" + esc(c) + "</th>"; }).join("") + "</tr>";
    html += "</thead><tbody>";
    f.compareRows.forEach(function (r) {
      html += "<tr>";
      html += '<td class="col-center cps-cell-blue" style="width:18%;">' + esc(r[0]) + "</td>";
      html += '<td style="width:36%;">' + esc(r[1]) + "</td>";
      html += '<td style="width:46%;">' + esc(r[2]) + "</td>";
      html += "</tr>";
    });
    html += "</tbody></table></div>";

    // Table 3: Keyboard & Gamepad Controls
    html += '<div class="cps-table-wrap"><table class="cps-table-cyan is-zebra"><thead>';
    html += '<tr class="row-banner"><th colspan="3">' + esc(f.controlsBanner) + "</th></tr>";
    html += '<tr class="row-subhead">' + f.controlsCols.map(function (c) { return "<th>" + esc(c) + "</th>"; }).join("") + "</tr>";
    html += "</thead><tbody>";
    f.controlsRows.forEach(function (r) {
      html += "<tr>";
      html += '<td class="col-center cps-cell-blue" style="width:22%;">' + esc(r[0]) + "</td>";
      html += '<td style="width:30%;"><strong>' + esc(r[1]) + "</strong></td>";
      html += '<td style="width:48%;">' + esc(r[2]) + "</td>";
      html += "</tr>";
    });
    html += "</tbody></table></div>";

    html += renderFooter(t);
    html += "</div>";
    return html;
  }

  // 5. DOWNLOADS (menu_ppc.htm + d4s.htm download rows + live GitHub API)
  function renderDownloads(t) {
    var d = t.downloads;
    var rel = window.LLK2_RELEASES.getState();
    var fmtSize = window.LLK2_RELEASES.formatSize;

    var statusText = rel.source === "live"
      ? d.statusLive.replace("{tag}", rel.tag).replace("{date}", rel.date)
      : d.statusFallback.replace("{tag}", rel.tag).replace("{date}", rel.date);

    var html = '<div class="cps-page-600 theme-red-links">';

    // Top Red Notice Box
    html += '<table class="cps-box-red"><tbody>';
    html += "<tr><th>" + esc(d.noticeTitle) + "</th></tr>";
    html += "<tr><td><ul>" + d.noticeItems.map(function (li) { return "<li>" + li + "</li>"; }).join("") + "</ul></td></tr>";
    html += "</tbody></table>";

    // Live GitHub Status Bar
    html += '<div class="cps-release-status"><span>' + esc(statusText) + "</span></div>";

    // 4-Platform Packages Table
    var order = ["linux-x86_64", "linux-aarch64", "win-x64", "win-arm64"];
    html += '<div class="cps-table-wrap"><table class="cps-table-cyan is-zebra"><thead>';
    html += '<tr class="row-banner"><th colspan="3">' + esc(d.tableBanner) + " (" + esc(rel.tag) + ")</th></tr>";
    html += '<tr class="row-subhead">' + d.tableCols.map(function (c) { return "<th>" + esc(c) + "</th>"; }).join("") + "</tr>";
    html += "</thead><tbody>";

    order.forEach(function (key) {
      var a = rel.assets[key];
      var info = d.pkgDescriptions[key];
      if (!a || !info) return;
      html += "<tr>";
      html += '<td class="col-center cps-cell-blue" style="width:22%;">' + esc(info.platform) + "</td>";
      html += '<td style="width:36%;">';
      html += '<div class="cps-dl-row" style="margin:0;">';
      html += '<img class="cps-gif" src="assets/img/download.gif" width="32" height="32" alt="">';
      html += '<a href="' + esc(a.url) + '" target="_blank" rel="noopener"><u>' + esc(a.name) + "</u></a>";
      html += "</div>";
      html += '<div style="margin-top:3px;font-size:9.5pt;">﹝' + esc(rel.tag) + " · " + esc(fmtSize(a.size)) + "﹞</div>";
      html += "</td>";
      html += '<td style="width:42%;">' + info.desc + "</td>";
      html += "</tr>";
    });
    html += "</tbody></table></div>";

    // Classic Freeware & SHA256SUMS section
    html += '<div class="cps-section-bar"><img class="cps-gif" src="assets/img/hdowna.gif" width="37" height="22" alt=""><span>' + esc(d.checksumTitle) + "</span></div>";
    html += '<div class="cps-dl-free-line"><span>' + esc(d.freewareLine) + '</span><img class="cps-gif" src="assets/img/free.gif" width="40" height="30" alt="FREE"></div>';

    var shaAsset = rel.assets.sha256;
    html += '<div class="cps-dl-row">';
    html += '<img class="cps-gif" src="assets/img/download.gif" width="32" height="32" alt="">';
    html += '<a href="' + esc(shaAsset ? shaAsset.url : rel.htmlUrl) + '" target="_blank" rel="noopener"><u>&nbsp;' + esc(d.checksumLinkLabel) + "&nbsp;</u></a>";
    html += '<span class="cps-brackets">﹝' + esc(rel.tag) + " · " + esc(shaAsset ? fmtSize(shaAsset.size) : "") + "﹞</span>";
    html += '&nbsp;|&nbsp;<a href="' + esc(rel.htmlUrl) + '" target="_blank" rel="noopener">&nbsp;' + esc(d.releasePageLabel) + "&nbsp;</a>";
    html += "</div>";

    var verifyCmd = "# Linux:\nsha256sum -c SHA256SUMS.txt\n\n# Windows (PowerShell):\nGet-FileHash KAWAI-LLK2-Remastered-" + rel.tag + "-windows-x64.zip -Algorithm SHA256";
    html += '<p style="margin:10px 0 4px 0;"><strong>' + esc(d.verifyCmdTitle) + "</strong></p>";
    html += '<pre class="cps-code-block">' + esc(verifyCmd) + "</pre>";

    // Build from source
    html += '<hr class="cps-hr">';
    html += '<div class="cps-section-bar"><img class="cps-gif" src="assets/img/hdowna.gif" width="37" height="22" alt=""><span>' + esc(d.buildTitle) + "</span></div>";
    html += "<p>" + d.buildNote + "</p>";
    var cloneCmd = "git clone --recursive -b remastered https://github.com/hmtheboy154/llk2-re.git\ncd llk2-re";
    html += '<pre class="cps-code-block">' + esc(cloneCmd) + "</pre>";

    html += renderFooter(t);
    html += "</div>";
    return html;
  }

  // 6. ASSETS & MODS (menu_java.htm / history-style header + black-bordered spec tables)
  function renderAssets(t) {
    var a = t.assets;
    var modsShotIdx = registerShot("assets/screenshots/launcher_mods.png", a.shotCaption);

    var html = '<div class="cps-page-600 theme-red-links">';
    html += '<div class="cps-page-header"><h1 class="cps-title-main">' + esc(a.title) + "</h1></div>";
    html += '<div class="cps-intro-azure">' + a.introParagraphs.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + "</div>";

    // Launcher Mods Tab Screenshot
    html += '<div class="cps-shot-wrap">';
    html += '<button type="button" class="cps-shot-btn" data-shot-idx="' + modsShotIdx + '" title="' + esc(t.meta.clickZoom) + '">';
    html += '<img class="cps-shot-img" src="assets/screenshots/launcher_mods.png" alt="' + esc(a.shotCaption) + '" loading="lazy">';
    html += "</button>";
    html += '<div class="cps-shot-caption">' + esc(a.shotCaption) + '<br><span class="cps-shot-zoom">' + esc(t.meta.clickZoom) + "</span></div>";
    html += "</div>";

    // Table 1: Supported EXEs & SHA-256 with Copy buttons
    html += '<div class="cps-table-wrap"><table class="cps-table-black"><colgroup><col style="width:28%;"><col style="width:20%;"><col style="width:52%;"></colgroup><thead>';
    html += '<tr class="row-banner"><th colspan="3">' + esc(a.hashBanner) + "</th></tr>";
    html += '<tr class="row-colhead"><th>' + esc(a.hashCols[0]) + "</th><th>" + esc(a.hashCols[1]) + "</th><th>" + esc(a.hashCols[2]) + "</th></tr>";
    html += "</thead><tbody>";
    a.hashRows.forEach(function (r) {
      html += "<tr>";
      html += '<td class="col-center">' + r.ver + "</td>";
      html += '<td class="col-center"><strong><code>' + esc(r.file) + "</code></strong></td>";
      html += '<td class="col-left">';
      html += '<div class="cps-hash-row"><code class="cps-hash-code">' + esc(r.sha) + "</code>";
      html += '<button type="button" class="cps-copy-btn" data-copy="' + esc(r.sha) + '">' + esc(t.meta.copyShaBtn) + "</button></div>";
      html += "</td>";
      html += "</tr>";
    });
    html += "</tbody></table></div>";

    // Table 2: Extraction Methods
    html += '<div class="cps-table-wrap"><table class="cps-table-black"><colgroup><col style="width:24%;"><col style="width:76%;"></colgroup><thead>';
    html += '<tr class="row-banner"><th colspan="2">' + esc(a.extractBanner) + "</th></tr>";
    html += '<tr class="row-colhead"><th>' + esc(a.extractCols[0]) + "</th><th>" + esc(a.extractCols[1]) + "</th></tr>";
    html += "</thead><tbody>";
    a.extractRows.forEach(function (r) {
      html += "<tr>";
      html += '<td class="col-center">' + r[0] + "</td>";
      html += '<td class="col-left">' + r[1] + "</td>";
      html += "</tr>";
    });
    html += "</tbody></table></div>";

    // Table 3: Storage Priority
    html += '<div class="cps-table-wrap"><table class="cps-table-black"><colgroup><col style="width:12%;"><col style="width:46%;"><col style="width:42%;"></colgroup><thead>';
    html += '<tr class="row-banner"><th colspan="3">' + esc(a.storageBanner) + "</th></tr>";
    html += '<tr class="row-colhead"><th>' + esc(a.storageCols[0]) + "</th><th>" + esc(a.storageCols[1]) + "</th><th>" + esc(a.storageCols[2]) + "</th></tr>";
    html += "</thead><tbody>";
    a.storageRows.forEach(function (r) {
      html += "<tr>";
      html += '<td class="col-center cps-cell-blue">' + esc(r[0]) + "</td>";
      html += '<td class="col-left">' + r[1] + "</td>";
      html += '<td class="col-left">' + r[2] + "</td>";
      html += "</tr>";
    });
    html += "</tbody></table></div>";

    // Table 4: OST / SoundFont / Mod Studio / Locales
    html += '<div class="cps-table-wrap"><table class="cps-table-black"><colgroup><col style="width:24%;"><col style="width:76%;"></colgroup><thead>';
    html += '<tr class="row-banner"><th colspan="2">' + esc(a.extrasBanner) + "</th></tr>";
    html += "</thead><tbody>";
    a.extrasRows.forEach(function (r) {
      html += "<tr>";
      html += '<td class="col-center cps-cell-blue">' + esc(r.title) + "</td>";
      html += '<td class="col-left">' + r.html + "</td>";
      html += "</tr>";
    });
    html += "</tbody></table></div>";

    html += renderFooter(t);
    html += "</div>";
    return html;
  }

  // 7. HISTORY (history.htm: ◎ Title ◎ + #0080FF intro + black-bordered 3-col table)
  function renderHistory(t) {
    var h = t.history;
    var html = '<div class="cps-page-600 theme-red-links">';
    html += '<div class="cps-page-header"><h1 class="cps-title-main">' + esc(h.title) + "</h1></div>";
    html += '<div class="cps-intro-azure">' + h.introParagraphs.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + "</div>";

    html += '<div class="cps-table-wrap"><table class="cps-table-black"><colgroup><col style="width:25%;"><col style="width:16%;"><col style="width:59%;"></colgroup><thead>';
    html += '<tr class="row-banner"><th colspan="3">' + esc(h.tableBanner) + "</th></tr>";
    html += '<tr class="row-colhead">';
    html += "<th>" + esc(h.cols[0]) + "</th>";
    html += "<th>" + esc(h.cols[1]) + "</th>";
    html += "<th>" + esc(h.cols[2]) + "</th>";
    html += "</tr></thead><tbody>";

    h.rows.forEach(function (r) {
      html += "<tr>";
      html += '<td class="col-center cps-cell-red">' + r.name + "</td>";
      html += '<td class="col-center">' + esc(r.date) + "</td>";
      html += '<td class="col-left">' + esc(r.desc);
      if (r.bullets && r.bullets.length) {
        html += '<ul class="cps-list">' + r.bullets.map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("") + "</ul>";
      }
      html += "</td></tr>";
    });

    html += "</tbody></table></div>";
    html += renderFooter(t);
    html += "</div>";
    return html;
  }

  // 8. FAQ (faq.htm: red-bordered TOC box + zebra #BBFFFF/#88FFFF 2-col Q&A table)
  function renderFaq(t) {
    var fq = t.faq;
    var html = '<div class="cps-page-600 theme-magenta-links">';

    // Top Red-Bordered TOC Box
    html += '<table class="cps-box-red"><tbody>';
    html += "<tr><th>" + esc(fq.tocTitle) + "</th></tr>";
    html += "<tr><td>" + esc(fq.tocIntro) + "<ul>";
    fq.items.forEach(function (item) {
      html += '<li><a href="#faq/' + esc(item.id) + '">' + esc(item.q) + "</a></li>";
    });
    html += "</ul></td></tr></tbody></table>";

    // Zebra Cyan Q&A Table
    html += '<div class="cps-table-wrap"><table class="cps-table-cyan is-zebra"><thead>';
    html += '<tr class="row-subhead">';
    html += '<th style="width:30%;">' + esc(fq.cols[0]) + "</th>";
    html += '<th style="width:70%;">' + esc(fq.cols[1]) + "</th>";
    html += "</tr></thead><tbody>";
    fq.items.forEach(function (item) {
      html += '<tr id="faq-' + esc(item.id) + '">';
      html += '<td class="col-q"><strong>[' + esc(item.id) + "]</strong> " + esc(item.q) + "</td>";
      html += '<td class="col-a">' + item.aHtml + "</td>";
      html += "</tr>";
    });
    html += "</tbody></table></div>";

    html += renderFooter(t);
    html += "</div>";
    return html;
  }

  // 9. LINKS (link.htm: red/blue intro + black-bordered 2-col table with #0000FF header)
  function renderLinks(t) {
    var lk = t.links;
    var html = '<div class="cps-page-600 theme-red-links">';
    html += '<div class="cps-link-intro">';
    html += '<div class="cps-link-intro-red">' + esc(lk.introRed) + "</div>";
    html += '<div class="cps-link-intro-blue">' + esc(lk.introBlue) + "</div>";
    html += "</div>";

    html += '<div class="cps-table-wrap"><table class="cps-table-black"><colgroup><col style="width:150px;"><col></colgroup><thead>';
    html += '<tr class="row-colhead-blue">';
    html += "<th>" + esc(lk.cols[0]) + "</th>";
    html += "<th>" + esc(lk.cols[1]) + "</th>";
    html += "</tr></thead><tbody>";

    lk.items.forEach(function (item) {
      html += "<tr>";
      html += '<td class="col-center"><a href="' + esc(item.url) + '" target="_blank" rel="noopener">&nbsp;' + item.name + "&nbsp;</a></td>";
      html += '<td class="col-left">' + item.desc + "</td>";
      html += "</tr>";
    });

    html += "</tbody></table></div>";
    html += renderFooter(t);
    html += "</div>";
    return html;
  }

  /* ------------------------------------------------------------------------
     Main View Render Pipeline
     ------------------------------------------------------------------------ */

  function renderCurrentView(scrollMode) {
    var route = parseRoute();
    var t = window.LLK2_I18N.getData();
    currentShots = [];

    renderChrome(route.section);

    // Preserve active WebAssembly game iframe on language/release background updates
    if (route.section === "play" && scrollMode === "preserve" && document.getElementById("llk2-play-iframe")) {
      updatePlayViewInPlace(t);
      return;
    }

    var markup = "";
    switch (route.section) {
      case "news":      markup = renderNews(t); break;
      case "overview":  markup = renderOverview(t); break;
      case "play":      markup = renderPlay(t); break;
      case "about":     markup = renderAbout(t); break;
      case "features":  markup = renderFeatures(t); break;
      case "downloads": markup = renderDownloads(t); break;
      case "assets":    markup = renderAssets(t); break;
      case "history":   markup = renderHistory(t); break;
      case "faq":       markup = renderFaq(t); break;
      case "links":     markup = renderLinks(t); break;
      default:          markup = renderOverview(t); break;
    }

    viewRoot.innerHTML = markup;

    if (route.section === "faq" && route.param) {
      var target = document.getElementById("faq-" + route.param);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }

    if (scrollMode !== "preserve") {
      window.scrollTo(0, 0);
    }
  }

  /* ------------------------------------------------------------------------
     Lightbox Modal Logic
     ------------------------------------------------------------------------ */

  function openLightbox(idx) {
    if (!lightbox || !currentShots.length) return;
    activeShotIdx = ((idx % currentShots.length) + currentShots.length) % currentShots.length;
    updateLightboxContent();
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    if (lbClose) lbClose.focus();
  }

  function updateLightboxContent() {
    var shot = currentShots[activeShotIdx];
    if (!shot) return;
    lightboxImg.src = shot.src;
    lightboxImg.alt = shot.caption;
    lightboxCaption.textContent = shot.caption;
    lbIndex.textContent = (activeShotIdx + 1) + " / " + currentShots.length;
    var multi = currentShots.length > 1;
    lbPrev.hidden = !multi;
    lbNext.hidden = !multi;
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
  }

  /* ------------------------------------------------------------------------
     Mobile Drawer
     ------------------------------------------------------------------------ */

  function setDrawerOpen(open) {
    if (!sidebar || !drawerBackdrop || !menuToggle) return;
    sidebar.classList.toggle("is-open", open);
    drawerBackdrop.hidden = !open;
    menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
  }

  /* ------------------------------------------------------------------------
     Event Bindings
     ------------------------------------------------------------------------ */

  // Language switcher buttons
  if (langSwitcher) {
    langSwitcher.addEventListener("click", function (e) {
      var btn = e.target.closest(".cps-lang-btn");
      if (!btn) return;
      var lang = btn.getAttribute("data-lang");
      window.LLK2_I18N.setLang(lang, true);
    });
  }

  // Theme switcher buttons (Light / Dark)
  if (themeSwitcher) {
    themeSwitcher.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-theme-val]");
      if (!btn) return;
      applyTheme(btn.getAttribute("data-theme-val"), true);
    });
  }

  // Mobile drawer toggle
  if (menuToggle) {
    menuToggle.addEventListener("click", function () {
      var isOpen = sidebar.classList.contains("is-open");
      setDrawerOpen(!isOpen);
    });
  }
  if (drawerBackdrop) {
    drawerBackdrop.addEventListener("click", function () {
      setDrawerOpen(false);
    });
  }

  // Delegated clicks inside main view (lightbox triggers & copy buttons)
  viewRoot.addEventListener("click", function (e) {
    var shotBtn = e.target.closest("[data-shot-idx]");
    if (shotBtn) {
      var idx = parseInt(shotBtn.getAttribute("data-shot-idx"), 10);
      if (!isNaN(idx)) openLightbox(idx);
      return;
    }

    var copyBtn = e.target.closest("[data-copy]");
    if (copyBtn) {
      copyText(copyBtn.getAttribute("data-copy"));
    }
  });

  // Lightbox buttons & backdrop
  if (lightbox) {
    lightbox.addEventListener("click", function (e) {
      if (e.target.hasAttribute("data-close-lightbox")) closeLightbox();
    });
  }
  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lbPrev) lbPrev.addEventListener("click", function () { openLightbox(activeShotIdx - 1); });
  if (lbNext) lbNext.addEventListener("click", function () { openLightbox(activeShotIdx + 1); });

  // Keyboard shortcuts for Lightbox & Drawer
  document.addEventListener("keydown", function (e) {
    if (lightbox && !lightbox.hidden) {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") openLightbox(activeShotIdx - 1);
      else if (e.key === "ArrowRight") openLightbox(activeShotIdx + 1);
      return;
    }
    if (e.key === "Escape" && sidebar && sidebar.classList.contains("is-open")) {
      setDrawerOpen(false);
    }
  });

  // Route change
  window.addEventListener("hashchange", function () {
    setDrawerOpen(false);
    renderCurrentView("top");
  });

  // Language change
  window.LLK2_I18N.onChange(function () {
    renderCurrentView("preserve");
  });

  // Live GitHub Releases update
  window.LLK2_RELEASES.subscribe(function () {
    renderCurrentView("preserve");
  });

  // Initial render + kick off live GitHub Releases fetch
  renderCurrentView("top");
  window.LLK2_RELEASES.fetchLive();
})();
