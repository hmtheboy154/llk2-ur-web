# KAWAI連連看2 — Unofficial Remastered (Companion Website)

Live site: **https://hmtheboy154.github.io/llk2-ur-web/**

Static GitHub Pages website for **[KAWAI連連看2 — Unofficial Remastered](https://github.com/hmtheboy154/llk2-re/tree/remastered)** (`llk2-ur`), faithfully recreating the classic early-2000s **CHEN PROGRAM STUDY (CPS)** HiNet portal aesthetic using modern HTML5, CSS3 Grid, and vanilla JavaScript.

## Highlights

- **Exact Classic CPS Visual Clone**: Rebuilds the 3-pane `main.htm` portal (`70px` top banner featuring **CPS × HMTheBoy154**, `138px` sidebar with 6-digit 7-segment LED download counter, flat `5px`/`1px` double-line `#0080FF` navigation box, 4-language switcher, and retro Light/Dark toggle) along with classic inner page templates (`d4s.htm`, `news.htm`, `personal.htm`, `menu_pc.htm`, `menu_ppc.htm`, `menu_java.htm`, `history.htm`, `faq.htm`, and `link.htm`).
- **Full 4-Language Support**: Automatic browser locale detection with live switching between Traditional Chinese (`zh-TW`), Simplified Chinese (`zh-CN`), English (`en`), and Vietnamese (`vi`), persisted in `localStorage`.
- **Retro Light & Dark Mode**: Classic `#FFFFFF` CPS default plus a deep-slate Dark Mode toggle persisted in `localStorage` with automatic banner switching (`hmtheboy154-banner-black.png` / `hmtheboy154-banner-white.png`).
- **Live GitHub Releases Integration**: Fetches the latest release metadata, download sizes, and total download count from `hmtheboy154/llk2-ur-releases`, with verified static `v1.2.0` fallback data when offline or rate-limited.
- **Play in Browser (WebAssembly)**: Automated GitHub Actions Pages workflow (`.github/workflows/pages.yml`) compiles `llk2-imgui` straight from `hmtheboy154/llk2-re` (`remastered-wasm` branch) into `play/` (`#play` — **"Play Now!"**) with automatic cache-busting, 100% client-side `D4s.exe`/`lianliankan2.ExE`/ZIP/Mod extraction into IndexedDB, and on-demand `GeneralUser-GS.sf2` SoundFont streaming with a live progress bar — keeping this repository completely free of checked-in `.wasm`/`.data` binaries.
- **Zero Dependencies / Lightweight Static Source**: Pure HTML, CSS, and vanilla JS for the portal shell, paired with automated Emscripten WebAssembly deployment via GitHub Pages.

## Updating the WebAssembly Build

Whenever `hmtheboy154/llk2-re`'s `remastered-wasm` branch is updated:
1. Trigger **Actions → Build WASM & Deploy GitHub Pages → Run workflow** (or push any update to `main` in this repo), or run:
   ```bash
   gh workflow run pages.yml -R hmtheboy154/llk2-ur-web
   ```
2. GitHub Actions automatically builds `llk2-imgui` with Emscripten (SDL3 + FreeType), applies commit-hash cache-busting to `play/`, and deploys to GitHub Pages. Players' locally cached assets, SoundFont, settings, and high scores in IndexedDB are preserved across updates.

## Local Preview

```bash
python3 -m http.server 8000
# Open http://localhost:8000
```

## Licensing & Asset Attribution

- **Original website code (`index.html`, `css/`, `js/`)**: Released under **CC0-1.0 Universal** (Public Domain).
- **Classic retro GIFs (`assets/img/logo01.gif`, `hot.gif`, `hdowna.gif`, `free.gif`, `download.gif`, `0.gif`–`9.gif`)**: Preserved from the archived **CHEN PROGRAM STUDY (CPS)** website as a nostalgic tribute. Not covered by `CC0-1.0`.
- **Personal banners (`assets/img/hmtheboy154-banner-*.png`)**: Authored for HMTheBoy154.
- **Screenshots (`assets/screenshots/*.png`)**: Gameplay and launcher screenshots captured locally using extracted classic game assets. No copyrighted game executables, spritesheets, WAVs, MIDIs, or commercial OST audio are distributed in this repository.
