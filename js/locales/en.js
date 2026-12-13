/* English (en) locale for llk2-ur companion website */
window.LLK2_LOCALES = window.LLK2_LOCALES || {};

window.LLK2_LOCALES["en"] = {
  meta: {
    siteTitle: "KAWAI連連看2 — Unofficial Remaster",
    menuToggle: "Menu",
    since: "Since 2026/11",
    best: "Best 800x600",
    counterLabel: "Total Downloads",
    counterFallbackLabel: "Release {tag}",
    counterTitle: "Total GitHub Releases download count",
    counterFallbackTitle: "Release counter (offline fallback)",
    copied: "Copied to clipboard!",
    copyBtn: "Copy",
    copyShaBtn: "Copy SHA-256",
    themeLight: "Light",
    themeDark: "Dark",
    clickZoom: "(Click screenshot to view full framed window)",
    footerNote: "KAWAI連連看2 — Unofficial Remaster (llk2-ur) Companion Site | Classic early-2000s layout paying tribute to CHEN PROGRAM STUDY. Original code is CC0-1.0; no copyrighted game assets are distributed."
  },
  nav: [
    { id: "news",      label: "News" },
    { id: "overview",  label: "Overview" },
    { id: "play",      label: "Play Now!" },
    { id: "about",     label: "About" },
    { id: "features",  label: "Features" },
    { id: "downloads", label: "Downloads" },
    { id: "assets",    label: "Assets/Mods" },
    { id: "history",   label: "History" },
    { id: "faq",       label: "FAQ" },
    { id: "links",     label: "Links" }
  ],
  news: {
    heading: "Latest News",
    entries: [
      {
        date: "2026/12/14",
        highlight: "KAWAI連連看2 — Unofficial Remaster v1.2.1 Released! Accuracy Audit, Audio Resampling & UI Stability Fixes!",
        bullets: [
          "Resolved 9 accuracy and stability findings from the weekly audit against <code>D4s.exe (v1.02)</code>: snapshotted pre-flash time bonuses (preventing negative bonuses near 600 s), ignored cancel input during the 200 ms match flash, matched VB5 banker's rounding on the timer bar, and centered custom-sized mod backgrounds dynamically.",
          "Upgraded audio playback across Desktop &amp; WebAssembly: added smooth resampling for non-44.1 kHz OST files (<code>.flac</code>/<code>.wav</code>/<code>.mp3</code>), safe <code>&gt;2</code>-channel stereo downmixing, and mid-song MIDI program/controller replay when hot-swapping <code>.sf2</code> SoundFonts on desktop.",
          "Hardened UI &amp; save stability: fixed an out-of-bounds hint overlay crash and stale deadlock hints in <code>llk2-imgui</code>/WASM, fixed modal lockups when timeout occurs while dialogs are open in <code>llk2-bui</code>, and guarded <code>HighScoreTable</code> parsing against corrupt/malformed files. Grab the update on <a href=\"#downloads\">Downloads</a> or try it live in <a href=\"#play\">Play Now!</a>."
        ]
      },
      {
        date: "2026/11/29",
        highlight: "KAWAI連連看2 — Unofficial Remaster v1.2.0 Released! Classic v1.02 Accuracy Audit & WAV OST Streaming!",
        bullets: [
          "Completed a deep procedure-by-procedure gameplay &amp; audio accuracy audit against unpacked <code>D4s.exe (v1.02)</code>: preserved sub-second elapsed milliseconds during rapid-click match fast-forwarding and matched classic Win32 <code>sndPlaySoundA</code> monophonic WAV SFX cut-off.",
          "Added native lossless <code>.wav</code> OST streaming (<code>dr_wav</code>) alongside <code>.flac</code> and <code>.mp3</code> for custom soundtrack folders (<code>assets/ost/101..103.wav</code>).",
          "Refined UI parity across all frontends: corrected Stage 7's gravity shift label to <strong>Gather Left/Right</strong>, bound <code>F2</code> to New Game in <code>llk2-qt</code>, and left unpopulated high-score rows blank like classic <code>Form_Table</code>. Grab all 4 native 64-bit packages on <a href=\"#downloads\">Downloads</a>."
        ]
      },
      {
        date: "2026/11/27",
        highlight: "KAWAI連連看2 — Unofficial Remaster v1.1.0 Released! Full Keyboard & Gamepad Support!",
        bullets: [
          "All three game frontends (<code>llk2-qt</code>, <code>llk2-imgui</code>, <code>llk2-bui</code>) now feature seamless <strong>Keyboard (Arrow Keys / WASD)</strong> and <strong>SDL3/SDL2 Gamepad</strong> play (Xbox, PlayStation DualSense, Switch Pro, and Steam Deck).",
          "Added a smart empty-cell auto-skip board cursor with a crisp cyan/white frame that switches effortlessly with mouse hover, toggleable SFX-driven haptic rumble (ON by default in Settings), and live connected Controller readout in the <code>F12</code> Inspector.",
          "Fixed a keyboard focus issue in <code>llk2-bui</code> after mouse tile clicks and shipped all 4 native 64-bit packages (Linux x86_64/aarch64 AppImage, Windows x64/arm64 ZIP). Visit <a href=\"#downloads\">Downloads</a> to grab the update."
        ]
      },
      {
        date: "2026/11/26",
        highlight: "v1.0.0 Cross-Platform 64-Bit Release Published — Classic 1999/2002 Gameplay Reborn!",
        bullets: [
          "First automated CI release featuring <code>llk2-qt</code> and the standalone <code>llk2-launcher</code> &amp; Mod Pack Studio, complete with <code>SHA256SUMS.txt</code>.",
          "Preserves all 7 classic stages, 6 gravity shift patterns, <code>CheckLink0..3</code> (≤ 2 turns), VB5 <code>Rnd</code> LCG shuffling, and pixel-exact <code>SRCAND</code>/<code>SRCPAINT</code> compositing, while introducing Endless Mode, Borderless Fullscreen, 4 languages, and 3 audio backends.",
          "First-time player? Visit <a href=\"#assets\">Assets/Mods</a> and drag-and-drop your own copy of <code>D4s.exe</code> or <code>lianliankan2.ExE</code> into the launcher for instant local extraction."
        ]
      },
      {
        date: "2026/11/20",
        highlight: "100% Clean-Room VB5 Decompilation (v1.02 & v1.00-cn) & Headless Test Suite Completed!",
        bullets: [
          "Audited all 57 native procedures across official Traditional Chinese <code>D4s.exe (v1.02)</code> and Casm's Simplified Chinese <code>lianliankan2.ExE (v1.00-cn)</code>; the recovered VB5 sources live on <a href=\"https://github.com/hmtheboy154/llk2-re/tree/main\" target=\"_blank\" rel=\"noopener\">llk2-re (main branch)</a>.",
          "Core engine <code>libllk2_core</code> passes all 8 automated headless <code>ctest</code> suites covering scoring, timers, shuffling, edge-click fixes, and exact 120-byte legacy <code>d4s.hst</code> compatibility."
        ]
      }
    ]
  },
  overview: {
    title: "◎ KAWAI連連看2 — Unofficial Remaster ◎",
    latestPrefix: "Latest Version: ",
    quickPlay: "Play Now!",
    quickDownloads: "Downloads",
    quickFeatures: "Features",
    quickAssets: "Asset Setup Guide",
    shots: [
      {
        section: "Screenshot 1 — Title Screen",
        src: "assets/screenshots/qt_title.png",
        caption: "llk2-qt classic Title Screen in a native desktop window (supports 1×–3× & Free Resize)"
      },
      {
        section: "Screenshot 2 — Classic Gameplay",
        src: "assets/screenshots/qt_gameplay.png",
        caption: "llk2-qt 16×9 classic board showing the cyan keyboard/gamepad auto-skip tile cursor"
      },
      {
        section: "Screenshot 3 — F12 Inspector & Hint Assistant",
        src: "assets/screenshots/qt_inspector.png",
        caption: "Non-modal F12 Inspector displaying live stage state, SoundFont backend, Controller status, and spoiler-safe hints"
      },
      {
        section: "Screenshot 4 — Standalone Launcher & Asset Preview",
        src: "assets/screenshots/launcher_play.png",
        caption: "llk2-launcher: frontend picker, live Title & 42 composited 3D tile previews, and 21-file Integrity Check"
      }
    ],
    rulesSection: "Game Rules & Modes",
    rulesShot: {
      src: "assets/screenshots/qt_rules_en.png",
      caption: "Localized Game Rules window (preserves the classic tile path diagrams with localized English & Vietnamese text)"
    },
    rulesText: "Faithful to CHEN PROGRAM STUDY's beloved KAWAI連連看2 (KAWAI Link-Link 2): match two identical tiles (including the 4 Flower & 4 Season match groups) on the 16×9 (144-tile) board using a clear path of at most 2 right-angle turns. Conquer all 7 consecutive classic stages (Static, Shift Up, Down, Left, Right, Split Left/Right, Gather Left/Right), or open the brand-new Endless Mode to loop all or specific stages with optional No Time Limit and Unlimited Shuffle!",
    sysReqSection: "System Requirements & Controls",
    sysReqItems: [
      "<strong>Supported Platforms</strong>: Linux (x86_64 &amp; aarch64 AppImage, glibc 2.35+) and Windows 10/11 (64-bit x64 &amp; ARM64 ZIP).",
      "<strong>Controls</strong>: Mouse, Keyboard, and Gamepads.",
      "<strong>Languages</strong>: Built-in Traditional Chinese (<code>zh-TW</code>), Simplified Chinese (<code>zh-CN</code>), English (<code>en</code>), and Vietnamese (<code>vi</code>) with automatic OS locale detection and live switching.",
      "<strong>Audio</strong>: Bundled <code>GeneralUser-GS</code> SoundFont MIDI synth out of the box, plus Native OS MIDI and lossless FLAC/WAV/MP3 OST streaming."
    ],
    noticeTitle: "Important Notice",
    noticeParagraphs: [
      "This open-source project ships only newly authored C++20 / SDL3 / SDL2 / Qt 6 code and executables. <strong>No copyrighted original sprites, backgrounds, sound effects, MIDI tracks, or commercial OST files are included.</strong>",
      "<span class=\"cps-warn-red\">Before playing, prepare your own copy of the original freeware D4s.exe (v1.02) or lianliankan2.ExE (v1.00-cn), then drag and drop it into llk2-launcher → Assets &amp; Mods for automatic SHA-256 verification and local extraction!</span>",
      "Windows release executables are unsigned open-source builds generated directly by GitHub Actions. If Windows SmartScreen displays \"Windows protected your PC\" on first run, click More info → Run anyway, and verify downloads against SHA256SUMS.txt."
    ],
    changelogPrefix: "Latest Release ",
    changelogItems: [
      "<strong>v1.2.1 (2026.12.14)</strong> Fixed late-stage pre-flash bonus &amp; cancel-during-flash edge cases, matched VB5 banker's rounding &amp; dynamic mod background centering, added non-44.1 kHz OST resampling &amp; desktop mid-song SoundFont hot-swap replay, fixed hint/modal/leaderboard stability across Qt/ImGui/BUI/WASM, and polished OST labels.",
      "<strong>v1.2.0 (2026.11.29)</strong> Added lossless .wav OST streaming, refined classic v1.02 rapid-click timer precision and monophonic WAV SFX cut-off, fixed Stage 7 label (Gather Left/Right), bound F2 in llk2-qt, and matched blank empty leaderboard rows.",
      "<strong>v1.1.0 (2026.11.27)</strong> Added full Keyboard and SDL3/SDL2 Gamepad support across all 3 frontends, smart empty-cell auto-skip cursor, toggleable rumble (ON by default), live Controller status in F12 Inspector, and fixed llk2-bui mouse-click keyboard focus.",
      "<strong>v1.0.0 (2026.11.26)</strong> Initial 4-target 64-bit cross-platform release with 100% v1.02 gameplay parity, Endless Mode, 1×–3× &amp; Free Resize scaling, Borderless Fullscreen, 3 audio backends, 4 languages, legacy d4s.hst compatibility, and llk2-launcher Mod Pack Studio."
    ],
    downloadSection: "Software Downloads",
    freewareText: "Free & open-source software (original code released under CC0-1.0)",
    dlAllLink: "View all 4 platform downloads, SHA256SUMS & build instructions"
  },
  play: {
    title: "◎ Play KAWAI連連看2 in Your Browser (WebAssembly) ◎",
    openFullBtn: "Open Full Page",
    assetsLink: "Asset Setup Guide",
    downloadsLink: "Desktop Downloads",
    tipsTitle: "WebAssembly Edition Notes (llk2-imgui · SDL3 · WebGL)",
    tips: [
      "<strong>100% local in your browser</strong>: Drop your own original <code>D4s.exe (v1.02)</code>, <code>lianliankan2.ExE (v1.00-cn)</code>, <code>.zip</code>, or Mod Pack folder once — unpacked assets, settings, and high scores persist locally in your browser's <strong>IndexedDB</strong>.",
      "<strong>On-demand GeneralUser-GS SoundFont (31 MB)</strong>: Starts instantly with a lightweight built-in synth; open <strong>Settings → Music Playback Device → Download GeneralUser-GS.sf2 (31 MB)...</strong> inside the game anytime to stream &amp; cache the full General MIDI SoundFont.",
      "<strong>Full controls &amp; legacy saves</strong>: Supports Mouse (Right-click to cancel), Keyboard (Arrows / WASD / Enter / Tab / F2 / F11 / F12), Web Gamepads, custom OST audio, and <code>d4s.hst</code> Import/Export."
    ]
  },
  about: {
    sections: [
      {
        title: "【About This Project】",
        html: "Project: KAWAI連連看2 - Unofficial Remaster (<code>llk2-ur</code>) · <a href=\"https://github.com/hmtheboy154/llk2-re/tree/remastered\" target=\"_blank\" rel=\"noopener\">GitHub (remastered)</a><br>Maintainer: <a href=\"https://github.com/hmtheboy154\" target=\"_blank\" rel=\"noopener\"><strong>hmtheboy154</strong></a> (built in collaboration with AI)<br>Site Launched: November 2026<br><br>This project preserves the childhood classic <em>KAWAI連連看2</em> as a fast, accurate, native 64-bit experience on modern Linux and Windows desktops — keeping every nuance of its original mechanics, timing, and charm intact."
      },
      {
        title: "【Architecture & Open-Source Licensing】",
        html: "The remaster is cleanly split into modular layers:<ul class=\"cps-list\"><li><strong>libllk2_core</strong>: Zero-UI pure C++20 engine implementing the exact 18×11 board, CheckLink0..3, VB5 Rnd LCG, all 7 stage gravity shifts, and 120-byte legacy <code>d4s.hst</code> I/O.</li><li><strong>libllk2_media</strong>: SDL3/SDL2 renderer (pixel-exact Win32 BitBlt <code>SRCAND</code>/<code>SRCPAINT</code> compositing), TinySoundFont synthesizer, Native OS MIDI, lossless OST streaming, and lock-free WAV SFX mixing.</li><li><strong>Three UI Frontends + Standalone Launcher</strong>: <code>llk2-qt</code> (primary Qt 6 UI), <code>llk2-imgui</code> (lightweight Dear ImGui), <code>llk2-bui</code> (Blender-styled UI), and <code>llk2-launcher</code> (Mod Pack Studio).</li></ul><br>All original code is dedicated to the public domain under <strong>CC0-1.0 Universal</strong>. The optional <code>llk2-bui</code> frontend links against GPL-3.0-or-later BUI and is strictly isolated into its own target — official releases ship only <code>llk2-qt</code> and <code>llk2-launcher</code>, free of GPL obligations."
      },
      {
        title: "【Credits & Tribute】",
        html: "Special thanks to <strong>CHEN PROGRAM STUDY (Chen Yi-Chin / 陳一進)</strong> for creating the original Windows 95/98 freeware game that became part of so many childhoods, and to <strong>Casm of LLK.cn</strong> (formerly LoveSnow.com) for the beloved <code>v1.00-cn</code> Simplified Chinese edition.<br><br>Echoing the original CPS author's motto from <em>About the Author</em>: creating compact, portable, fun puzzle games — because happiness is what matters most!"
      }
    ]
  },
  features: {
    noticeTitle: "Notes on Frontends & Compatibility",
    noticeItems: [
      "All three frontends (<code>llk2-qt</code>, <code>llk2-imgui</code>, <code>llk2-bui</code>) share the exact same <code>libllk2_core</code> engine, <code>config.json</code> settings, and <code>scores.json</code> leaderboard.",
      "Official prebuilt releases bundle <code>llk2-qt</code> and <code>llk2-launcher</code>; <code>llk2-imgui</code> and <code>llk2-bui</code> can be built optionally from source."
    ],
    frontendsBanner: "THREE DESKTOP FRONTENDS & STANDALONE LAUNCHER",
    frontendsCols: ["Binary", "Toolkit & Highlights", "Preview", "License"],
    frontendsRows: [
      {
        name: "llk2-qt",
        desc: "<strong>Primary Desktop Frontend</strong> (Qt 6 Widgets + SDL3/SDL2). Native OS menus and dialogs, automatic CJK/Vietnamese font fallback. Shipped in official releases.",
        thumb: { src: "assets/screenshots/qt_gameplay.png", caption: "llk2-qt native desktop window gameplay" },
        license: "CC0-1.0"
      },
      {
        name: "llk2-imgui",
        desc: "<strong>Lightweight Single-Window Frontend</strong> (SDL3/SDL2 + Dear ImGui + FreeType). Crisp merged Latin/Vietnamese/CJK FreeType atlas with minimal overhead.",
        thumb: { src: "assets/screenshots/imgui_gameplay.png", caption: "llk2-imgui lightweight single-window gameplay" },
        license: "CC0-1.0"
      },
      {
        name: "llk2-bui",
        desc: "<strong>Blender-Styled Frontend</strong> (BUI <code>bui::kit</code>, optional build target). Switchable Blender Dark/Light themes, Blender File Browser, and tool-window Inspector.",
        thumb: { src: "assets/screenshots/bui_gameplay.png", caption: "llk2-bui Blender Dark theme gameplay" },
        license: "GPL-3.0-or-later (isolated)"
      },
      {
        name: "llk2-launcher",
        desc: "<strong>Standalone Launcher &amp; Mod Pack Studio</strong> (Qt 6). Drag-and-drop EXE/ZIP extractor, SHA-256 verification, 42-tile preview, lossless sprite/background editor, settings, scores &amp; diagnostics.",
        thumb: { src: "assets/screenshots/launcher_mods.png", caption: "llk2-launcher Assets & Mods tab" },
        license: "CC0-1.0"
      }
    ],
    compareBanner: "REMASTERED VS ORIGINAL 1999 VB5 COMPARISON",
    compareCols: ["Category", "Original 1999 VB5 (v1.02 / v1.00-cn)", "Unofficial Remaster"],
    compareRows: [
      ["Platforms", "Windows 95/98/XP (32-bit VB5 + Win32 GDI)", "Linux, Windows (native 64-bit C++20 + SDL3/SDL2)"],
      ["UI Frontends", "Single fixed VB5 Win32 form", "3 separate frontends (Qt 6 / Dear ImGui / BUI) + standalone llk2-launcher"],
      ["Game Modes", "Classic 7-stage campaign only", "Classic 7-stage campaign + Endless Mode (All Levels bag-shuffle or Specific Level(s) Loop, optional No Time Limit & Unlimited Shuffle)"],
      ["Input & Controls", "Mouse only", "Mouse + Keyboard (Arrows/WASD/Tab/Enter) + Gamepads (auto-skip cursor + toggleable rumble)"],
      ["Display & Scaling", "Fixed 768×550 window", "1×, 1.5×, 2×, 3×, aspect-locked Free Resize, Nearest / Bilinear filters, Borderless Fullscreen (F11 / Alt+Enter)"],
      ["Languages", "Hardcoded Big5 (v1.02) or GBK (v1.00-cn)", "Built-in zh-TW, zh-CN, en, vi with OS auto-detect, localized Game Rules overlays & custom locales/*.json"],
      ["Music & Audio", "Win32 MCI MIDI + PlaySound (Error 70 loop bug in v1.00-cn)", "3 backends (Embedded GeneralUser-GS SoundFont, Native OS MIDI, Lossless FLAC/WAV/MP3 OST) + per-track toggles + lock-free WAV mixer"],
      ["High Scores", "C:\\Windows\\d4s.hst (fixed 8-byte ANSI names)", "UTF-8 scores.json (full Unicode names) + exact 120-byte legacy d4s.hst Import/Export"],
      ["Storage Layout", "Writes directly to C:\\Windows\\ & temp folder", "Unified OS user folder (~/.local/share/llk2, %APPDATA%\\llk2) + one-file Portable Mode (portable.txt)"],
      ["Inspector / Hints", "None", "Non-modal F12 Inspector / spoiler-safe Hint Assistant (with live Controller readout)"],
      ["Modding & Assets", "Packed inside EXE (ASPack + VB5 FRX/PE)", "External assets/ & mods/<pack>/ managed via llk2-launcher Mod Studio (built-in lossless tile/mask generator)"]
    ],
    controlsBanner: "MOUSE, KEYBOARD & GAMEPAD CONTROLS",
    controlsCols: ["Device", "Keys / Buttons", "Action"],
    controlsRows: [
      ["Mouse", "Left Click / Right Click", "Select or match two identical tiles (≤ 2 turns) / Cancel current selection"],
      ["Keyboard (Move)", "Arrows / WASD / Tab / Shift+Tab", "Smart auto-skip cursor to next occupied tile (wraps at edges) / Jump next or previous remaining tile in scan order"],
      ["Keyboard (Action)", "Enter / Space / Backspace / Esc", "Select or match tile (or start game on Title Screen) / Cancel selection or dismiss dialog"],
      ["Global Hotkeys", "F2 / F11 (Alt+Enter) / F12", "Start New Game (from title) / Toggle Borderless Fullscreen / Toggle F12 Inspector"],
      ["Gamepad (Move)", "D-Pad / Left Stick / LB / RB", "Auto-skip tile cursor with hold-to-repeat / Jump previous or next remaining tile"],
      ["Gamepad (Action)", "A (Cross) or RT / B (Circle) or LT", "Select/match tile, start game, dismiss stage modals / Cancel selection or dismiss dialogs"],
      ["Gamepad (Extra)", "X/Y (Square/Triangle) / Back / Start", "Toggle Hint Pair board highlight / Toggle F12 Inspector / Start New Game (rumble toggleable in Settings)"]
    ]
  },
  downloads: {
    noticeTitle: "Download & Installation Notes",
    noticeItems: [
      "<strong>Original assets are not bundled</strong>: Launch <code>llk2-launcher</code> → <strong>Assets &amp; Mods</strong> and drag-and-drop your own <code>D4s.exe (v1.02)</code> or <code>lianliankan2.ExE (v1.00-cn)</code> to extract assets locally (see <a href=\"#assets\">Assets/Mods</a>).",
      "<strong>Upgrade safely without losing data</strong>: Official packages omit <code>portable.txt</code> by default so your assets, mods, settings, and high scores stay safely in your user data directory. Create an empty <code>portable.txt</code> beside the binary to opt into Portable Mode.",
      "<strong>Windows SmartScreen</strong>: Open-source builds are unsigned and produced directly by GitHub Actions. If prompted on first run, click <strong>More info → Run anyway</strong> and verify files with <code>SHA256SUMS.txt</code>."
    ],
    statusLoading: "Contacting GitHub Releases for latest version metadata...",
    statusLive: "Synced live with GitHub Releases: {tag} (Published: {date})",
    statusFallback: "Showing verified cached release: {tag} (Published: {date} · Used automatically when offline or rate-limited)",
    tableBanner: "OFFICIAL 64-BIT RELEASE PACKAGES",
    tableCols: ["Platform / Arch", "Package Download & Size", "Entrypoint & Data Directory"],
    pkgDescriptions: {
      "linux-x86_64": {
        platform: "Linux (x86_64)",
        desc: "Bundles <code>llk2-launcher</code> &amp; <code>llk2-qt</code> (built on Ubuntu 22.04 for glibc 2.35+). Defaults to launcher; pass <code>--qt</code> to open game directly. Data: <code>~/.local/share/llk2</code>"
      },
      "linux-aarch64": {
        platform: "Linux (aarch64 / ARM64)",
        desc: "Native ARM64 AppImage for ARM Linux desktops &amp; SBCs (Raspberry Pi 4/5, etc.) with <code>llk2-launcher</code> &amp; <code>llk2-qt</code>. Data: <code>~/.local/share/llk2</code>"
      },
      "win-x64": {
        platform: "Windows 10/11 (x64)",
        desc: "Self-contained MSYS2 UCRT64 + SDL3 zip with all DLLs and embeddable Python 3 (zero external installs required). Run <code>llk2-launcher.exe</code> or <code>llk2-qt.exe</code>. Data: <code>%APPDATA%\\llk2</code>"
      },
      "win-arm64": {
        platform: "Windows 10/11 (ARM64)",
        desc: "Native MSYS2 CLANGARM64 Windows zip for Snapdragon / ARM64 PCs with all DLLs and embeddable Python 3. Data: <code>%APPDATA%\\llk2</code>"
      }
    },
    freewareLine: "Free & open-source software (CC0-1.0)",
    checksumTitle: "Checksums & GitHub Release Page",
    checksumLinkLabel: "Download SHA256SUMS.txt",
    releasePageLabel: "Open Full GitHub Releases Page",
    verifyCmdTitle: "Verify SHA-256 checksums locally:",
    buildTitle: "Building from Source (llk2-imgui & llk2-bui)",
    buildNote: "To compile <code>llk2-imgui</code> or optional Blender-themed <code>llk2-bui</code>, clone the <code>remastered</code> branch with submodules and follow <code>docs/BUILD_FOR_LINUX.md</code> or <code>docs/BUILD_FOR_WINDOWS.md</code>:"
  },
  assets: {
    title: "◎ Assets, OST, SoundFonts & Mod Packs ◎",
    introParagraphs: [
      "KAWAI連連看2 — Unofficial Remaster distributes source code and clean binaries only. No copyrighted images, icons, sound effects, MIDIs, or commercial OST tracks are bundled. Extract all 21 required files locally in seconds from your own copy of the original freeware executable.",
      "Once extracted, you can import lossless OST audio, load any custom .sf2 SoundFont, or customize tiles and backgrounds visually in the built-in Mod Pack Studio."
    ],
    shotCaption: "llk2-launcher Assets & Mods tab: drag-and-drop EXE/ZIP extraction with SHA-256 check and built-in Mod Pack Studio",
    hashBanner: "【 Supported Original Executables & SHA-256 Verification 】",
    hashCols: ["Edition", "Filename", "Expected SHA-256"],
    hashRows: [
      {
        ver: "Official Traditional Chinese (v1.02)<br><a href=\"https://web.archive.org/web/20060423174908/http://myweb.hinet.net:80/home4/cps-chen/history/d4s/d4s.htm\" target=\"_blank\" rel=\"noopener\">CHEN PROGRAM STUDY Archive</a>",
        file: "D4s.exe",
        sha: "72c8a9882badac35faf618e40b751d4c11d1f1cdf935fb94043c41afdba64c7a"
      },
      {
        ver: "Unofficial Simplified Chinese (v1.00-cn)<br><a href=\"http://www.llk.cn/LLK2/\" target=\"_blank\" rel=\"noopener\">LLK.cn</a>",
        file: "lianliankan2.ExE",
        sha: "d5306b7fdc3125259d49cee9054eaffebf67237f9240da82b244b932af7c919b"
      }
    ],
    extractBanner: "【 Two Extraction Methods (Pure Python 3 Stdlib — No Wine Needed) 】",
    extractCols: ["Method", "Instructions"],
    extractRows: [
      [
        "Option A<br><strong>GUI Launcher (Recommended)</strong>",
        "Start <code>llk2-launcher</code> → open the <strong>Assets &amp; Mods</strong> tab → drag and drop <code>D4s.exe</code>, <code>lianliankan2.ExE</code>, or a <code>.zip</code> archive containing it → confirm the green SHA-256 verification badge → click <strong>Extract to Default assets/</strong>. Switch to the <strong>Play</strong> tab to verify the live Title &amp; 42-tile previews!"
      ],
      [
        "Option B<br><strong>Command Line</strong>",
        "Unpacks ASPack completely in memory using pure Python 3 standard library (no pip packages needed):<pre class=\"cps-code-block\"># Extract into ./assets/ (Portable / local folder)\npython3 tools/extract_assets.py D4s.exe -o assets\n\n# Extract directly into Linux user folder (supports .zip and --ost)\npython3 tools/extract_assets.py D4s.zip -o ~/.local/share/llk2/assets --ost ./OST</pre>"
      ]
    ],
    storageBanner: "【 Data Directory Resolution & Portable Mode 】",
    storageCols: ["Priority", "Trigger", "Active Data Directory"],
    storageRows: [
      ["1", "CLI flag <code>--data-dir &lt;dir&gt;</code>", "Specified <code>&lt;dir&gt;</code>"],
      ["2", "Environment variable <code>LLK2_DATA_DIR</code>", "<code>$LLK2_DATA_DIR</code>"],
      ["3", "<strong>Portable Mode</strong>: empty <code>portable.txt</code> beside binary / <code>$APPIMAGE</code>, or writable local folder containing <code>assets/</code> or <code>config.json</code>", "That local writable folder (fully self-contained)"],
      ["4", "<strong>Standard OS User Directory</strong> (default for official packages)", "Linux: <code>~/.local/share/llk2</code><br>Windows: <code>%APPDATA%\\llk2</code>"]
    ],
    extrasBanner: "【 Optional Upgrades: Lossless OST, Custom SoundFonts, Mods & Translations 】",
    extrasRows: [
      {
        title: "Lossless OST Audio",
        html: "<div class=\"cps-ost-block\"><p>The three classic BGM tracks correspond to:</p><ul class=\"cps-list\"><li><strong>101</strong> — Michael P. Sirotkin: <em>Aquarelle</em></li><li><strong>102</strong> — Miyuki Nakajima: <em>Sora to Kimi no Aida ni</em></li><li><strong>103</strong> — Air Supply: <em>Making Love Out Of Nothing At All</em></li></ul><p>See the <a href=\"https://archive.org/details/0_pVh1BFkfw0AihZxQ7EIPAQ3YYA4X4BIQCLfLD8Q1bf\" target=\"_blank\" rel=\"noopener\">Internet Archive OST collection</a>.</p><p>Place your own <code>101..103.{flac,wav,mp3}</code> files into <code>assets/ost/</code> (or import via <code>llk2-launcher</code>), then select <strong>Lossless OST Audio</strong> in Settings.</p></div>"
      },
      {
        title: "Custom SoundFont (.sf2 / .sf3)",
        html: "Ships with <strong>GeneralUser-GS.sf2</strong> synthesized via TinySoundFont for immediate rich General MIDI on every OS. Swap in any custom <code>.sf2</code> / <code>.sf3</code> live via <strong>Settings → Music Playback Device</strong> or in the launcher Settings tab."
      },
      {
        title: "Mod Pack Studio (mods/)",
        html: "In <code>llk2-launcher</code> → <strong>Assets &amp; Mods</strong>, click <strong>New Mod Pack...</strong> to clone your base pack into <code>mods/&lt;name&gt;/</code>. Replacing any Tile Sprite (#0–41) uses a built-in lossless C++/Qt generator that preserves PNG alpha (or keys opaque corners), centers art at 32×32, and writes clean <code>SRCAND</code>/<code>SRCPAINT</code> masks into a lossless 24-bit <code>Pic_MjData_Picture.bmp</code> (<code>360×612</code>, 9×5 grid of <code>40×50</code> cells). Also supports swapping <code>600×450</code> stage backgrounds, <code>500×375</code> title screen, WAVs, and MIDIs."
      },
      {
        title: "Custom Translations (locales/)",
        html: "Copy <code>locales/en.json</code>, translate it, and drop <code>&lt;lang&gt;.json</code> into <code>&lt;data_dir&gt;/locales/</code> — it appears automatically in the Language menu across all frontends. Optional localized Game Rules images go in <code>assets/locales/&lt;lang&gt;/Form_Explain_Picture.png</code>."
      }
    ]
  },
  history: {
    title: "◎ Version History ◎",
    introParagraphs: [
      "From CHEN PROGRAM STUDY's original 2002 Visual Basic 5 puzzle classic KAWAI連連看2 written on Windows 98, to our complete clean-room decompilation and modern cross-platform C++20/SDL remaster more than two decades later.",
      "Milestones below are listed newest first, documenting both the Remastered releases and the classic historical lineage."
    ],
    tableBanner: "【 Release Lineage & Development History 】",
    cols: ["Version / Release", "Date", "Summary & Changelog"],
    rows: [
      {
        name: "llk2-ur v1.2.1<br>(Remaster)",
        date: "Dec 2026",
        desc: "Weekly v1.02 accuracy audit fixes, OST resampling, SoundFont hot-swap replay, and UI/save hardening across Desktop & WebAssembly.",
        bullets: [
          "Snapshotted pre-flash time bonus near 600 s, ignored cancel_selection() during active 200 ms flashes, matched VB5 banker's rounding on the timer bar, and dynamically centered custom-sized title/stage backgrounds.",
          "Added 44.1 kHz resampling and >2-channel downmix for custom FLAC/WAV/MP3 OST streams, fixed mono >2048-frame clipping, and backported mid-song SoundFont MIDI state replay to desktop.",
          "Bounds-checked ImGui/WASM hint overlay and cleared stale deadlock hints, drained queued timeout modals in llk2-bui / prevented modal stacking in llk2-imgui, and hardened HighScoreTable parsing & player name trimming."
        ]
      },
      {
        name: "llk2-ur v1.2.0<br>(Remastered)",
        date: "Nov 2026",
        desc: "Classic v1.02 accuracy audit refinements, lossless WAV OST streaming, and UI parity polish.",
        bullets: [
          "Added native .wav OST streaming via dr_wav alongside .flac and .mp3.",
          "Preserved sub-tick elapsed ms during rapid-click pair fast-forwarding and matched Win32 sndPlaySoundA monophonic WAV SFX cut-off.",
          "Corrected Stage 7 shift label to Gather Left/Right across all 4 locales, bound F2 to New Game in llk2-qt, and left empty high-score rows blank like Form_Table."
        ]
      },
      {
        name: "llk2-ur v1.1.0<br>(Remastered)",
        date: "Nov 2026",
        desc: "Major input upgrade adding full Keyboard and Gamepad/Controller play across all frontends.",
        bullets: [
          "Added smart empty-cell auto-skip cursor for Arrow Keys / WASD and SDL3/SDL2 controllers (with Tab / LB / RB scan-order jump).",
          "Added toggleable SFX-driven controller rumble (ON by default) and live connected Controller readout in F12 Inspector.",
          "Fixed llk2-bui keyboard focus loss after mouse clicks with a new regression test.",
          "Published all 4 native 64-bit targets: Linux (x86_64, aarch64) AppImage & Windows (x64, arm64) ZIP."
        ]
      },
      {
        name: "llk2-ur v1.0.0<br>(Remastered)",
        date: "Nov 2026",
        desc: "First official 64-bit cross-platform release (C++20 + SDL3/SDL2 + Qt 6).",
        bullets: [
          "100% v1.02 gameplay parity: 7 classic stages, 6 gravity shifts, VB5 Rnd LCG, 200ms lightning flash, pixel-exact compositing, and 120-byte d4s.hst compatibility.",
          "Launched three UI frontends (llk2-qt, llk2-imgui, llk2-bui) plus standalone llk2-launcher & Mod Pack Studio.",
          "Added Endless Mode, Borderless Fullscreen, 1×–3× & Free Resize scaling, 4 languages, F12 Inspector, and 3 audio backends."
        ]
      },
      {
        name: "llk2-re (main)<br>VB5 Decompilation",
        date: "Oct–Nov 2026",
        desc: "Complete clean-room disassembly and source reconstruction of D4s.exe (v1.02) and lianliankan2.ExE (v1.00-cn).",
        bullets: [
          "Authored pure Python 3 in-memory ASPack unpacker and VB5 FRX/PE asset extractor.",
          "Audited all 57 native procedures and verified exact behavioral equivalence inside a fresh Wine VB5 testbench."
        ]
      },
      {
        name: "KAWAI連連看2<br>v1.00-cn (Simplified)",
        date: "2002–2003",
        desc: "Beloved Simplified Chinese localization (lianliankan2.ExE) by Casm of LLK.cn (formerly LoveSnow.com).",
        bullets: [
          "Preserved all original visuals and audio while inheriting the early pre-v1.01 MCI MIDI loop Error 70 bug on Windows NT/2000/XP (completely fixed in Remastered)."
        ]
      },
      {
        name: "KAWAI連連看2<br>Original V1.00–V1.02",
        date: "Feb–Aug 2002",
        desc: "Original release by CHEN PROGRAM STUDY (D4s.exe) featuring a 16×9 board with 7 consecutive gravity-shifting stages.",
        bullets: [
          "V1.01 (2002.08.01): Fixed background MIDI playback on Windows NT/2000 and mouse/canvas desync.",
          "V1.02 (2002.08.09): Fixed out-of-bounds array error when clicking board margins (the primary accuracy baseline for Remastered)."
        ]
      }
    ]
  },
  faq: {
    tocTitle: "Frequently Asked Questions",
    tocIntro: "Answers to common questions about downloads, asset extraction, controls, storage, and cross-platform play (click to jump):",
    cols: ["Question", "Answer"],
    items: [
      {
        id: "Q011",
        q: "Will you port later versions like KAWAI 2003, 2004, or 2005?",
        aHtml: "No — there are no plans to port those later versions, for two main reasons:<ul class=\"cps-list\"><li><strong>Less personal familiarity:</strong> I didn't play or spend nearly as much time with those later editions compared to <strong>KAWAI連連看2</strong>.</li><li><strong>Text baked into image assets:</strong> All of those newer versions embed their UI text directly inside the graphics. Supporting localization or modding would require either manipulating the image files directly or drawing overlays on top of them — neither of which is a clean approach in my opinion.</li></ul>"
      },
      {
        id: "Q010",
        q: "Why aren't the original sprites, sound effects, and MIDI music included in the download?",
        aHtml: "The original Pokémon sprites, backgrounds, and MIDI tracks remain subject to third-party and original author copyrights. To keep this project strictly legal and clean (<code>CC0-1.0</code>), we distribute code and binaries only. Grab your own copy of the original freeware <code>D4s.exe (v1.02)</code> or <code>lianliankan2.ExE (v1.00-cn)</code> and drop it into <code>llk2-launcher</code> → <strong>Assets &amp; Mods</strong> to extract locally in seconds (see <a href=\"#assets\">Assets/Mods</a>)."
      },
      {
        id: "Q009",
        q: "Windows SmartScreen says \"Windows protected your PC\" — is the download safe?",
        aHtml: "Yes. As a free community open-source project without a paid commercial EV signing certificate, fresh Windows executables trigger SmartScreen until reputation builds. Every official release is built transparently by GitHub Actions from public source and ships with <code>SHA256SUMS.txt</code> so downloads can be independently verified. Click <strong>More info → Run anyway</strong> on first launch."
      },
      {
        id: "Q008",
        q: "Why is there no \"Pause\" button in Classic Mode?",
        aHtml: "We preserved the original creator's exact design philosophy! On the original CHEN PROGRAM STUDY website, <strong>FAQ Q008</strong> explained:<br><em>\"Each stage takes only a short time, intermission rests already exist between stages, and omitting Pause preserves leaderboard fairness. Since casual games are meant to pass the time, if something important comes up, take care of real life first — you can always set a new high score later!\"</em><br><br>Want a relaxed session you can step away from anytime? Open <strong>Game → Endless Mode</strong> and check <strong>No Time Limit (Relaxed)</strong> — Endless runs never overwrite Classic High Scores!"
      },
      {
        id: "Q007",
        q: "How do I play with Keyboard or a Controller (Xbox / DualSense / Switch Pro)?",
        aHtml: "Supported out of the box since <strong>v1.1.0</strong>! Press <strong>Arrow Keys / WASD</strong> or plug in any SDL-compatible gamepad (hot-plug works mid-game). The cyan/white cursor automatically skips empty cells; press <strong>Enter / Space</strong> (<code>A</code> / Cross / <code>RT</code>) to select/match, <strong>Backspace / Esc</strong> (<code>B</code> / Circle / <code>LT</code>) to cancel, and <strong>Tab</strong> (<code>LB</code> / <code>RB</code>) to jump between remaining tiles. Controller rumble is ON by default (toggle under <strong>Settings → Controller Rumble</strong>), and <code>F12</code> shows your active controller name."
      },
      {
        id: "Q006",
        q: "Where are my assets, settings, and scores stored? How do I enable Portable Mode?",
        aHtml: "Official packages store everything in one clean OS user folder:<ul class=\"cps-list\"><li><strong>Linux</strong>: <code>~/.local/share/llk2</code> (or <code>$XDG_DATA_HOME/llk2</code>)</li><li><strong>Windows</strong>: <code>%APPDATA%\\llk2</code> (never touches <code>C:\\Windows\\</code>!)</li></ul>To run completely portably from a USB drive or self-contained folder, simply create an empty file named <strong><code>portable.txt</code></strong> right beside the <code>.AppImage</code> or <code>llk2-launcher.exe</code>."
      },
      {
        id: "Q005",
        q: "Can I import my old d4s.hst high score file from the 1999 Windows game?",
        aHtml: "Yes! While Remastered uses UTF-8 <code>scores.json</code> for full Unicode player names, it includes exact 120-byte legacy <code>d4s.hst</code> Import and Export inside <code>llk2-launcher</code> → <strong>High Scores</strong> (and in the game's leaderboard dialogs)."
      },
      {
        id: "Q004",
        q: "Why are there 3 frontends (llk2-qt, llk2-imgui, llk2-bui), yet official releases ship llk2-qt only?",
        aHtml: "Two reasons: first, it keeps downloads simple for everyday players by shipping the most full-featured native UI (<code>llk2-qt</code> + <code>llk2-launcher</code>); second, <code>llk2-bui</code> links against the <strong>GPL-3.0-or-later</strong> BUI toolkit, so excluding it from official binaries keeps prebuilt releases completely free of GPL obligations. Power users can compile <code>llk2-imgui</code> or <code>llk2-bui</code> anytime from source."
      },
      {
        id: "Q003",
        q: "The original game often had silent or crashing MIDI on Windows XP/10 — how is audio improved?",
        aHtml: "Remastered bundles <strong>TinySoundFont</strong> with <strong>GeneralUser-GS.sf2</strong> by default, synthesizing crisp General MIDI identically across Linux and Windows with zero OS MIDI driver quirks (eliminating <code>v1.00-cn</code>'s Error 70 MIDI loop crash). You can also switch live to any custom <code>.sf2</code>, Native OS MIDI, or lossless FLAC/WAV/MP3 OST tracks, and toggle Tracks 101–103 individually."
      },
      {
        id: "Q002",
        q: "Will upgrading to a newer release overwrite my extracted assets, mods, or high scores?",
        aHtml: "No! Standard user-directory storage keeps your personal data completely separate from the AppImage or Windows ZIP folder. Simply replace the binaries to upgrade. If you opted into Portable Mode, just keep your existing <code>assets/</code>, <code>mods/</code>, <code>config.json</code>, and <code>scores.json</code> when unpacking the update."
      },
      {
        id: "Q001",
        q: "How can I report a bug, accuracy discrepancy, or contribute a translation?",
        aHtml: "Contributions are always welcome! Translations are plain JSON files — copy <code>locales/en.json</code>, translate it, and drop it into <code>&lt;data_dir&gt;/locales/</code> to test immediately. Open an issue or PR anytime on the <a href=\"https://github.com/hmtheboy154/llk2-re\" target=\"_blank\" rel=\"noopener\">GitHub source repository</a>."
      }
    ]
  },
  links: {
    introRed: "Official repositories, archived CHEN PROGRAM STUDY pages, community editions, and open-source foundations.",
    introBlue: "(Links on the left open in a new tab)",
    cols: ["Site / Project", "Description"],
    items: [
      {
        name: "llk2-re (GitHub)",
        url: "https://github.com/hmtheboy154/llk2-re",
        desc: "Main source repository hosting both <code>remastered</code> (C++20/SDL/Qt6 port) and <code>main</code> (clean-room 1999 VB5 decompilation), released under CC0-1.0."
      },
      {
        name: "llk2-ur-releases",
        url: "https://github.com/hmtheboy154/llk2-ur-releases",
        desc: "Automated CI release repository hosting Linux (x86_64/aarch64) AppImages, Windows (x64/arm64) ZIPs, and SHA256SUMS.txt."
      },
      {
        name: "CHEN PROGRAM STUDY<br>(Wayback Archive)",
        url: "https://web.archive.org/web/20070615052321/http://myweb.hinet.net/home4/cps-chen/main.htm",
        desc: "Internet Archive snapshot of Chen Yi-Chin's classic HiNet portal — the visual inspiration faithfully recreated by this site."
      },
      {
        name: "Original d4s.htm<br>(Wayback Archive)",
        url: "https://web.archive.org/web/20060423174908/http://myweb.hinet.net:80/home4/cps-chen/history/d4s/d4s.htm",
        desc: "Archived official product page for KAWAI連連看2 V1.02 on CHEN PROGRAM STUDY."
      },
      {
        name: "LLK.cn",
        url: "http://www.llk.cn/LLK2/",
        desc: "Home of Casm's classic Simplified Chinese edition <code>lianliankan2.ExE (v1.00-cn)</code> (formerly www.LoveSnow.com)."
      },
      {
        name: "KAWAI連連看 OST<br>(Archive.org)",
        url: "https://archive.org/details/0_pVh1BFkfw0AihZxQ7EIPAQ3YYA4X4BIQCLfLD8Q1bf",
        desc: "Archived soundtrack collection for the three classic BGM tracks, ready for use with Remastered's lossless OST audio backend."
      },
      {
        name: "TinySoundFont",
        url: "https://github.com/schellingb/TinySoundFont",
        desc: "Single-header SoundFont2 synthesizer (MIT) powering Remastered's zero-setup cross-platform General MIDI playback."
      },
      {
        name: "GeneralUser GS",
        url: "https://github.com/mrbumpy409/GeneralUser-GS",
        desc: "Rich General MIDI SoundFont bundled out of the box as <code>soundfont.sf2</code>."
      },
      {
        name: "SDL",
        url: "https://github.com/libsdl-org/SDL",
        desc: "Simple DirectMedia Layer (zlib) powering cross-platform rendering, audio streaming, and gamepad input."
      },
      {
        name: "Qt 6",
        url: "https://www.qt.io/",
        desc: "Cross-platform native desktop GUI framework (LGPL-3.0) powering <code>llk2-qt</code> and <code>llk2-launcher</code>."
      },
      {
        name: "Dear ImGui",
        url: "https://github.com/ocornut/imgui",
        desc: "Lightweight immediate-mode GUI library (MIT) powering the compact single-window <code>llk2-imgui</code> frontend."
      },
      {
        name: "BUI",
        url: "https://github.com/ppmpreetham/BUI",
        desc: "Blender-styled standalone GUI toolkit (GPL-3.0-or-later) powering the optional <code>llk2-bui</code> frontend."
      }
    ]
  }
};
