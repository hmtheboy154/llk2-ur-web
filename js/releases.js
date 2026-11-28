/* ==========================================================================
   GitHub Releases Loader + Verified v1.1.0 Static Fallback
   ========================================================================== */

(function () {
  "use strict";

  var REPO = "hmtheboy154/llk2-ur-releases";
  var API_RELEASES = "https://api.github.com/repos/" + REPO + "/releases?per_page=10";

  var FALLBACK_TAG = "v1.1.0";
  var FALLBACK_BASE = "https://github.com/" + REPO + "/releases/download/" + FALLBACK_TAG + "/";

  var fallbackState = {
    source: "fallback",
    tag: FALLBACK_TAG,
    date: "2026/11/27",
    htmlUrl: "https://github.com/" + REPO + "/releases/tag/" + FALLBACK_TAG,
    totalDownloads: 0,
    assets: {
      "linux-x86_64": {
        name: "KAWAI-LLK2-Remastered-v1.1.0-x86_64.AppImage",
        url: FALLBACK_BASE + "KAWAI-LLK2-Remastered-v1.1.0-x86_64.AppImage",
        size: 58829304,
        downloads: 0
      },
      "linux-aarch64": {
        name: "KAWAI-LLK2-Remastered-v1.1.0-aarch64.AppImage",
        url: FALLBACK_BASE + "KAWAI-LLK2-Remastered-v1.1.0-aarch64.AppImage",
        size: 58157576,
        downloads: 0
      },
      "win-x64": {
        name: "KAWAI-LLK2-Remastered-v1.1.0-windows-x64.zip",
        url: FALLBACK_BASE + "KAWAI-LLK2-Remastered-v1.1.0-windows-x64.zip",
        size: 77578366,
        downloads: 0
      },
      "win-arm64": {
        name: "KAWAI-LLK2-Remastered-v1.1.0-windows-arm64.zip",
        url: FALLBACK_BASE + "KAWAI-LLK2-Remastered-v1.1.0-windows-arm64.zip",
        size: 73535524,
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

  var state = JSON.parse(JSON.stringify(fallbackState));
  var listeners = [];

  function notify() {
    listeners.forEach(function (fn) {
      try { fn(state); } catch (_) {}
    });
  }

  function fetchLive() {
    if (typeof fetch !== "function") return;
    fetch(API_RELEASES, { headers: { Accept: "application/vnd.github+json" } })
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then(function (releases) {
        if (!Array.isArray(releases) || releases.length === 0) return;

        var totalDl = 0;
        releases.forEach(function (rel) {
          (rel.assets || []).forEach(function (a) {
            if (classifyAsset(a.name) !== "sha256") {
              totalDl += (a.download_count || 0);
            }
          });
        });

        var latest = releases.find(function (r) { return !r.draft && !r.prerelease; }) || releases[0];
        if (!latest) return;

        var mapped = JSON.parse(JSON.stringify(fallbackState.assets));
        (latest.assets || []).forEach(function (a) {
          var key = classifyAsset(a.name);
          if (key) {
            mapped[key] = {
              name: a.name,
              url: a.browser_download_url,
              size: a.size || 0,
              downloads: a.download_count || 0
            };
          }
        });

        state = {
          source: "live",
          tag: latest.tag_name || FALLBACK_TAG,
          date: formatDate(latest.published_at || latest.created_at),
          htmlUrl: latest.html_url || fallbackState.htmlUrl,
          totalDownloads: totalDl,
          assets: mapped
        };
        notify();
      })
      .catch(function () {
        // Silently keep verified static fallback when offline or rate-limited
      });
  }

  window.LLK2_RELEASES = {
    getState: function () { return state; },
    formatSize: formatSize,
    subscribe: function (fn) { listeners.push(fn); },
    fetchLive: fetchLive
  };
})();
