/* Traditional Chinese (zh-TW) locale for llk2-ur companion website */
window.LLK2_LOCALES = window.LLK2_LOCALES || {};

window.LLK2_LOCALES["zh-TW"] = {
  meta: {
    siteTitle: "KAWAI連連看2 — Unofficial Remaster",
    menuToggle: "選單",
    since: "Since 2026/11",
    best: "Best 800x600",
    counterLabel: "累計下載次數",
    counterFallbackLabel: "發行版本 {tag}",
    counterTitle: "GitHub Releases 累計下載次數",
    counterFallbackTitle: "發行版本計數器（離線顯示）",
    copied: "已複製到剪貼簿！",
    copyBtn: "複製",
    copyShaBtn: "複製 SHA-256",
    themeLight: "淺色",
    themeDark: "深色",
    clickZoom: "（點擊圖片可放大檢視完整視窗）",
    footerNote: "KAWAI連連看2 — Unofficial Remaster (llk2-ur) 專案網站｜版面風格致敬 2000 年代 CHEN PROGRAM STUDY 經典個人網頁，原始程式碼採 CC0-1.0 釋出，不散佈任何原版受版權保護素材。"
  },
  nav: [
    { id: "news",      label: "最新訊息" },
    { id: "overview",  label: "遊戲介紹" },
    { id: "play",      label: "立即遊玩！" },
    { id: "about",     label: "關於專案" },
    { id: "features",  label: "功能比較" },
    { id: "downloads", label: "檔案下載" },
    { id: "assets",    label: "素材模組" },
    { id: "history",   label: "版本歷史" },
    { id: "faq",       label: "常見問題" },
    { id: "links",     label: "相關連結" }
  ],
  news: {
    heading: "最新訊息",
    entries: [
      {
        date: "2026/12/14",
        highlight: "KAWAI連連看2 — Unofficial Remaster v1.2.1 正式發布！精準度校準、OST 重取樣與介面穩定性強化！",
        bullets: [
          "完成本週 9 項原版 <code>D4s.exe (v1.02)</code> 精準度與穩定性修正：鎖定消除閃爍前之剩餘時間加分（避免 600 秒壓線出現負分）、修正 200 ms 消除閃爍時按取消鍵中斷音效問題、計時條改採 VB5 銀行家捨入法，並依實際尺寸動態置中自訂模組背景圖。",
          "升級桌面版與 WebAssembly 音訊引擎：非 44.1 kHz 的自訂 OST 音訊（<code>.flac</code>/<code>.wav</code>/<code>.mp3</code>）可自動平滑重取樣並支援多聲道混音，桌面版亦補齊播放中途熱切換 <code>.sf2</code> 音色庫之 MIDI 通道狀態重播。",
          "強化介面與存檔容錯：修正 <code>llk2-imgui</code>/WASM 提示框越界閃退與死局殘留提示、排除 <code>llk2-bui</code> 開啟視窗時逾時凍結問題，並加強高分榜異常檔解析防護。歡迎前往 <a href=\"#downloads\">檔案下載</a> 更新或直接至 <a href=\"#play\">立即遊玩！</a> 體驗。"
        ]
      },
      {
        date: "2026/11/29",
        highlight: "KAWAI連連看2 — Unofficial Remaster v1.2.0 正式發布！原版 v1.02 精準度深度校準與 WAV 原聲帶支援！",
        bullets: [
          "針對原版 <code>D4s.exe (v1.02)</code> 反組譯流程進行深度校準：保留快速連點消除時的毫秒級計時累積，並重現 Win32 <code>sndPlaySoundA</code> 單聲道音效即時切斷手感。",
          "無損 OST 音樂後端除 <code>.flac</code> 與 <code>.mp3</code> 外，正式新增原生 <code>.wav</code> 串流播放支援（<code>dr_wav</code>）。",
          "細節一致性完善：修正第 7 關移動說明為<strong>「左右集中」</strong>、於 <code>llk2-qt</code> 補齊 <code>F2</code> 開新局快捷鍵，並讓排行榜空白欄位完全比照原版 <code>Form_Table</code> 留白顯示。歡迎至 <a href=\"#downloads\">檔案下載</a> 取得更新。"
        ]
      },
      {
        date: "2026/11/27",
        highlight: "KAWAI連連看2 — Unofficial Remaster v1.1.0 正式發布！全面加入鍵盤與遊戲手把支援！",
        bullets: [
          "三大前端（llk2-qt、llk2-imgui、llk2-bui）全面新增<strong>鍵盤方向鍵／WASD</strong> 與 <strong>SDL3／SDL2 遊戲手把</strong>操作（支援 Xbox、PlayStation DualSense、Switch Pro 與 Steam Deck）。",
          "新增智慧型「自動跳過空格」盤面游標與高對比青白外框，可與傳統滑鼠操作無縫切換；內建配對／過關／洗牌觸覺震動回饋（預設開啟，可於設定切換），並在 <code>F12</code> 狀態監視器即時顯示已連線的控制器名稱。",
          "同步修正 <code>llk2-bui</code> 點選棋盤後鍵盤焦點遺失之問題，並提供 4 種 64 位元原生建置（Linux x86_64/aarch64 AppImage、Windows x64/arm64 ZIP），歡迎前往 <a href=\"#downloads\">檔案下載</a> 頁面取得。"
        ]
      },
      {
        date: "2026/11/26",
        highlight: "v1.0.0 跨平台 64 位元初始發行版上線，重現 1999／2002 經典回憶！",
        bullets: [
          "首個自動化建置發行版上線，包含 <code>llk2-qt</code> 桌面主程式與獨立 <code>llk2-launcher</code> 啟動器暨模組工作室，並隨附 <code>SHA256SUMS.txt</code> 校驗檔。",
          "完整還原原版 7 大關卡、6 種重力移動規則、<code>CheckLink0..3</code> 兩折連線演算法、VB5 <code>Rnd</code> 亂數與 <code>SRCAND</code>/<code>SRCPAINT</code> 立體牌面合成，同時新增無盡模式、無邊框全螢幕、多語系切換與 3 種音樂後端。",
          "初次使用請參考 <a href=\"#assets\">素材模組</a> 頁面，直接將自己的原版 <code>D4s.exe</code> 或 <code>lianliankan2.ExE</code> 拖曳進啟動器即可一鍵解包遊玩。"
        ]
      },
      {
        date: "2026/11/20",
        highlight: "完成原版 VB5 執行檔（v1.02 與 v1.00-cn）100% 潔淨室逆向還原與自動化測試！",
        bullets: [
          "針對原版繁中 <code>D4s.exe (v1.02)</code> 與 Casm 簡中版 <code>lianliankan2.ExE (v1.00-cn)</code> 完成全部 57 個程序之反組譯比對，原始 VB5 還原碼保存於 <a href=\"https://github.com/hmtheboy154/llk2-re/tree/main\" target=\"_blank\" rel=\"noopener\">llk2-re (main 分支)</a>。",
          "核心引擎 <code>libllk2_core</code> 通過 8 組無頭 <code>ctest</code> 自動化驗證測試，確保評分、計時、洗牌、邊界修正與傳統 120 位元組 <code>d4s.hst</code> 排行榜完全相容。"
        ]
      }
    ]
  },
  overview: {
    title: "◎ KAWAI連連看2 — 非官方重製版 ◎",
    latestPrefix: "最新版本：",
    quickPlay: "立即線上遊玩！",
    quickDownloads: "前往檔案下載",
    quickFeatures: "完整功能比較",
    quickAssets: "素材解包教學",
    shots: [
      {
        section: "執行畫面一（標題畫面）",
        src: "assets/screenshots/qt_title.png",
        caption: "llk2-qt 經典標題畫面（含桌面視窗框，支援 1×～3× 與自由縮放）"
      },
      {
        section: "執行畫面二（實機遊玩）",
        src: "assets/screenshots/qt_gameplay.png",
        caption: "llk2-qt 16×9 經典盤面與青色鍵盤／手把自動跳格游標"
      },
      {
        section: "執行畫面三（F12 狀態監視器）",
        src: "assets/screenshots/qt_inspector.png",
        caption: "非強制佔用視窗的 F12 狀態監視器：即時顯示關卡、音效後端、控制器名稱與防劇透提示"
      },
      {
        section: "執行畫面四（獨立啟動器與素材預覽）",
        src: "assets/screenshots/launcher_play.png",
        caption: "llk2-launcher 啟動器：自動偵測前端、即時預覽標題圖與 42 種立體牌面並檢查 21 項必要素材"
      }
    ],
    rulesSection: "玩法規則說明",
    rulesShot: {
      src: "assets/screenshots/qt_rules_en.png",
      caption: "多語系遊戲規則視窗（保留原版連線示意圖，並為英文與越南文提供完整本地化文字）"
    },
    rulesText: "玩法完全承襲 CHEN PROGRAM STUDY 的經典《KAWAI連連看2》：在 16×9（144 張）盤面中點選兩張相同圖案（含四花、四季組），只要連線路徑不超過 2 個直角轉折即可消除得分。連續闖過 7 大關卡（固定、上移、下移、左移、右移、左右分離、左右集中），或開啟全新「無盡模式」自由挑選關卡循環練習、自訂無限時間與無限重排！",
    sysReqSection: "系統需求與操作支援",
    sysReqItems: [
      "<strong>支援平台</strong>：Linux（x86_64／aarch64 AppImage，glibc 2.35+）、Windows 10/11（64 位元 x64／ARM64 免安裝壓縮包）。",
      "<strong>操作方式</strong>：滑鼠、鍵盤、遊戲手把。",
      "<strong>介面語言</strong>：內建繁體中文（zh-TW）、簡體中文（zh-CN）、English（en）、Tiếng Việt（vi），首次啟動自動偵測系統語系並支援執行中即時切換。",
      "<strong>音樂音效</strong>：內建 GeneralUser-GS SoundFont 合成器開箱即播 MIDI，亦可切換系統原生 MIDI 或無損 FLAC／WAV／MP3 原聲帶。"
    ],
    noticeTitle: "注意事項",
    noticeParagraphs: [
      "本專案僅釋出以 C++20／SDL3／SDL2／Qt 6 從零重寫之開源程式碼與執行檔，<strong>不包含任何原版遊戲的圖片、音效、MIDI 或商業原聲帶檔案</strong>。",
      "<span class=\"cps-warn-red\">遊玩前請自行準備原版免費軟體 D4s.exe（繁中 v1.02）或 lianliankan2.ExE（簡中 v1.00-cn），開啟 llk2-launcher「素材與模組」分頁拖曳該檔案即可自動驗證 SHA-256 並於本機解包！</span>",
      "Windows 發行檔為 GitHub Actions 自動建置之無商業簽章開源程式，首次開啟若出現 Windows SmartScreen「Windows 已保護您的電腦」提示，請點選「其他資訊 → 仍要執行」，並可搭配每版隨附的 SHA256SUMS.txt 核對檔案完整性。"
    ],
    changelogPrefix: "最新版本 ",
    changelogItems: [
      "<strong>v1.2.1 (2026.12.14)</strong> 修正壓線過關時間加分與 200 ms 閃爍中取消之邊界問題，校準 VB5 銀行家捨入與自訂模組背景動態置中，新增非 44.1 kHz OST 重取樣與桌面版音色庫熱切換狀態重播，強化三大前端與 WASM 提示／視窗／高分榜穩定性。",
      "<strong>v1.2.0 (2026.11.29)</strong> 新增無損 .wav OST 原聲帶串流播放，校準原版 v1.02 快速連點計時精準度與單聲道 WAV 音效切斷行為，修正第 7 關「左右集中」說明、補齊 llk2-qt 之 F2 開新局快捷鍵並統一空白排行榜顯示。",
      "<strong>v1.1.0 (2026.11.27)</strong> 新增全前端鍵盤與 SDL3／SDL2 遊戲手把支援、空格自動跳過游標、可切換觸覺震動（預設開啟）、F12 監視器控制器顯示，並修正 llk2-bui 滑鼠點擊後鍵盤焦點問題。",
      "<strong>v1.0.0 (2026.11.26)</strong> 首次發布 4 平台 64 位元跨平台發行版：完整還原原版 v1.02 玩法與物理、加入無盡模式、1×～3×／自由縮放與無邊框全螢幕、三大音樂後端、四國語言、傳統 d4s.hst 匯入匯出與 llk2-launcher 模組工作室。"
    ],
    downloadSection: "軟體下載",
    freewareText: "本重製版為開源自由使用軟體（原始碼採 CC0-1.0 釋出）",
    dlAllLink: "查看全部 4 種平台下載、SHA256SUMS 與編譯說明"
  },
  play: {
    title: "◎ KAWAI連連看2 — 瀏覽器線上遊玩 (WebAssembly) ◎",
    openFullBtn: "於完整視窗開啟",
    assetsLink: "素材準備說明",
    downloadsLink: "桌面版下載",
    tipsTitle: "WebAssembly 網頁版說明（llk2-imgui · SDL3 · WebGL）",
    tips: [
      "<strong>100% 瀏覽器本機運算</strong>：只需拖曳一次您的原版 <code>D4s.exe (v1.02)</code>、<code>lianliankan2.ExE (v1.00-cn)</code>、<code>.zip</code> 或模組資料夾，素材、設定與高分紀錄皆會安全儲存在瀏覽器 <strong>IndexedDB</strong> 中，絕不上傳伺服器。",
      "<strong>隨選下載 GeneralUser-GS 音色庫 (31 MB)</strong>：預設以輕量內建合成器秒開遊玩；隨時於遊戲內 <strong>設定 → 音樂播放裝置 → 下載 GeneralUser-GS.sf2 (31 MB)...</strong> 即可串流下載並快取高品質音色庫。",
      "<strong>完整操控與存檔相容</strong>：支援滑鼠（右鍵取消）、鍵盤（方向鍵／WASD／Enter／Tab／F2／F11／F12）、遊戲手把、自訂 OST 與傳統 <code>d4s.hst</code> 匯入匯出。"
    ]
  },
  about: {
    sections: [
      {
        title: "【關於本專案】",
        html: "專案名稱：KAWAI連連看2 — Unofficial Remaster（<code>llk2-ur</code>）· <a href=\"https://github.com/hmtheboy154/llk2-re/tree/remastered\" target=\"_blank\" rel=\"noopener\">GitHub (remastered)</a><br>維護者：<a href=\"https://github.com/hmtheboy154\" target=\"_blank\" rel=\"noopener\"><strong>hmtheboy154</strong></a>（與 AI 協作建置）<br>網站建置：2026 年 11 月<br><br>本專案旨在保存許多人童年共同回憶的經典益智小遊戲《KAWAI連連看2》，在不改動原始手感、關卡移動規則與計分精準度的前提下，讓它能以原生 64 位元效能順暢運行於現代 Linux 與 Windows 系統。"
      },
      {
        title: "【技術架構與開源授權】",
        html: "整個重製版採用高度模組化分層設計：<ul class=\"cps-list\"><li><strong>libllk2_core</strong>：零 UI 相依的純 C++20 遊戲引擎，完整還原 18×11 邏輯盤面、CheckLink0..3、VB5 Rnd 亂數、7 關重力移動與 120 位元組 <code>d4s.hst</code> 讀寫。</li><li><strong>libllk2_media</strong>：SDL3／SDL2 繪圖合成（像素級重現 Win32 BitBlt <code>SRCAND</code>／<code>SRCPAINT</code>）、TinySoundFont 合成器、原生 MIDI、無損 OST 串流與低延遲 WAV 音效混音器。</li><li><strong>三大獨立前端 + 獨立啟動器</strong>：<code>llk2-qt</code>（Qt 6 主力介面）、<code>llk2-imgui</code>（輕量 Dear ImGui）、<code>llk2-bui</code>（Blender 風格介面）與 <code>llk2-launcher</code>（模組工作室）。</li></ul><br>所有原創程式碼均採 <strong>CC0-1.0 Universal（公有領域）</strong>釋出。選用之 <code>llk2-bui</code> 因連結 GPL-3.0-or-later 的 BUI 函式庫，已嚴格隔離為獨立目標，官方發行套件僅收錄 <code>llk2-qt</code> 與 <code>llk2-launcher</code>，完全無 GPL 授權傳染疑慮。"
      },
      {
        title: "【致敬與開發理念】",
        html: "原版《KAWAI連連看2》由 <strong>CHEN PROGRAM STUDY（陳一進先生）</strong>以 Visual Basic 5 精心創作，當年為了讓檔案小到能裝進一張 1.44MB 磁片而做了無數巧思。之後亦有 <strong>Casm（LLK.cn／昔日 LoveSnow.com）</strong>製作廣為流傳的簡體中文版 <code>v1.00-cn</code>。<br><br>正如原站長在《關於園長》中寫道：「製作檔案容量小、免安裝及具有益智、娛樂性的小遊戲軟體。做人快樂最重要！」<br>希望這份跨平台非官方重製版，能把這份單純的快樂延續到下一個二十年。"
      }
    ]
  },
  features: {
    noticeTitle: "相關注意事項",
    noticeItems: [
      "三大前端（<code>llk2-qt</code>、<code>llk2-imgui</code>、<code>llk2-bui</code>）共用同一套 <code>libllk2_core</code> 核心引擎、設定檔（<code>config.json</code>）與排行榜（<code>scores.json</code>），隨時切換介面也不會遺失進度。",
      "官方發行套件內建 <code>llk2-qt</code> 與 <code>llk2-launcher</code>；<code>llk2-imgui</code> 與 <code>llk2-bui</code> 可依需求由原始碼編譯啟用。"
    ],
    frontendsBanner: "三大桌面介面與獨立啟動器",
    frontendsCols: ["執行檔", "工具套件與特色", "畫面預覽", "授權"],
    frontendsRows: [
      {
        name: "llk2-qt",
        desc: "<strong>主力桌面前端</strong>（Qt 6 Widgets + SDL3/SDL2）。提供原生系統選單列、完整對話方塊、自動中日越字型回退，收錄於官方發行套件。",
        thumb: { src: "assets/screenshots/qt_gameplay.png", caption: "llk2-qt 原生視窗實機畫面" },
        license: "CC0-1.0"
      },
      {
        name: "llk2-imgui",
        desc: "<strong>輕量單視窗前端</strong>（SDL3/SDL2 + Dear ImGui + FreeType）。精簡深色選單列與高清晰拉丁／越南／CJK 合併字體圖集，啟動極快。",
        thumb: { src: "assets/screenshots/imgui_gameplay.png", caption: "llk2-imgui 輕量單視窗實機畫面" },
        license: "CC0-1.0"
      },
      {
        name: "llk2-bui",
        desc: "<strong>Blender 風格前端</strong>（BUI <code>bui::kit</code>，選用編譯目標）。支援 Blender 深／淺主題即時切換、Blender 檔案瀏覽器與工具視窗式監視器。",
        thumb: { src: "assets/screenshots/bui_gameplay.png", caption: "llk2-bui Blender 深色主題實機畫面" },
        license: "GPL-3.0-or-later（隔離）"
      },
      {
        name: "llk2-launcher",
        desc: "<strong>獨立啟動器暨模組工作室</strong>（Qt 6）。負責拖曳解包 EXE／ZIP、SHA-256 驗證、42 牌面預覽、無損牌面／背景替換、設定編輯、排行榜維護與系統診斷。",
        thumb: { src: "assets/screenshots/launcher_mods.png", caption: "llk2-launcher 素材解包與模組工作室" },
        license: "CC0-1.0"
      }
    ],
    compareBanner: "非官方重製版 vs 1999 原版 VB5 功能對照",
    compareCols: ["功能項目", "原版 1999 VB5 (v1.02 / v1.00-cn)", "非官方重製版"],
    compareRows: [
      ["執行平台", "Windows 95/98/XP（32 位元 VB5 + Win32 GDI）", "Linux、Windows（原生 64 位元 C++20 + SDL3/SDL2）"],
      ["介面選擇", "單一固定 VB5 視窗", "3 種獨立前端（Qt 6 / Dear ImGui / BUI）+ 獨立啟動器"],
      ["遊戲模式", "經典 7 關連續闖關", "經典 7 關 + 全新「無盡模式」（全關卡抽袋洗牌或自選關卡循環、可選無限時間／無限洗牌）"],
      ["操作輸入", "僅支援滑鼠點擊", "滑鼠 + 鍵盤（方向鍵／WASD／Tab／Enter）+ 遊戲手把（自動跳空格游標＋震動回饋）"],
      ["畫面縮放", "固定 768×550 視窗", "1×、1.5×、2×、3×、等比自由縮放、最近鄰／雙線性濾鏡、無邊框全螢幕（F11／Alt+Enter）"],
      ["介面語言", "寫死 Big5（v1.02）或 GBK（v1.00-cn）", "內建繁中／簡中／英文／越南文，自動偵測系統語系、規則圖在地化，支援自訂 locales/*.json"],
      ["音樂音效", "Win32 MCI MIDI + PlaySound（v1.00-cn 有 Error 70 循環 Bug）", "3 大後端（內建 GeneralUser-GS SoundFont、原生 MIDI、無損 FLAC/WAV/MP3 OST）＋三軌獨立開關＋無延遲音效混音"],
      ["排行榜", "寫入 C:\\Windows\\d4s.hst（限 8 位元組 ANSI 姓名）", "UTF-8 scores.json 支援完整多語系暱稱，並提供 120 位元組傳統 d4s.hst 匯入／匯出"],
      ["儲存位置", "直接寫入系統 C:\\Windows\\ 與暫存資料夾", "標準使用者資料夾（~/.local/share/llk2、%APPDATA%\\llk2）＋一檔啟用可攜模式（portable.txt）"],
      ["提示監視", "無", "非強制鎖定視窗的 F12 狀態監視器／防劇透提示助手（顯示剩餘牌數、音軌與手把狀態）"],
      ["模組擴充", "資源壓縮封裝於執行檔（ASPack + VB5 FRX）", "外置 assets/ 與 mods/<pack>/ 結構，透過啟動器免寫程式直接替換牌面、背景與音訊"]
    ],
    controlsBanner: "滑鼠、鍵盤與遊戲手把操作總覽",
    controlsCols: ["裝置", "按鍵 / 輸入", "功能說明"],
    controlsRows: [
      ["滑鼠", "左鍵 / 右鍵", "選取或配對兩張相同牌面（≤ 2 轉折）／取消目前選取"],
      ["鍵盤（移動）", "方向鍵 / WASD / Tab / Shift+Tab", "自動跳過空格移動游標（達邊界循環，空行自動吸附最近牌）／依掃描順序跳上、下一張剩餘牌"],
      ["鍵盤（操作）", "Enter / Space / Backspace / Esc", "選取配對（標題畫面則開始遊戲）／取消選取或關閉彈窗"],
      ["全域快捷鍵", "F2 / F11 (Alt+Enter) / F12", "開始新局（標題畫面）／切換無邊框全螢幕／開關 F12 狀態監視器"],
      ["手把（移動）", "十字鍵 / 左類比搖桿 / LB / RB", "自動跳空格移動游標（支援按住連發）／跳至上一張或下一張剩餘牌"],
      ["手把（操作）", "A(×) 或 RT / B(○) 或 LT", "選取配對、開始遊戲、關閉過關視窗／取消選取或返回"],
      ["手把（輔助）", "X(□) 或 Y(△) / Back / Start", "切換棋盤提示配對高光／開關 F12 監視器／開始新局（可於設定開關手把震動）"]
    ]
  },
  downloads: {
    noticeTitle: "下載與安裝注意事項",
    noticeItems: [
      "<strong>不內含原版遊戲素材</strong>：下載後請先開啟 <code>llk2-launcher</code> →「素材與模組」分頁，拖曳您自己的 <code>D4s.exe (v1.02)</code> 或 <code>lianliankan2.ExE (v1.00-cn)</code> 進行本機解包（詳見 <a href=\"#assets\">素材模組</a>）。",
      "<strong>升級不遺失存檔</strong>：官方發行套件預設不含 <code>portable.txt</code>，設定檔、分數與素材存於使用者資料夾，直接覆蓋新版執行檔即可保留全部資料。如需免安裝隨身攜帶，請於執行檔旁建立空白 <code>portable.txt</code>。",
      "<strong>Windows SmartScreen 提醒</strong>：開源建置未購置商業憑證，首次執行若遭 SmartScreen 攔截請選「其他資訊 → 仍要執行」，建議搭配下方 <code>SHA256SUMS.txt</code> 驗證檔案完整性。"
    ],
    statusLoading: "正在連線 GitHub Releases 取得最新版本資訊...",
    statusLive: "已即時同步 GitHub Releases：{tag}（發布日期：{date}）",
    statusFallback: "目前顯示內建快取版本：{tag}（發布日期：{date}；無法存取 GitHub API 時自動採用）",
    tableBanner: "官方 64 位元跨平台發行套件",
    tableCols: ["作業系統與架構", "發行檔案與大小", "預設入口與資料路徑"],
    pkgDescriptions: {
      "linux-x86_64": {
        platform: "Linux (x86_64)",
        desc: "內含 <code>llk2-launcher</code> 與 <code>llk2-qt</code>（Ubuntu 22.04 glibc 2.35+ 相容）。預設啟動啟動器，加上 <code>--qt</code> 可直進遊戲。資料夾：<code>~/.local/share/llk2</code>"
      },
      "linux-aarch64": {
        platform: "Linux (aarch64 / ARM64)",
        desc: "適用 ARM64 Linux 桌機與單板電腦（Raspberry Pi 4/5 等），內含 <code>llk2-launcher</code> 與 <code>llk2-qt</code>。資料夾：<code>~/.local/share/llk2</code>"
      },
      "win-x64": {
        platform: "Windows 10/11 (x64)",
        desc: "MSYS2 UCRT64 + SDL3 獨立封裝，內附全部 DLL 與免安裝嵌入式 Python 3（解包免另裝 Python）。執行 <code>llk2-launcher.exe</code> 或 <code>llk2-qt.exe</code>。資料夾：<code>%APPDATA%\\llk2</code>"
      },
      "win-arm64": {
        platform: "Windows 10/11 (ARM64)",
        desc: "MSYS2 CLANGARM64 原生 ARM64 Windows 建置，適用 Snapdragon 等裝置，內附全部 DLL 與嵌入式 Python 3。資料夾：<code>%APPDATA%\\llk2</code>"
      }
    },
    freewareLine: "本軟體為開源自由使用軟體（CC0-1.0）",
    checksumTitle: "檔案雜湊驗證與發行頁面",
    checksumLinkLabel: "下載 SHA256SUMS.txt",
    releasePageLabel: "開啟 GitHub Releases 完整發行頁面",
    verifyCmdTitle: "下載後驗證 SHA-256 範例指令：",
    buildTitle: "從原始碼自行編譯（含 llk2-imgui 與 llk2-bui）",
    buildNote: "如需編譯 <code>llk2-imgui</code> 或選用的 Blender 主題 <code>llk2-bui</code>，請複製 <code>remastered</code> 分支（含子模組），並參考專案內的 <code>docs/BUILD_FOR_LINUX.md</code> 與 <code>docs/BUILD_FOR_WINDOWS.md</code>："
  },
  assets: {
    title: "◎ 素材準備與模組製作 ◎",
    introParagraphs: [
      "為尊重原著作權，KAWAI連連看2 非官方重製版不散佈任何原始圖片、音效、MIDI 或商業原聲帶檔案。玩家只需使用手邊原本的免費執行檔，透過內建純 Python 3 解包工具即可於數秒內於本機提取完整 21 項必要素材。",
      "解包後還可進一步匯入無損 OST 原聲帶、更換 .sf2 SoundFont 音色庫，或利用啟動器內建的「模組工作室」免寫程式自由抽換每張牌面與關卡背景！"
    ],
    shotCaption: "llk2-launcher「素材與模組」分頁：拖曳 EXE/ZIP 自動驗算雜湊，以及免外部修圖軟體的模組工作室",
    hashBanner: "【 支援的原始執行檔與 SHA-256 驗證碼 】",
    hashCols: ["原版版本", "檔案名稱", "預期 SHA-256 雜湊值"],
    hashRows: [
      {
        ver: "官方繁體中文版 (v1.02)<br><a href=\"https://web.archive.org/web/20060423174908/http://myweb.hinet.net:80/home4/cps-chen/history/d4s/d4s.htm\" target=\"_blank\" rel=\"noopener\">CHEN PROGRAM STUDY 存檔</a>",
        file: "D4s.exe",
        sha: "72c8a9882badac35faf618e40b751d4c11d1f1cdf935fb94043c41afdba64c7a"
      },
      {
        ver: "民間簡體中文版 (v1.00-cn)<br><a href=\"http://www.llk.cn/LLK2/\" target=\"_blank\" rel=\"noopener\">LLK.cn</a>",
        file: "lianliankan2.ExE",
        sha: "d5306b7fdc3125259d49cee9054eaffebf67237f9240da82b244b932af7c919b"
      }
    ],
    extractBanner: "【 兩種解包方式（純 Python 3 標準函式庫，免裝 Wine） 】",
    extractCols: ["方式", "步驟說明"],
    extractRows: [
      [
        "方式 A<br><strong>圖形介面（推薦）</strong>",
        "開啟 <code>llk2-launcher</code> → 切換至「素材與模組」分頁 → 直接拖曳 <code>D4s.exe</code>、<code>lianliankan2.ExE</code> 或包含執行檔的 <code>.zip</code> 壓縮檔進入視窗 → 確認綠色 SHA-256 驗證通過 → 按下「解包至預設 assets/」。切回「開始遊戲」分頁即可預覽標題圖與 42 張立體牌面！"
      ],
      [
        "方式 B<br><strong>命令列解包</strong>",
        "純記憶體解壓 ASPack 並解析 VB5 FRX／PE 資源（不需任何 pip 套件）：<pre class=\"cps-code-block\"># 解包至目前目錄 assets/\npython3 tools/extract_assets.py D4s.exe -o assets\n\n# 或直接解包至 Linux 使用者目錄（支援直接讀 .zip 並一併匯入 OST）\npython3 tools/extract_assets.py D4s.zip -o ~/.local/share/llk2/assets --ost ./OST</pre>"
      ]
    ],
    storageBanner: "【 資料目錄優先順序與可攜模式 (Portable Mode) 】",
    storageCols: ["優先序", "條件", "作用中資料目錄"],
    storageRows: [
      ["1", "命令列參數 <code>--data-dir &lt;dir&gt;</code>", "指定之 <code>&lt;dir&gt;</code>"],
      ["2", "環境變數 <code>LLK2_DATA_DIR</code>", "<code>$LLK2_DATA_DIR</code>"],
      ["3", "<strong>可攜模式</strong>：執行檔（或 <code>$APPIMAGE</code>）旁存在 <code>portable.txt</code>，或可寫入目錄已有 <code>assets/</code>／<code>config.json</code>", "該執行檔所在資料夾（全部設定、存檔、模組集中一處）"],
      ["4", "<strong>標準使用者資料夾</strong>（官方套件預設）", "Linux：<code>~/.local/share/llk2</code><br>Windows：<code>%APPDATA%\\llk2</code>"]
    ],
    extrasBanner: "【 進階客製化：無損 OST、SoundFont、模組包與翻譯 】",
    extrasRows: [
      {
        title: "無損原聲帶 (OST)",
        html: "<div class=\"cps-ost-block\"><p>三首經典背景音樂依序對應：</p><ul class=\"cps-list\"><li><strong>101</strong> — Michael P. Sirotkin：<em>Aquarelle</em></li><li><strong>102</strong> — 中島美雪：<em>空と君のあいだに</em></li><li><strong>103</strong> — Air Supply：<em>Making Love Out Of Nothing At All</em></li></ul><p>可至 <a href=\"https://archive.org/details/0_pVh1BFkfw0AihZxQ7EIPAQ3YYA4X4BIQCLfLD8Q1bf\" target=\"_blank\" rel=\"noopener\">Internet Archive OST 存檔</a> 瞭解曲目資訊。</p><p>將自備的 <code>101..103.{flac,wav,mp3}</code> 放入 <code>assets/ost/</code>（或使用啟動器匯入），再於「設定 → 音樂播放裝置」切換為無損 OST 即可。</p></div>"
      },
      {
        title: "自訂 SoundFont (.sf2 / .sf3)",
        html: "內建打包 <strong>GeneralUser-GS.sf2</strong>（透過 TinySoundFont 即時合成）。若偏好其他音色庫，可於遊戲內「設定 → 音樂播放裝置 → 選擇自訂 SoundFont」或啟動器設定分頁即時套用。"
      },
      {
        title: "模組工作室 (mods/)",
        html: "於 <code>llk2-launcher</code> →「素材與模組」點選「建立新模組包」即可複製基礎素材至 <code>mods/&lt;名稱&gt;/</code>。替換任一牌面（#0–41）時，啟動器內建無損 C++/Qt 產生器會自動保留 PNG 透明通道或去背、居中縮放為 32×32 並生成精準 <code>SRCAND</code>／<code>SRCPAINT</code> 遮罩（完整圖表規格為 <code>360×612</code>、9×5 格 <code>40×50</code>），同時支援一鍵替換 <code>600×450</code> 關卡背景、<code>500×375</code> 標題圖與 WAV／MIDI。"
      },
      {
        title: "自訂多國語系 (locales/)",
        html: "將參照 <code>locales/en.json</code> 編輯好的 <code>&lt;lang&gt;.json</code> 放入 <code>&lt;data_dir&gt;/locales/</code>，重開遊戲便會自動出現於語言選單。亦可放置 <code>assets/locales/&lt;lang&gt;/Form_Explain_Picture.png</code> 覆寫該語系之規則說明圖。"
      }
    ]
  },
  history: {
    title: "◎ 版本歷史 ◎",
    introParagraphs: [
      "從 2002 年 CHEN PROGRAM STUDY 在 Windows 98 環境下以 Visual Basic 5 寫出風靡一時的《KAWAI連連看2》，到二十多年後的今天我們將它完整反組譯並重鑄為現代跨平台開源重製版。",
      "以下依照時間倒序（最新在前），完整記錄原版經典歷程與非官方重製版的每一個重要里程碑。"
    ],
    tableBanner: "【 歷年來的版本演進與開發紀錄 】",
    cols: ["版本 / 作品", "時間", "概述及改版說明"],
    rows: [
      {
        name: "llk2-ur v1.2.1<br>（Remaster）",
        date: "2026年12月",
        desc: "本週 v1.02 精準度稽核 9 項修正、OST 重取樣、桌面版音色庫熱切換與跨前端穩定性強化。",
        bullets: [
          "鎖定 200 ms 連線閃爍前之時間加分並修正閃爍中取消選取誤斷音效，計時條比照 VB5 CLng 採銀行家捨入並支援自訂尺寸標題／關卡背景動態置中。",
          "為 FLAC/WAV/MP3 原聲帶加入非 44.1 kHz 平滑重取樣、多聲道混音與單聲道大緩衝修復，並回補桌面版熱切換 SoundFont 時的 MIDI 樂器狀態重播。",
          "修正 ImGui/WASM 提示框越界與死局殘留提示、解決 llk2-bui 視窗逾時凍結與 ImGui 彈窗重疊，並強化高分榜解析防錯與空白名稱修剪。"
        ]
      },
      {
        name: "llk2-ur v1.2.0<br>（Remastered）",
        date: "2026年11月",
        desc: "原版 v1.02 手感與音效精準度深度校準、新增 WAV 無損 OST 串流與介面細節完善。",
        bullets: [
          "新增 dr_wav 原生 .wav 無損原聲帶串流播放（與 .flac、.mp3 並列支援）。",
          "保留快速連點配對時未滿 1 秒之計時毫秒數，並重現原版 Win32 sndPlaySoundA 單聲道音效切斷機制。",
          "修正四語系第 7 關名稱為「左右集中」、補齊 llk2-qt 的 F2 開新局快捷鍵，並讓未上榜分數欄位比照原版留白。"
        ]
      },
      {
        name: "llk2-ur v1.1.0<br>（Remastered）",
        date: "2026年11月",
        desc: "新增完整鍵盤與遊戲手把操作體驗之跨平台更新版本。",
        bullets: [
          "全前端支援鍵盤方向鍵／WASD 與 SDL3／SDL2 遊戲手把（含空格自動跳過游標與掃描順序切牌）。",
          "新增可於設定切換的手把觸覺震動回饋（預設開啟）與 F12 狀態監視器控制器即時偵測。",
          "修正 llk2-bui 滑鼠點擊棋盤後無法使用鍵盤快捷鍵之焦點問題，並新增自動化回歸測試。",
          "同步發布 Linux（x86_64／aarch64）與 Windows（x64／arm64）四種 64 位元原生建置。"
        ]
      },
      {
        name: "llk2-ur v1.0.0<br>（Remastered）",
        date: "2026年11月",
        desc: "首個公開跨平台 64 位元重製版發行（C++20 + SDL3/SDL2 + Qt 6）。",
        bullets: [
          "完整 100% 還原 v1.02 核心玩法、7 大關卡移動物理、VB5 Rnd 亂數、200ms 閃電特效與 120 位元組 d4s.hst 排行榜。",
          "推出三大桌面前端（llk2-qt、llk2-imgui、llk2-bui）與獨立啟動器暨模組工作室（llk2-launcher）。",
          "新增無盡模式、無邊框全螢幕、1×～3×／等比自由縮放、四國語言、F12 狀態監視器與三大音樂後端。"
        ]
      },
      {
        name: "llk2-re (main)<br>VB5 潔淨室還原",
        date: "2026年10～11月",
        desc: "針對原版 D4s.exe (v1.02) 與 lianliankan2.ExE (v1.00-cn) 進行完整逆向工程與原始碼重構。",
        bullets: [
          "撰寫純 Python 3 記憶體內 ASPack 解殼與 VB5 FRX／PE 資源提取工具。",
          "逐行稽核全部 57 個原生程序，於 Wine VB5 環境驗證還原碼與原版行為完全一致。"
        ]
      },
      {
        name: "KAWAI連連看2<br>v1.00-cn（簡中版）",
        date: "2002～2003年",
        desc: "由 Casm（LLK.cn／昔日 LoveSnow.com）基於原版製作的經典簡體中文版（lianliankan2.ExE），在簡體中文圈廣為流傳。",
        bullets: [
          "保留原版全部美術與音效，但仍保有早期版本在 NT／2000／XP 系統下 MIDI 循環切換時易觸發 Run-time error 70 的問題（本重製版已徹底修正）。"
        ]
      },
      {
        name: "KAWAI連連看2<br>原版 V1.00～V1.02",
        date: "2002年02～08月",
        desc: "CHEN PROGRAM STUDY 推出之經典二代作品（D4s.exe），加大為 16×9 盤面並首度加入 7 個重力移動關卡模式。",
        bullets: [
          "V1.01（2002.08.01）：修正 Windows NT/2000 等系統下背景音樂播放問題，及滑鼠與畫面不協調問題。",
          "V1.02（2002.08.09）：修正點選棋盤右下邊緣造成超出資料矩陣範圍的問題（即本重製版的主要對齊基準）。"
        ]
      }
    ]
  },
  faq: {
    tocTitle: "常見問題",
    tocIntro: "整理玩家在下載、準備素材、操作控制與跨平台遊玩時最常詢問的問題及完整解答（點擊問題可直接跳轉）：",
    cols: ["問 題", "說 明"],
    items: [
      {
        id: "Q011",
        q: "未來會移植後續版本（例如 2003、2004、2005 版）嗎？",
        aHtml: "不會，目前沒有移植這些後續版本的計畫，主要有兩個原因：<ul class=\"cps-list\"><li><strong>接觸較少：</strong>相較於<strong>《KAWAI連連看2》</strong>，我個人幾乎沒怎麼玩過或接觸過 2003、2004、2005 等後續版本。</li><li><strong>文字直接內嵌在圖片素材中：</strong>這些較新的版本將介面文字直接畫進了圖片裡，若要進行多國語言翻譯或模組改造，不是得修改／重製圖片，就是要在圖面上硬疊覆蓋層——以我的觀點來看，這兩種作法都不夠理想。</li></ul>"
      },
      {
        id: "Q010",
        q: "為何官方下載套件內不包含原版圖片、音效與 MIDI 音樂？",
        aHtml: "原版遊戲內的神奇寶貝精靈圖、背景與 MIDI 樂曲仍涉及第三方與原作者版權，因此本開源專案（CC0-1.0）嚴格遵守僅散佈自寫程式碼的原則。您只需自行取得原本免費釋出的 <code>D4s.exe (v1.02)</code> 或 <code>lianliankan2.ExE (v1.00-cn)</code>，拖曳進 <code>llk2-launcher</code> →「素材與模組」即可在數秒內完成本機提取（詳見 <a href=\"#assets\">素材模組</a>）。"
      },
      {
        id: "Q009",
        q: "在 Windows 執行時出現 SmartScreen「Windows 已保護您的電腦」警告，安全嗎？",
        aHtml: "這是因為本專案為社群免費開源軟體，未付費購置商業 EV 程式碼簽章憑證。所有官方發行檔皆由 GitHub Actions 從公開原始碼自動建置，並隨附 <code>SHA256SUMS.txt</code> 供獨立核驗。初次啟動時點選<strong>「其他資訊」→「仍要執行」</strong>即可。"
      },
      {
        id: "Q008",
        q: "為何《KAWAI連連看2》的經典模式沒有「暫停」功能？",
        aHtml: "我們忠實保留了原作者的設計哲學！當年 CHEN PROGRAM STUDY 原站 <strong>FAQ Q008</strong> 曾親自解答：<br><em>「因為當初的製作想法為過一關所花時間不多，且已提供中場休息功能，並能維持遊戲的公平性。因為休閒娛樂遊戲主要打發時間用，一旦有重要事情要辦，還是以處理要緊事為主。記錄還是可以隨時隨地再創新。」</em><br><br>不過若您想輕鬆遊玩或隨時離座，重製版也貼心新增了<strong>「遊戲 → 無盡模式」</strong>，勾選<strong>「無限時間（輕鬆遊玩）」</strong>即可不限時享受消牌樂趣（不影響經典模式排行榜公平性）！"
      },
      {
        id: "Q007",
        q: "如何使用鍵盤或遊戲手把（Xbox / PlayStation / Switch）遊玩？",
        aHtml: "自 <strong>v1.1.0</strong> 起全前端開箱即支援！直接按下<strong>方向鍵／WASD</strong> 或插上支援 SDL 的遊戲手把（支援即插即用），盤面就會出現青白高對比游標並自動跳過空格；按 <strong>Enter／Space</strong>（手把 <code>A</code>／<code>×</code>／<code>RT</code>）選取配對、<strong>Backspace／Esc</strong>（<code>B</code>／<code>○</code>／<code>LT</code>）取消、<strong>Tab</strong>（<code>LB</code>／<code>RB</code>）循環跳牌。手把震動預設開啟，可隨時在「設定 → 控制器震動」關閉；按 <code>F12</code> 可查看目前連線的手把名稱。"
      },
      {
        id: "Q006",
        q: "我的素材、設定檔與高分紀錄存在哪裡？如何開啟免安裝可攜模式？",
        aHtml: "官方發行版預設存於統一使用者資料夾：<ul class=\"cps-list\"><li><strong>Linux</strong>：<code>~/.local/share/llk2</code>（或 <code>$XDG_DATA_HOME/llk2</code>）</li><li><strong>Windows</strong>：<code>%APPDATA%\\llk2</code>（不再寫入 <code>C:\\Windows\\</code>！）</li></ul>若想將全部檔案放在 USB 隨身碟或程式同層目錄，只需在 <code>.AppImage</code> 或 <code>llk2-launcher.exe</code> 旁邊建立一個空白文字檔 <strong><code>portable.txt</code></strong> 即可自動切換為可攜模式。"
      },
      {
        id: "Q005",
        q: "可以把以前 Windows 老電腦裡的 d4s.hst 排行榜匯入重製版嗎？",
        aHtml: "完全可以！重製版雖然預設使用支援完整 Unicode 多國語言暱稱的 <code>scores.json</code>，但同時內建精準的 120 位元組原版 <code>d4s.hst</code> 雙向轉換功能。只要開啟 <code>llk2-launcher</code> →「排行榜」分頁（或各前端之排行榜管理功能），即可一鍵匯入或匯出傳統 <code>d4s.hst</code>。"
      },
      {
        id: "Q004",
        q: "為何專案有 3 種介面（llk2-qt、llk2-imgui、llk2-bui），但官方發行檔只收錄 llk2-qt？",
        aHtml: "這樣做有兩個考量：第一，讓一般玩家下載單一精簡套件即可獲得體驗最完整的原生視窗（<code>llk2-qt</code> + <code>llk2-launcher</code>）；第二，<code>llk2-bui</code> 採用了 <strong>GPL-3.0-or-later</strong> 授權的 BUI 函式庫，將其排除於官方發行檔外可讓所有官方預編譯版本完全免除 GPL 授權限制。若想體驗 <code>llk2-imgui</code> 或 Blender 風格的 <code>llk2-bui</code>，可依照專案文件自行編譯。"
      },
      {
        id: "Q003",
        q: "原版在 Windows XP/10 上播放 MIDI 常會報錯或沒聲音，重製版怎麼解決的？",
        aHtml: "重製版預設採用內建 <strong>TinySoundFont</strong> 合成器搭配隨附的 <strong>GeneralUser-GS.sf2</strong> 音色庫，完全不依賴作業系統老舊 MCI MIDI 驅動，在 Linux 與 Windows 上都能穩定播出溫潤飽滿的 General MIDI，也徹底修復了原版 <code>v1.00-cn</code> 換曲時的 Error 70 閃退。您還可以於設定選單自由切換自訂 <code>.sf2</code>、系統原生 MIDI，或無損 FLAC／WAV／MP3 原聲帶，並分別開關 101～103 三首曲目。"
      },
      {
        id: "Q002",
        q: "更新到新版本時會不會覆蓋掉我的素材、模組或高分紀錄？",
        aHtml: "不會！標準模式下所有資料皆存於使用者目錄（<code>~/.local/share/llk2</code> 或 <code>%APPDATA%\\llk2</code>），替換新的 AppImage 或解壓新版 Windows ZIP 覆蓋程式檔並不會動到使用者資料。若您使用可攜模式，覆蓋新檔時只要保留原本的 <code>assets/</code>、<code>mods/</code>、<code>config.json</code> 與 <code>scores.json</code> 即可無痛升級。"
      },
      {
        id: "Q001",
        q: "我想回報手感差異、Bug 或貢獻新語言翻譯，該怎麼參與？",
        aHtml: "非常歡迎！翻譯檔採用純 JSON 格式，只需複製 <code>locales/en.json</code> 翻譯後放入資料目錄的 <code>locales/</code> 資料夾即可立即在遊戲內測試。歡迎前往 <a href=\"https://github.com/hmtheboy154/llk2-re\" target=\"_blank\" rel=\"noopener\">GitHub 原始碼專案</a> 提交 Issue 或 Pull Request。"
      }
    ]
  },
  links: {
    introRed: "本頁收錄 KAWAI連連看2 非官方重製版相關專案、原版歷史存檔與採用的開源技術資源。",
    introBlue: "﹝點選左側名稱將於新分頁開啟外部網站﹞",
    cols: ["網站 / 專案", "簡介"],
    items: [
      {
        name: "llk2-re (GitHub)",
        url: "https://github.com/hmtheboy154/llk2-re",
        desc: "本專案完整原始碼儲存庫：包含 <code>remastered</code>（C++20/SDL/Qt6 重製版）與 <code>main</code>（1999 原版 VB5 反組譯還原碼），原始碼採 CC0-1.0 釋出。"
      },
      {
        name: "llk2-ur-releases",
        url: "https://github.com/hmtheboy154/llk2-ur-releases",
        desc: "官方自動化 CI 建置與發行專區，提供 Linux（x86_64／aarch64）AppImage、Windows（x64／arm64）ZIP 與 SHA256SUMS.txt。"
      },
      {
        name: "CHEN PROGRAM STUDY<br>(Wayback 存檔)",
        url: "https://web.archive.org/web/20070615052321/http://myweb.hinet.net/home4/cps-chen/main.htm",
        desc: "原版作者陳一進先生（CPS）當年位於中華電信 HiNet 的經典個人網站存檔，也是本介紹頁版面設計的致敬原型。"
      },
      {
        name: "KAWAI連連看2 原站<br>(Wayback 存檔)",
        url: "https://web.archive.org/web/20060423174908/http://myweb.hinet.net:80/home4/cps-chen/history/d4s/d4s.htm",
        desc: "原版《KAWAI連連看2 V1.02》於 CPS 網站之歷史介紹與下載存檔頁。"
      },
      {
        name: "LLK.cn",
        url: "http://www.llk.cn/LLK2/",
        desc: "經典簡體中文版 <code>lianliankan2.ExE (v1.00-cn)</code> 譯者 Casm 維護的連連看專站（前身為經典網站 LoveSnow.com）。"
      },
      {
        name: "KAWAI連連看 OST<br>(Archive.org)",
        url: "https://archive.org/details/0_pVh1BFkfw0AihZxQ7EIPAQ3YYA4X4BIQCLfLD8Q1bf",
        desc: "Internet Archive 上保存的經典三首配樂高音質原聲帶檔案資訊，搭配本重製版無損 OST 後端即可還原極致音質。"
      },
      {
        name: "TinySoundFont",
        url: "https://github.com/schellingb/TinySoundFont",
        desc: "單標頭檔 SoundFont2 MIDI 合成程式庫（MIT），驅動本重製版跨平台零設定 General MIDI 播放。"
      },
      {
        name: "GeneralUser GS",
        url: "https://github.com/mrbumpy409/GeneralUser-GS",
        desc: "隨附於本專案的高品質 General MIDI 音色庫（<code>soundfont.sf2</code>）。"
      },
      {
        name: "SDL",
        url: "https://github.com/libsdl-org/SDL",
        desc: "Simple DirectMedia Layer（zlib），提供跨平台影像呈現、音訊輸出與遊戲手把輸入支援。"
      },
      {
        name: "Qt 6",
        url: "https://www.qt.io/",
        desc: "跨平台原生桌面 UI 框架（LGPL-3.0），驅動主力前端 <code>llk2-qt</code> 與獨立啟動器 <code>llk2-launcher</code>。"
      },
      {
        name: "Dear ImGui",
        url: "https://github.com/ocornut/imgui",
        desc: "即時模式輕量圖形介面庫（MIT），驅動精簡單視窗前端 <code>llk2-imgui</code>。"
      },
      {
        name: "BUI",
        url: "https://github.com/ppmpreetham/BUI",
        desc: "Blender 風格獨立 GUI 函式庫（GPL-3.0-or-later），驅動選用編譯前端 <code>llk2-bui</code>。"
      }
    ]
  }
};
