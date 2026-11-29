/* ==========================================================================
   GitHub Releases Loader + Verified v1.2.0 Static Fallback
   ========================================================================== */

(function () {
  "use strict";

  var REPO = "hmtheboy154/llk2-ur-releases";
  var API_RELEASES = "https://api.github.com/repos/" + REPO + "/releases?per_page=100";
  var API_UNGH = "https://ungh.cc/repos/" + REPO + "/releases";
  var API_SHIELDS = "https://img.shields.io/github/downloads/" + REPO + "/total.json";
  var ALLOWED_DL_PREFIX = "https://github.com/" + REPO + "/releases/download/";
  var ALLOWED_REL_PREFIX = "https://github.com/" + REPO + "/releases/";
  var CACHE_KEY = "llk2_ur_releases_cache_v1";
  var RATELIMIT_KEY = "llk2_ur_gh_ratelimit_until";

  var FALLBACK_TAG = "v1.2.0";
  var FALLBACK_BASE = ALLOWED_DL_PREFIX + FALLBACK_TAG + "/";

  var fallbackState = {
    source: "fallback",
    tag: FALLBACK_TAG,
    date: "2026/11/29",
    htmlUrl: "https://github.com/" + REPO + "/releases/tag/" + FALLBACK_TAG,
    totalDownloads: 0,
    assets: {
      "linux-x86_64": {
        name: "KAWAI-LLK2-Remastered-v1.2.0-x86_64.AppImage",
        url: FALLBACK_BASE + "KAWAI-LLK2-Remastered-v1.2.0-x86_64.AppImage",
        size: 58894840,
        downloads: 0
      },
      "linux-aarch64": {
        name: "KAWAI-LLK2-Remastered-v1.2.0-aarch64.AppImage",
        url: FALLBACK_BASE + "KAWAI-LLK2-Remastered-v1.2.0-aarch64.AppImage",
        size: 58231304,
        downloads: 0
      },
      "win-x64": {
        name: "KAWAI-LLK2-Remastered-v1.2.0-windows-x64.zip",
        url: FALLBACK_BASE + "KAWAI-LLK2-Remastered-v1.2.0-windows-x64.zip",
        size: 77533071,
        downloads: 0
      },
      "win-arm64": {
        name: "KAWAI-LLK2-Remastered-v1.2.0-windows-arm64.zip",
        url: FALLBACK_BASE + "KAWAI-LLK2-Remastered-v1.2.0-windows-arm64.zip",
        size: 73552758,
        downloads: 0
      },
      "sha256": {
        name: "SHA256SUMS.txt",
        url: FALLBACK_BASE + "SHA256SUMS.txt",
        size: 447,
        downloads: 0
      }
    }
  };

  function classifyAsset(name) {
    var lower = String(name || "").toLowerCase();
    if (lower === "sha256sums.txt") return "sha256";
    if (lower.endsWith("x86_64.appimage")) return "linux-x86_64";
    if (lower.endsWith("aarch64.appimage") || lower.endsWith("arm64.appimage")) return "linux-aarch64";
    if (lower.endsWith("windows-x64.zip")) return "win-x64";
    if (lower.endsWith("windows-arm64.zip")) return "win-arm64";
    return null;
  }

  function formatDate(iso) {
    if (!iso) return fallbackState.date;
    var d = new Date(iso);
    if (isNaN(d.getTime())) return fallbackState.date;
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return y + "/" + m + "/" + day;
  }

  function formatSize(bytes) {
    if (!bytes || bytes <= 0) return "";
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  }

  function compareTags(a, b) {
    var pa = String(a || "").replace(/^v/i, "").split(".");
    var pb = String(b || "").replace(/^v/i, "").split(".");
    for (var i = 0; i < Math.max(pa.length, pb.length); i++) {
      var na = parseInt(pa[i] || "0", 10) || 0;
      var nb = parseInt(pb[i] || "0", 10) || 0;
      if (na !== nb) return na > nb ? 1 : -1;
    }
    return 0;
  }

  function safeReadCache() {
    try {
      var raw = window.localStorage.getItem(CACHE_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (!parsed || !parsed.state || !parsed.state.tag || !parsed.state.assets) return null;
      if (compareTags(parsed.state.tag, FALLBACK_TAG) < 0) return null;
      return parsed.state;
    } catch (_) {
      return null;
    }
  }

  function safeWriteCache(st) {
    try {
      window.localStorage.setItem(CACHE_KEY, JSON.stringify({
        savedAt: Date.now(),
        state: st
      }));
    } catch (_) {}
  }

  function getRateLimitUntil() {
    try {
      return parseInt(window.localStorage.getItem(RATELIMIT_KEY) || "0", 10) || 0;
    } catch (_) {
      return 0;
    }
  }

  function setRateLimitUntil(ms) {
    try {
      window.localStorage.setItem(RATELIMIT_KEY, String(ms));
    } catch (_) {}
  }

  var state = safeReadCache() || JSON.parse(JSON.stringify(fallbackState));
  var listeners = [];

  function notify() {
    listeners.forEach(function (fn) {
      try { fn(state); } catch (_) {}
    });
  }

  function normalizeReleases(rawList) {
    if (!Array.isArray(rawList) || rawList.length === 0) return null;

    var totalDl = 0;
    rawList.forEach(function (rel) {
      (rel.assets || []).forEach(function (a) {
        totalDl += (a.download_count != null ? a.download_count : (a.downloadCount || 0));
      });
    });

    var latest = rawList.find(function (r) { return !r.draft && !r.prerelease; }) || rawList[0];
    if (!latest) return null;

    var tag = latest.tag_name || latest.tag || FALLBACK_TAG;
    var mapped = JSON.parse(JSON.stringify(fallbackState.assets));
    (latest.assets || []).forEach(function (a) {
      var rawUrl = a.browser_download_url || a.downloadUrl || "";
      var name = a.name || (rawUrl ? rawUrl.split("/").pop() : "");
      var key = classifyAsset(name);
      if (key) {
        var safeUrl = rawUrl.indexOf(ALLOWED_DL_PREFIX) === 0
          ? rawUrl
          : ALLOWED_DL_PREFIX + encodeURIComponent(tag) + "/" + encodeURIComponent(name);
        mapped[key] = {
          name: name,
          url: safeUrl,
          size: a.size || 0,
          downloads: a.download_count != null ? a.download_count : (a.downloadCount || 0)
        };
      }
    });

    var rawHtmlUrl = latest.html_url || "";
    var safeHtmlUrl = rawHtmlUrl.indexOf(ALLOWED_REL_PREFIX) === 0
      ? rawHtmlUrl
      : ALLOWED_REL_PREFIX + "tag/" + encodeURIComponent(tag);

    return {
      source: "live",
      tag: tag,
      date: formatDate(latest.published_at || latest.publishedAt || latest.created_at || latest.createdAt),
      htmlUrl: safeHtmlUrl,
      totalDownloads: totalDl,
      assets: mapped
    };
  }

  function fetchFromGitHub() {
    return fetch(API_RELEASES, { headers: { Accept: "application/vnd.github+json" } })
      .then(function (res) {
        if (res.status === 403 || res.status === 429) {
          var resetSec = parseInt(res.headers.get("X-RateLimit-Reset") || "0", 10);
          var until = resetSec > 0 ? (resetSec * 1000 + 5000) : (Date.now() + 15 * 60 * 1000);
          setRateLimitUntil(until);
          throw new Error("GitHub rate limited (" + res.status + ")");
        }
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then(function (releases) {
        var next = normalizeReleases(releases);
        if (!next) throw new Error("Empty GitHub releases response");
        return next;
      });
  }

  function parseShieldsCount(raw) {
    if (raw == null) return null;
    var s = String(raw).trim().replace(/,/g, "");
    var m = /^(\d+(?:\.\d+)?)\s*([kmbg])?$/i.exec(s);
    if (!m) return null;
    var num = parseFloat(m[1]);
    if (!isFinite(num)) return null;
    var unit = (m[2] || "").toLowerCase();
    if (unit === "k") num *= 1e3;
    else if (unit === "m") num *= 1e6;
    else if (unit === "b" || unit === "g") num *= 1e9;
    return Math.round(num);
  }

  function fetchFromUngh() {
    return fetch(API_UNGH, { headers: { Accept: "application/json" } })
      .then(function (res) {
        if (!res.ok) throw new Error("ungh HTTP " + res.status);
        return res.json();
      })
      .then(function (payload) {
        var list = payload && Array.isArray(payload.releases) ? payload.releases : null;
        var next = normalizeReleases(list);
        if (!next) throw new Error("Empty ungh releases response");
        return next;
      });
  }

  function fetchFromShields() {
    return fetch(API_SHIELDS, { headers: { Accept: "application/json" } })
      .then(function (res) {
        if (!res.ok) throw new Error("shields HTTP " + res.status);
        return res.json();
      })
      .then(function (payload) {
        var raw = payload && (payload.value != null ? payload.value : payload.message);
        var count = parseShieldsCount(raw);
        if (count == null) throw new Error("Unparseable shields count");
        return count;
      });
  }

  function fetchFromMirrors() {
    var unghP = fetchFromUngh().catch(function () { return null; });
    var shieldsP = fetchFromShields().catch(function () { return null; });
    return Promise.all([unghP, shieldsP]).then(function (results) {
      var unghState = results[0];
      var shieldsCount = results[1];
      if (unghState) {
        if (shieldsCount != null && shieldsCount > unghState.totalDownloads) {
          unghState.totalDownloads = shieldsCount;
        }
        return unghState;
      }
      if (shieldsCount != null) {
        var base = JSON.parse(JSON.stringify(
          (state && state.tag && compareTags(state.tag, FALLBACK_TAG) >= 0) ? state : fallbackState
        ));
        base.source = "live";
        base.totalDownloads = Math.max(base.totalDownloads || 0, shieldsCount);
        return base;
      }
      throw new Error("All release mirrors failed");
    });
  }

  function applyLive(next) {
    if (state && state.source === "live" &&
        typeof state.totalDownloads === "number" &&
        next.totalDownloads < state.totalDownloads) {
      next.totalDownloads = state.totalDownloads;
    }
    var minTagState = (state && state.tag && compareTags(state.tag, FALLBACK_TAG) >= 0)
      ? state
      : fallbackState;
    if (compareTags(next.tag, minTagState.tag) < 0) {
      next.tag = minTagState.tag;
      next.date = minTagState.date;
      next.htmlUrl = minTagState.htmlUrl;
      next.assets = JSON.parse(JSON.stringify(minTagState.assets));
    }
    state = next;
    safeWriteCache(next);
    notify();
  }

  function fetchLive() {
    if (typeof fetch !== "function") return;

    var ghSkipped = Date.now() < getRateLimitUntil();
    var primary = ghSkipped ? fetchFromMirrors : fetchFromGitHub;
    var secondary = ghSkipped ? fetchFromGitHub : fetchFromMirrors;

    primary()
      .then(applyLive)
      .catch(function () {
        return secondary().then(applyLive);
      })
      .catch(function () {
        // Keep cached live state or verified static fallback when offline
      });
  }

  window.LLK2_RELEASES = {
    getState: function () { return state; },
    formatSize: formatSize,
    subscribe: function (fn) { listeners.push(fn); },
    fetchLive: fetchLive
  };
})();
