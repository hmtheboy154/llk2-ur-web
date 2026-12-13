/* Simplified Chinese (zh-CN) locale for llk2-ur companion website */
window.LLK2_LOCALES = window.LLK2_LOCALES || {};

window.LLK2_LOCALES["zh-CN"] = {
  meta: {
    siteTitle: "KAWAI連連看2 — Unofficial Remaster",
    menuToggle: "菜单",
    since: "Since 2026/11",
    best: "Best 800x600",
    counterLabel: "累计下载次数",
    counterFallbackLabel: "发行版本 {tag}",
    counterTitle: "GitHub Releases 累计下载次数",
    counterFallbackTitle: "发行版本计数器（离线显示）",
    copied: "已复制到剪贴板！",
    copyBtn: "复制",
    copyShaBtn: "复制 SHA-256",
    themeLight: "浅色",
    themeDark: "深色",
    clickZoom: "（点击图片可放大查看完整窗口）",
    footerNote: "KAWAI连连看2 — Unofficial Remaster (llk2-ur) 项目网站｜页面风格致敬 2000 年代 CHEN PROGRAM STUDY 经典个人网站，原创源码采用 CC0-1.0 开源，不分发任何原版版权素材。"
  },
  nav: [
    { id: "news",      label: "最新消息" },
    { id: "overview",  label: "游戏介绍" },
    { id: "play",      label: "立即游玩！" },
    { id: "about",     label: "关于项目" },
    { id: "features",  label: "功能对比" },
    { id: "downloads", label: "文件下载" },
    { id: "assets",    label: "素材模组" },
    { id: "history",   label: "版本历史" },
    { id: "faq",       label: "常见问题" },
    { id: "links",     label: "相关链接" }
  ],
  news: {
    heading: "最新消息",
    entries: [
      {
        date: "2026/12/14",
        highlight: "KAWAI连连看2 — Unofficial Remaster v1.2.1 正式发布！精准度校准、OST 重采样与界面稳定性强化！",
        bullets: [
          "完成本周 9 项原版 <code>D4s.exe (v1.02)</code> 精准度与稳定性修复：锁定消除闪烁前的剩余时间加分（防止 600 秒压线出现负分）、修复 200 ms 消除闪烁时按取消键打断音效的问题、计时条改用 VB5 银行家舍入，并按实际尺寸动态居中自定义模组背景图。",
          "升级桌面版与 WebAssembly 音频引擎：非 44.1 kHz 自定义 OST 音频（<code>.flac</code>/<code>.wav</code>/<code>.mp3</code>）可平滑重采样并支持多声道下混，桌面版亦补齐播放中途热切换 <code>.sf2</code> 音色库时的 MIDI 通道状态重播。",
          "强化界面与存档容错：修复 <code>llk2-imgui</code>/WASM 提示框越界崩溃与死局残留提示、解决 <code>llk2-bui</code> 打开弹窗时超时冻结的问题，并加固高分榜异常文件解析防护。欢迎前往 <a href=\"#downloads\">文件下载</a> 更新或直接至 <a href=\"#play\">立即游玩！</a> 体验。"
        ]
      },
      {
        date: "2026/11/29",
        highlight: "KAWAI连连看2 — Unofficial Remaster v1.2.0 正式发布！原版 v1.02 精准度深度校准与 WAV 原声带支持！",
        bullets: [
          "对照原版 <code>D4s.exe (v1.02)</code> 反汇编逻辑完成深度核验：保留快速连点消除时的亚秒级计时累计，并还原 Win32 <code>sndPlaySoundA</code> 单声道音效即时打断手感。",
          "无损 OST 音频后端在 <code>.flac</code> 与 <code>.mp3</code> 基础上，新增原生 <code>.wav</code> 流式播放支持（<code>dr_wav</code>）。",
          "界面细节打磨：修正第 7 关重力说明为<strong>“左右集中”</strong>、为 <code>llk2-qt</code> 补齐 <code>F2</code> 新游戏快捷键，并使高分榜空白名次与原版 <code>Form_Table</code> 一致留空。欢迎前往 <a href=\"#downloads\">文件下载</a> 获取更新。"
        ]
      },
      {
        date: "2026/11/27",
        highlight: "KAWAI连连看2 — Unofficial Remaster v1.1.0 正式发布！全面加入键盘与游戏手柄支持！",
        bullets: [
          "三大前端（llk2-qt、llk2-imgui、llk2-bui）全面新增<strong>键盘方向键 / WASD</strong> 与 <strong>SDL3 / SDL2 游戏手柄</strong>操作（支持 Xbox、PlayStation DualSense、Switch Pro 及 Steam Deck）。",
          "新增智能“自动跳过空格”棋盘光标与高对比青白外框，可与经典鼠标操作无缝切换；内置配对/过关/重排震动反馈（默认开启，可在设置中开关），并在 <code>F12</code> 状态监视器中实时显示已连接手柄名称。",
          "同步修复 <code>llk2-bui</code> 鼠标点击棋盘后键盘焦点丢失的问题，并提供 4 种 64 位原生构建（Linux x86_64/aarch64 AppImage、Windows x64/arm64 ZIP），欢迎前往 <a href=\"#downloads\">文件下载</a> 页面获取。"
        ]
      },
      {
        date: "2026/11/26",
        highlight: "v1.0.0 跨平台 64 位首个正式发行版上线，重温 1999/2002 经典回忆！",
        bullets: [
          "首个自动化 CI 发行版上线，包含 <code>llk2-qt</code> 桌面主程序与独立 <code>llk2-launcher</code> 启动器及模组工作室，并附带 <code>SHA256SUMS.txt</code> 校验文件。",
          "完整还原原版 7 大关卡、6 种重力移动规则、<code>CheckLink0..3</code> 两折连线算法、VB5 <code>Rnd</code> 随机数与 <code>SRCAND</code>/<code>SRCPAINT</code> 立体牌面合成，同时加入无尽模式、无边框全屏、四国语言与 3 种音乐后端。",
          "初次游玩请查阅 <a href=\"#assets\">素材模组</a> 页面，直接将您自己的原版 <code>D4s.exe</code> 或 <code>lianliankan2.ExE</code> 拖入启动器即可一键本地解包。"
        ]
      },
      {
        date: "2026/11/20",
        highlight: "完成原版 VB5 可执行文件（v1.02 与 v1.00-cn）100% 洁净室逆向还原与自动化测试！",
        bullets: [
          "针对原版繁中 <code>D4s.exe (v1.02)</code> 与 Casm 简中版 <code>lianliankan2.ExE (v1.00-cn)</code> 完成全部 57 个过程的反汇编核对，VB5 还原源码保存在 <a href=\"https://github.com/hmtheboy154/llk2-re/tree/main\" target=\"_blank\" rel=\"noopener\">llk2-re (main 分支)</a>。",
          "核心引擎 <code>libllk2_core</code> 通过全部 8 组无头 <code>ctest</code> 单元测试，确保计分、计时、洗牌、边界点击修复及传统 120 字节 <code>d4s.hst</code> 排行榜完全兼容。"
        ]
      }
    ]
  },
  overview: {
    title: "◎ KAWAI连连看2 — 非官方重制版 ◎",
    latestPrefix: "最新版本：",
    quickPlay: "立即在线游玩！",
    quickDownloads: "前往文件下载",
    quickFeatures: "完整功能对比",
    quickAssets: "素材解包教程",
    shots: [
      {
        section: "运行画面一（标题界面）",
        src: "assets/screenshots/qt_title.png",
        caption: "llk2-qt 经典标题界面（带桌面窗口边框，支持 1×～3× 与自由缩放）"
      },
      {
        section: "运行画面二（实机游玩）",
        src: "assets/screenshots/qt_gameplay.png",
        caption: "llk2-qt 16×9 经典盘面与青色键盘/手柄自动跳格光标"
      },
      {
        section: "运行画面三（F12 状态监视器）",
        src: "assets/screenshots/qt_inspector.png",
        caption: "非阻塞式 F12 状态监视器：实时查看关卡、音频后端、手柄名称与防剧透提示"
      },
      {
        section: "运行画面四（独立启动器与素材预览）",
        src: "assets/screenshots/launcher_play.png",
        caption: "llk2-launcher 启动器：自动检测前端、实时预览标题图与 42 张立体牌面并校验 21 项必需素材"
      }
    ],
    rulesSection: "玩法规则说明",
    rulesShot: {
      src: "assets/screenshots/qt_rules_en.png",
      caption: "多语言游戏规则说明窗口（保留原版连线示意图，并为英文与越南文提供本地化文本）"
    },
    rulesText: "玩法原汁原味继承 CHEN PROGRAM STUDY 的经典《KAWAI连连看2》：在 16×9（144 张）盘面中点击两张相同图案（含四花、四季组），只要连线路径不超过 2 个直角转折即可消除得分。连续挑战 7 大关卡（固定、上移、下移、左移、右移、左右分离、左右集中），或开启全新“无尽模式”自选关卡循环练习、自由开关无限时间与无限洗牌！",
    sysReqSection: "系统需求与操控支持",
    sysReqItems: [
      "<strong>支持系统</strong>：Linux（x86_64 / aarch64 AppImage，glibc 2.35+）、Windows 10/11（64 位 x64 / ARM64 解压即玩）。",
      "<strong>操作方式</strong>：鼠标、键盘、游戏手柄。",
      "<strong>界面语言</strong>：内置繁体中文（zh-TW）、简体中文（zh-CN）、English（en）、Tiếng Việt（vi），首次启动自动识别系统语言并支持运行时即时切换。",
      "<strong>音乐音效</strong>：内置 GeneralUser-GS SoundFont 合成器开箱播放 MIDI，也可切换系统原生 MIDI 或无损 FLAC / WAV / MP3 原声带。"
    ],
    noticeTitle: "注意事项",
    noticeParagraphs: [
      "本项目仅发布使用 C++20 / SDL3 / SDL2 / Qt 6 重新编写的开源代码与可执行程序，<strong>不包含任何原版游戏的图片、音效、MIDI 或商业原声带文件</strong>。",
      "<span class=\"cps-warn-red\">游玩前请自行准备原版免费程序 D4s.exe（繁中 v1.02）或 lianliankan2.ExE（简中 v1.00-cn），打开 llk2-launcher 的“素材与模组”选项卡直接拖入文件，即可自动校验 SHA-256 并在本地完成解包！</span>",
      "Windows 发行包由 GitHub Actions 自动构建且未购买商业代码签名证书，首次运行时如遇 Windows SmartScreen“Windows 已保护你的电脑”拦截，请点击“更多信息 → 仍要运行”，并可结合每版附带的 SHA256SUMS.txt 校验文件完整性。"
    ],
    changelogPrefix: "最新版本 ",
    changelogItems: [
      "<strong>v1.2.1 (2026.12.14)</strong> 修复压线过关时间加分与 200 ms 闪烁中取消的边界问题，校准 VB5 银行家舍入与自定义模组背景动态居中，新增非 44.1 kHz OST 重采样与桌面版音色库热切换状态重播，强化三大前端与 WASM 提示/弹窗/高分榜稳定性。",
      "<strong>v1.2.0 (2026.11.29)</strong> 新增无损 .wav OST 原声带流式播放，校准原版 v1.02 快速连点计时精度与单声道 WAV 音效打断行为，修正第 7 关“左右集中”说明、补齐 llk2-qt 的 F2 快捷键并统一空白高分榜显示。",
      "<strong>v1.1.0 (2026.11.27)</strong> 全前端新增键盘与 SDL3/SDL2 游戏手柄支持、智能空格跳过光标、可切换触觉震动（默认开启）、F12 监视器手柄显示，并修复 llk2-bui 鼠标点击后键盘焦点丢失问题。",
      "<strong>v1.0.0 (2026.11.26)</strong> 首个 4 平台 64 位跨平台发行版：完整还原原版 v1.02 玩法与移动逻辑、新增无尽模式、1×～3×/自由缩放与无边框全屏、三大音乐后端、四国语言、传统 d4s.hst 排行榜兼容与 llk2-launcher 模组工作室。"
    ],
    downloadSection: "软件下载",
    freewareText: "本重制版为开源免费软件（原创源码采用 CC0-1.0 协议）",
    dlAllLink: "查看全部 4 种平台下载、SHA256SUMS 与编译说明"
  },
  play: {
    title: "◎ KAWAI连连看2 — 浏览器在线游玩 (WebAssembly) ◎",
    openFullBtn: "在新窗口全页打开",
    assetsLink: "素材准备教程",
    downloadsLink: "桌面版下载",
    tipsTitle: "WebAssembly 网页版说明（llk2-imgui · SDL3 · WebGL）",
    tips: [
      "<strong>100% 浏览器本地运行</strong>：只需拖入一次您自己的原版 <code>D4s.exe (v1.02)</code>、<code>lianliankan2.ExE (v1.00-cn)</code>、<code>.zip</code> 或模组文件夹，解包后的素材、配置和高分记录将保存在浏览器 <strong>IndexedDB</strong> 中，不会上传到任何服务器。",
      "<strong>按需下载 GeneralUser-GS 音色库 (31 MB)</strong>：默认使用轻量内置合成器秒开游玩；随时在游戏菜单 <strong>设置 → 音乐播放设备 → 下载 GeneralUser-GS.sf2 (31 MB)...</strong> 即可流式下载并缓存完整高音质音色库。",
      "<strong>完整操控与存档兼容</strong>：支持鼠标（右键取消）、键盘（方向键/WASD/Enter/Tab/F2/F11/F12）、浏览器手柄、自定义 OST 以及经典 <code>d4s.hst</code> 导入导出。"
    ]
  },
  about: {
    sections: [
      {
        title: "【关于本项目】",
        html: "项目名称：KAWAI连连看2 — Unofficial Remaster（<code>llk2-ur</code>）· <a href=\"https://github.com/hmtheboy154/llk2-re/tree/remastered\" target=\"_blank\" rel=\"noopener\">GitHub (remastered)</a><br>维护者：<a href=\"https://github.com/hmtheboy154\" target=\"_blank\" rel=\"noopener\"><strong>hmtheboy154</strong></a>（与 AI 协作构建）<br>网站建置：2026 年 11 月<br><br>本项目致力于保存陪伴无数玩家童年的经典益智游戏《KAWAI连连看2》，在严格保持原版手感、关卡重力规则与计分逻辑的前提下，让它能够以原生 64 位形态稳定运行在现代 Linux 与 Windows 桌面平台上。"
      },
      {
        title: "【技术架构与开源协议】",
        html: "重制版采用清晰解耦的分层架构：<ul class=\"cps-list\"><li><strong>libllk2_core</strong>：零 UI 依赖的纯 C++20 逻辑核心，精准复现 18×11 棋盘、CheckLink0..3、VB5 Rnd 随机数、7 关重力移动与 120 字节 <code>d4s.hst</code> 读写。</li><li><strong>libllk2_media</strong>：SDL3/SDL2 像素级合成渲染（重现 Win32 BitBlt <code>SRCAND</code>/<code>SRCPAINT</code>）、TinySoundFont 软波表合成、原生 MIDI、无损 OST 流式播放与无锁 WAV 音效混音器。</li><li><strong>三大独立前端 + 独立启动器</strong>：<code>llk2-qt</code>（Qt 6 主力前端）、<code>llk2-imgui</code>（轻量 Dear ImGui）、<code>llk2-bui</code>（Blender 风格界面）与 <code>llk2-launcher</code>（模组工作室）。</li></ul><br>本项目所有原创代码均以 <strong>CC0-1.0 Universal（公共领域）</strong>发布。可选的 <code>llk2-bui</code> 因链接 GPL-3.0-or-later 的 BUI 库，已严格隔离为独立构建目标；官方发行套件仅包含 <code>llk2-qt</code> 与 <code>llk2-launcher</code>，完全无 GPL 协议传染负担。"
      },
      {
        title: "【致敬与开发初心】",
        html: "原版《KAWAI连连看2》由台湾作者 <strong>CHEN PROGRAM STUDY（陈一进先生）</strong>以 Visual Basic 5 倾力打造，当年为装进一张 1.44MB 软盘做了极其精巧的设计。随后 <strong>Casm（LLK.cn / 原 LoveSnow.com）</strong>制作的简体中文版 <code>v1.00-cn</code> 更是成为国内无数微机课与网吧的经典记忆。<br><br>正如原作者在《关于园长》中所言：“制作文件体积小、免安装且具有益智、娱乐性的小游戏软件。做人快乐最重要！”<br>希望这份跨平台非官方重制版，能够把这份纯粹的快乐延续到未来。"
      }
    ]
  },
  features: {
    noticeTitle: "相关注意事项",
    noticeItems: [
      "三大前端（<code>llk2-qt</code>、<code>llk2-imgui</code>、<code>llk2-bui</code>）共享同一套 <code>libllk2_core</code> 引擎、配置文件（<code>config.json</code>）与高分榜（<code>scores.json</code>），随时切换前端无缝衔接。",
      "官方预编译发行包内置 <code>llk2-qt</code> 与 <code>llk2-launcher</code>；<code>llk2-imgui</code> 与 <code>llk2-bui</code> 可按需从源码自行编译。"
    ],
    frontendsBanner: "三大桌面前端与独立启动器",
    frontendsCols: ["可执行文件", "工具套件与特点", "画面预览", "协议"],
    frontendsRows: [
      {
        name: "llk2-qt",
        desc: "<strong>主力桌面前端</strong>（Qt 6 Widgets + SDL3/SDL2）。原生系统菜单栏与对话框、自动中日越字体回退，默认随官方发行包提供。",
        thumb: { src: "assets/screenshots/qt_gameplay.png", caption: "llk2-qt 原生窗口实机画面" },
        license: "CC0-1.0"
      },
      {
        name: "llk2-imgui",
        desc: "<strong>轻量单窗口前端</strong>（SDL3/SDL2 + Dear ImGui + FreeType）。简洁深色菜单栏与高清拉丁/越南/CJK 合并字库图集，启动迅速。",
        thumb: { src: "assets/screenshots/imgui_gameplay.png", caption: "llk2-imgui 轻量单窗口实机画面" },
        license: "CC0-1.0"
      },
      {
        name: "llk2-bui",
        desc: "<strong>Blender 风格前端</strong>（BUI <code>bui::kit</code>，可选编译目标）。内置 Blender 深/浅主题切换、Blender 文件浏览器与工具窗口式监视器。",
        thumb: { src: "assets/screenshots/bui_gameplay.png", caption: "llk2-bui Blender 深色主题实机画面" },
        license: "GPL-3.0-or-later（隔离）"
      },
      {
        name: "llk2-launcher",
        desc: "<strong>独立启动器与模组工作室</strong>（Qt 6）。集成拖放解包 EXE/ZIP、SHA-256 校验、42 牌面预览、无损牌面/背景替换、配置编辑、高分管理与诊断工具。",
        thumb: { src: "assets/screenshots/launcher_mods.png", caption: "llk2-launcher 素材解包与模组工作室" },
        license: "CC0-1.0"
      }
    ],
    compareBanner: "非官方重制版 vs 1999 原版 VB5 功能对比",
    compareCols: ["功能类别", "原版 1999 VB5 (v1.02 / v1.00-cn)", "非官方重制版"],
    compareRows: [
      ["运行平台", "Windows 95/98/XP（32 位 VB5 + Win32 GDI）", "Linux、Windows（原生 64 位 C++20 + SDL3/SDL2）"],
      ["UI 前端", "单一固定 VB5 窗口", "3 种独立前端（Qt 6 / Dear ImGui / BUI）+ 独立启动器"],
      ["游戏模式", "经典 7 关连续闯关", "经典 7 关 + 全新“无尽模式”（全关抽袋洗牌或指定关卡循环、可选无限时间/无限洗牌）"],
      ["操控输入", "仅支持鼠标点击", "鼠标 + 键盘（方向键/WASD/Tab/Enter）+ 游戏手柄（智能跳过空格光标+震动反馈）"],
      ["显示缩放", "固定 768×550 窗口", "1×、1.5×、2×、3×、等比自由缩放、最近邻/双线性滤镜、无边框全屏（F11/Alt+Enter）"],
      ["界面语言", "硬编码 Big5（v1.02）或 GBK（v1.00-cn）", "内置繁中/简中/英文/越南文，自动匹配系统语言、本地化规则图，支持自定义 locales/*.json"],
      ["音乐音效", "Win32 MCI MIDI + PlaySound（v1.00-cn 存在 Error 70 切曲 Bug）", "3 大后端（内置 GeneralUser-GS SoundFont、原生 MIDI、无损 FLAC/WAV/MP3 OST）+ 分轨开关 + 无锁 WAV 混音"],
      ["高分榜", "写入 C:\\Windows\\d4s.hst（限 8 字节 ANSI 名字）", "UTF-8 scores.json 支持完整 Unicode 昵称，并支持 120 字节经典 d4s.hst 导入/导出"],
      ["数据目录", "直接写入系统 C:\\Windows\\ 与临时目录", "规范用户数据目录（~/.local/share/llk2、%APPDATA%\\llk2）+ 便携模式（portable.txt）"],
      ["状态提示", "无", "非模态 F12 状态监视器 / 防剧透提示助手（实时展示残牌、音轨与手柄状态）"],
      ["模组制作", "资源压缩封包于 EXE 内（ASPack + VB5 FRX）", "外置 assets/ 与 mods/<pack>/ 目录，通过启动器无需编程即可替换牌面、背景与音频"]
    ],
    controlsBanner: "鼠标、键盘与游戏手柄按键说明",
    controlsCols: ["输入设备", "按键 / 摇杆", "对应功能"],
    controlsRows: [
      ["鼠标", "左键 / 右键", "选中或消除两张相同牌面（≤ 2 折）/ 取消当前选中"],
      ["键盘（移动）", "方向键 / WASD / Tab / Shift+Tab", "自动跳过空格移动光标（边缘环绕，空行吸附最近牌）/ 按扫描顺序切换上、下一张残牌"],
      ["键盘（操作）", "Enter / Space / Backspace / Esc", "选中消除（标题界面开始游戏）/ 取消选中或关闭弹窗"],
      ["全局快捷键", "F2 / F11 (Alt+Enter) / F12", "开始新局（标题界面）/ 切换无边框全屏 / 开关 F12 状态监视器"],
      ["手柄（移动）", "十字键 / 左摇杆 / LB / RB", "自动跳过空格移动光标（支持长按连发）/ 跳至上一张或下一张残牌"],
      ["手柄（操作）", "A(×) 或 RT / B(○) 或 LT", "选中消除、开始游戏、确认过关弹窗 / 取消选中或返回"],
      ["手柄（辅助）", "X(□) 或 Y(△) / Back / Start", "开关棋盘提示配对高亮 / 开关 F12 监视器 / 开始新局（可在设置中开关手柄震动）"]
    ]
  },
  downloads: {
    noticeTitle: "下载与安装注意事项",
    noticeItems: [
      "<strong>不包含原版游戏素材</strong>：下载后请先运行 <code>llk2-launcher</code> →“素材与模组”选项卡，拖入您自己的 <code>D4s.exe (v1.02)</code> 或 <code>lianliankan2.ExE (v1.00-cn)</code> 完成本地解包（详见 <a href=\"#assets\">素材模组</a>）。",
      "<strong>覆盖升级不丢存档</strong>：官方发行包默认不含 <code>portable.txt</code>，所有配置、高分与素材均安全存放在用户目录，直接替换新版程序即可保留数据。如需绿色便携版，请在程序同级目录新建空文件 <code>portable.txt</code>。",
      "<strong>Windows SmartScreen 说明</strong>：开源构建未购买商业签名证书，首次运行若弹出 SmartScreen 提示请选择“更多信息 → 仍要运行”，建议使用下方 <code>SHA256SUMS.txt</code> 核验文件完整性。"
    ],
    statusLoading: "正在连接 GitHub Releases 获取最新版本信息...",
    statusLive: "已实时同步 GitHub Releases：{tag}（发布日期：{date}）",
    statusFallback: "当前显示内置缓存版本：{tag}（发布日期：{date}；无法访问 GitHub API 时自动启用）",
    tableBanner: "官方 64 位跨平台发行包",
    tableCols: ["系统与架构", "文件下载与大小", "默认入口与数据目录"],
    pkgDescriptions: {
      "linux-x86_64": {
        platform: "Linux (x86_64)",
        desc: "包含 <code>llk2-launcher</code> 与 <code>llk2-qt</code>（基于 Ubuntu 22.04，兼容 glibc 2.35+）。默认启动启动器，传入 <code>--qt</code> 可直进游戏。数据目录：<code>~/.local/share/llk2</code>"
      },
      "linux-aarch64": {
        platform: "Linux (aarch64 / ARM64)",
        desc: "适用于 ARM64 Linux 桌面与树莓派 4/5 等设备，包含 <code>llk2-launcher</code> 与 <code>llk2-qt</code>。数据目录：<code>~/.local/share/llk2</code>"
      },
      "win-x64": {
        platform: "Windows 10/11 (x64)",
        desc: "MSYS2 UCRT64 + SDL3 独立绿色包，自带全部 DLL 与嵌入式 Python 3（解包无需另装 Python）。运行 <code>llk2-launcher.exe</code> 或 <code>llk2-qt.exe</code>。数据目录：<code>%APPDATA%\\llk2</code>"
      },
      "win-arm64": {
        platform: "Windows 10/11 (ARM64)",
        desc: "MSYS2 CLANGARM64 原生 ARM64 Windows 构建，适用于骁龙等 ARM 笔记本，自带全部 DLL 与嵌入式 Python 3。数据目录：<code>%APPDATA%\\llk2</code>"
      }
    },
    freewareLine: "本软件为开源免费软件（CC0-1.0）",
    checksumTitle: "校验文件与 GitHub 发布页",
    checksumLinkLabel: "下载 SHA256SUMS.txt",
    releasePageLabel: "打开 GitHub Releases 完整发布页",
    verifyCmdTitle: "下载后校验 SHA-256 参考命令：",
    buildTitle: "从源码自行编译（含 llk2-imgui 与 llk2-bui）",
    buildNote: "如需编译 <code>llk2-imgui</code> 或可选的 Blender 风格 <code>llk2-bui</code>，请拉取 <code>remastered</code> 分支（含子模块），并参考仓库内的 <code>docs/BUILD_FOR_LINUX.md</code> 与 <code>docs/BUILD_FOR_WINDOWS.md</code>："
  },
  assets: {
    title: "◎ 素材准备与模组制作 ◎",
    introParagraphs: [
      "为尊重原版著作权，KAWAI连连看2 非官方重制版不分发任何原版图片、音效、MIDI 或商业原声带文件。玩家只需准备好自己原有的免费版可执行文件，通过内置纯 Python 3 解包器即可在数秒内提取全部 21 项必需素材。",
      "解包完成后，您还可继续导入无损 OST 原声带、更换 .sf2 SoundFont 音色库，或利用启动器内置的“模组工作室”零门槛定制任意牌面与关卡背景！"
    ],
    shotCaption: "llk2-launcher“素材与模组”选项卡：拖放 EXE/ZIP 自动校验哈希，以及免第三方修图软件的模组工作室",
    hashBanner: "【 支持的原版可执行文件与 SHA-256 校验值 】",
    hashCols: ["原版版本", "文件名", "预期 SHA-256 哈希值"],
    hashRows: [
      {
        ver: "官方繁体中文版 (v1.02)<br><a href=\"https://web.archive.org/web/20060423174908/http://myweb.hinet.net:80/home4/cps-chen/history/d4s/d4s.htm\" target=\"_blank\" rel=\"noopener\">CHEN PROGRAM STUDY 存档</a>",
        file: "D4s.exe",
        sha: "72c8a9882badac35faf618e40b751d4c11d1f1cdf935fb94043c41afdba64c7a"
      },
      {
        ver: "民间简体中文版 (v1.00-cn)<br><a href=\"http://www.llk.cn/LLK2/\" target=\"_blank\" rel=\"noopener\">LLK.cn</a>",
        file: "lianliankan2.ExE",
        sha: "d5306b7fdc3125259d49cee9054eaffebf67237f9240da82b244b932af7c919b"
      }
    ],
    extractBanner: "【 两种解包方法（纯 Python 3 标准库，免装 Wine） 】",
    extractCols: ["方式", "操作步骤"],
    extractRows: [
      [
        "方式 A<br><strong>图形界面（推荐）</strong>",
        "运行 <code>llk2-launcher</code> → 打开“素材与模组”选项卡 → 直接将 <code>D4s.exe</code>、<code>lianliankan2.ExE</code> 或包含它们的 <code>.zip</code> 压缩包拖入窗口 → 确认绿色 SHA-256 校验通过 → 点击“解包到默认 assets/”。切回“开始游戏”即可预览标题图与 42 张立体牌面！"
      ],
      [
        "方式 B<br><strong>命令行解包</strong>",
        "纯内存解壳 ASPack 并解析 VB5 FRX/PE 资源（零 pip 依赖）：<pre class=\"cps-code-block\"># 解包至当前目录 assets/\npython3 tools/extract_assets.py D4s.exe -o assets\n\n# 直接解包至 Linux 用户目录（支持 .zip 并顺带导入 OST）\npython3 tools/extract_assets.py D4s.zip -o ~/.local/share/llk2/assets --ost ./OST</pre>"
      ]
    ],
    storageBanner: "【 数据存储优先级与绿色便携模式 (Portable Mode) 】",
    storageCols: ["优先级", "触发条件", "当前生效数据目录"],
    storageRows: [
      ["1", "命令行参数 <code>--data-dir &lt;dir&gt;</code>", "所指定的 <code>&lt;dir&gt;</code>"],
      ["2", "环境变量 <code>LLK2_DATA_DIR</code>", "<code>$LLK2_DATA_DIR</code>"],
      ["3", "<strong>便携模式</strong>：程序（或 <code>$APPIMAGE</code>）旁存在 <code>portable.txt</code>，或可写目录已有 <code>assets/</code> / <code>config.json</code>", "程序所在文件夹（配置、高分、素材、模组全部自包含）"],
      ["4", "<strong>标准系统用户目录</strong>（官方发行包默认）", "Linux：<code>~/.local/share/llk2</code><br>Windows：<code>%APPDATA%\\llk2</code>"]
    ],
    extrasBanner: "【 进阶定制：无损 OST、SoundFont、模组包与多语言 】",
    extrasRows: [
      {
        title: "无损原声带 (OST)",
        html: "<div class=\"cps-ost-block\"><p>三首经典配乐分别对应：</p><ul class=\"cps-list\"><li><strong>101</strong> — Michael P. Sirotkin：<em>Aquarelle</em></li><li><strong>102</strong> — 中岛美雪：<em>空と君のあいだに</em></li><li><strong>103</strong> — Air Supply：<em>Making Love Out Of Nothing At All</em></li></ul><p>可参考 <a href=\"https://archive.org/details/0_pVh1BFkfw0AihZxQ7EIPAQ3YYA4X4BIQCLfLD8Q1bf\" target=\"_blank\" rel=\"noopener\">Internet Archive OST 存档</a>。</p><p>将自备的 <code>101..103.{flac,wav,mp3}</code> 放入 <code>assets/ost/</code>（或用启动器一键导入），再于“设置 → 音乐播放设备”切换为无损 OST 即可。</p></div>"
      },
      {
        title: "自定义 SoundFont (.sf2 / .sf3)",
        html: "默认随附 <strong>GeneralUser-GS.sf2</strong> 并由 TinySoundFont 实时合成。如需更换其他音色库，可在游戏内“设置 → 音乐播放设备 → 选择自定义 SoundFont”或启动器设置页随时指定。"
      },
      {
        title: "模组工作室 (mods/)",
        html: "在 <code>llk2-launcher</code> →“素材与模组”中点击“新建模组包”即可克隆基础素材到 <code>mods/&lt;名称&gt;/</code>。替换任意牌面（#0–41）时，内置无损 C++/Qt 生成器会自动保留 PNG 透明通道或四角抠图，居中生成 32×32 精绘与精准 <code>SRCAND</code>/<code>SRCPAINT</code> 遮罩（完整图集尺寸 <code>360×612</code>、9×5 格 <code>40×50</code>），同时支持替换 <code>600×450</code> 关卡背景、<code>500×375</code> 标题图及 WAV/MIDI。"
      },
      {
        title: "自定义界面语言 (locales/)",
        html: "参照 <code>locales/en.json</code> 翻译并保存为 <code>&lt;data_dir&gt;/locales/&lt;lang&gt;.json</code>，重启游戏即可自动出现在语言菜单。也可放置 <code>assets/locales/&lt;lang&gt;/Form_Explain_Picture.png</code> 覆盖该语言的规则说明图。"
      }
    ]
  },
  history: {
    title: "◎ 版本历史 ◎",
    introParagraphs: [
      "从 2002 年 CHEN PROGRAM STUDY 在 Windows 98 环境下用 Visual Basic 5 写就风靡大江南北的《KAWAI连连看2》，到二十余年后的今天我们将它彻底反编译并重铸为现代跨平台开源重制版。",
      "以下按时间倒序（最新在前），记录原版经典演进与非官方重制版的每一个重要里程碑。"
    ],
    tableBanner: "【 历年版本演进与开发记录 】",
    cols: ["版本 / 作品", "时间", "概述及更新说明"],
    rows: [
      {
        name: "llk2-ur v1.2.1<br>（Remaster）",
        date: "2026年12月",
        desc: "本周 v1.02 精准度审计 9 项修复、OST 重采样、桌面版音色库热切换与跨前端稳定性强化。",
        bullets: [
          "锁定 200 ms 连线闪烁前的时间加分并禁止闪烁中取消误断音效，计时条按 VB5 CLng 采用银行家舍入并支持自定义尺寸标题/关卡背景动态居中。",
          "为 FLAC/WAV/MP3 原声带新增非 44.1 kHz 平滑重采样、多声道下混与单声道大缓冲修复，并向桌面版回补热切换 SoundFont 时的 MIDI 乐器状态重播。",
          "修复 ImGui/WASM 提示框越界与死局残留提示、解决 llk2-bui 弹窗超时冻结与 ImGui 弹窗堆叠，并加固高分榜异常解析与空白昵称修剪。"
        ]
      },
      {
        name: "llk2-ur v1.2.0<br>（Remastered）",
        date: "2026年11月",
        desc: "原版 v1.02 计时与音效精准度深度校准、新增 WAV 无损 OST 流式播放与界面细节打磨。",
        bullets: [
          "新增 dr_wav 原生 .wav 无损原声带流式播放（与 .flac、.mp3 并列支持）。",
          "保留快速连点消除时的毫秒级计时累计，并复现原版 Win32 sndPlaySoundA 单声道音效即时切断机制。",
          "修正四语言第 7 关说明为“左右集中”、补齐 llk2-qt 的 F2 开新局快捷键，并使未上榜行比照原版留空。"
        ]
      },
      {
        name: "llk2-ur v1.1.0<br>（Remastered）",
        date: "2026年11月",
        desc: "全面引入键盘与游戏手柄操控体验的跨平台功能更新。",
        bullets: [
          "全前端支持键盘方向键/WASD 与 SDL3/SDL2 游戏手柄（含智能跳过空格光标与扫描序切牌）。",
          "新增可在设置中开关的手柄震动反馈（默认开启）及 F12 状态监视器手柄实时检测。",
          "修复 llk2-bui 鼠标点击棋盘后键盘快捷键失灵的焦点问题，并补充自动化回归测试。",
          "同步提供 Linux（x86_64/aarch64）与 Windows（x64/arm64）全部 4 个 64 位发行包。"
        ]
      },
      {
        name: "llk2-ur v1.0.0<br>（Remastered）",
        date: "2026年11月",
        desc: "首个公开跨平台 64 位重制发行版（C++20 + SDL3/SDL2 + Qt 6）。",
        bullets: [
          "100% 还原 v1.02 核心规则、7 大关卡移动逻辑、VB5 Rnd 随机数、200ms 闪电动画及 120 字节 d4s.hst 高分榜。",
          "提供三大桌面前端（llk2-qt、llk2-imgui、llk2-bui）及独立启动器兼模组工作室（llk2-launcher）。",
          "新增无尽模式、无边框全屏、1×～3×/等比自由缩放、四国语言、F12 监视器与三大音乐后端。"
        ]
      },
      {
        name: "llk2-re (main)<br>VB5 洁净室还原",
        date: "2026年10～11月",
        desc: "针对原版 D4s.exe (v1.02) 与 lianliankan2.ExE (v1.00-cn) 完成全量逆向工程与源码重建。",
        bullets: [
          "实现纯 Python 3 内存内 ASPack 解壳与 VB5 FRX/PE 资源提取工具。",
          "逐项核对全部 57 个原生函数过程，在 Wine VB5 环境下验证还原源码与原版行为一致。"
        ]
      },
      {
        name: "KAWAI连连看2<br>v1.00-cn（简中版）",
        date: "2002～2003年",
        desc: "由 Casm（LLK.cn / 原 LoveSnow.com）汉化的经典简体中文版（lianliankan2.ExE），在简体中文玩家群体中广为流传。",
        bullets: [
          "保留原版完整美术与音效，但因基于早期版本，在 NT/2000/XP 下 MIDI 换曲时易触发 Run-time error 70 报错（本重制版已彻底根除）。"
        ]
      },
      {
        name: "KAWAI连连看2<br>原版 V1.00～V1.02",
        date: "2002年02～08月",
        desc: "CHEN PROGRAM STUDY 打造的经典二代作品（D4s.exe），扩展为 16×9 大盘面并首创 7 大重力移动关卡。",
        bullets: [
          "V1.01（2002.08.01）：修复 Windows NT/2000 下背景音乐播放故障及鼠标与画面错位问题。",
          "V1.02（2002.08.09）：修复点击棋盘右下边缘导致数组越界的问题（即本重制版核心对齐基准）。"
        ]
      }
    ]
  },
  faq: {
    tocTitle: "常见问题",
    tocIntro: "汇总玩家在下载、提取素材、按键操控及跨平台运行时最常遇到的问题与解答（点击标题可快速跳转）：",
    cols: ["问 题", "说 明"],
    items: [
      {
        id: "Q011",
        q: "以后会移植后续版本（如 2003、2004、2005 版）吗？",
        aHtml: "不会，目前没有移植这些后续版本的计划，主要有两个原因：<ul class=\"cps-list\"><li><strong>接触较少：</strong>相比<strong>《KAWAI连连看2》</strong>，我个人很少接触或游玩过 2003、2004、2005 等后续版本。</li><li><strong>文字直接嵌入在图片素材中：</strong>这些较新版本把界面文字直接做进了图片里，若要做多语言本地化或模组扩展，要么直接修改图片文件，要么在图片上方硬叠覆盖层——在我看来，这两种方式都不够理想。</li></ul>"
      },
      {
        id: "Q010",
        q: "为什么官方下载包里没有附带原版图片、音效和 MIDI 音乐？",
        aHtml: "原版游戏中的宝可梦图案、背景图与 MIDI 曲目仍涉及第三方与原作者版权，因此本开源项目（CC0-1.0）坚持只分发原创代码。您只需自行准备原版免费发布的 <code>D4s.exe (v1.02)</code> 或 <code>lianliankan2.ExE (v1.00-cn)</code>，拖入 <code>llk2-launcher</code> →“素材与模组”即可几秒内完成本地解包（详见 <a href=\"#assets\">素材模组</a>）。"
      },
      {
        id: "Q009",
        q: "Windows 运行时弹出 SmartScreen“Windows 已保护你的电脑”，是否安全？",
        aHtml: "因为本项目为免费开源软件，未购置昂贵的商业代码签名证书。所有官方发行包均由 GitHub Actions 从公开源码自动编译生成，并附带 <code>SHA256SUMS.txt</code> 供核验。首次运行时点击<strong>“更多信息”→“仍要运行”</strong>即可。"
      },
      {
        id: "Q008",
        q: "为什么《KAWAI连连看2》经典模式没有“暂停”按钮？",
        aHtml: "我们原样保留了原作者的设计理念！当年 CHEN PROGRAM STUDY 官网 <strong>FAQ Q008</strong> 曾专门说明：<br><em>“因为当初的制作想法为过一关所花时间不多，且已提供中场休息功能，并能维持游戏的公平性。因为休闲娱乐游戏主要打发时间用，一旦有重要事情要办，还是以处理要紧事为主。记录还是可以随时随地再创新。”</em><br><br>不过如果您想轻松休闲或随时离开电脑，重制版也贴心加入了<strong>“游戏 → 无尽模式”</strong>，勾选<strong>“无限时间（轻松游玩）”</strong>即可随时停手（且不会覆盖经典排行榜）！"
      },
      {
        id: "Q007",
        q: "如何使用键盘或游戏手柄（Xbox / PlayStation / Switch）游玩？",
        aHtml: "从 <strong>v1.1.0</strong> 开始全前端开箱支持！直接按<strong>方向键 / WASD</strong> 或接入任意 SDL 兼容手柄（支持即插即用），盘面即会出现高对比青白光标并自动跳过空格；按 <strong>Enter / Space</strong>（手柄 <code>A</code>/<code>×</code>/<code>RT</code>）选中消除、<strong>Backspace / Esc</strong>（<code>B</code>/<code>○</code>/<code>LT</code>）取消、<strong>Tab</strong>（<code>LB</code>/<code>RB</code>）顺序切牌。手柄震动默认开启，可在“设置 → 控制器震动”中关闭；按 <code>F12</code> 可查看当前已连接手柄名称。"
      },
      {
        id: "Q006",
        q: "我的素材、配置和高分记录存在哪里？怎么开启绿色便携模式？",
        aHtml: "官方发行包默认统一保存在系统用户目录：<ul class=\"cps-list\"><li><strong>Linux</strong>：<code>~/.local/share/llk2</code>（或 <code>$XDG_DATA_HOME/llk2</code>）</li><li><strong>Windows</strong>：<code>%APPDATA%\\llk2</code>（不再写入 <code>C:\\Windows\\</code>！）</li></ul>如需全部文件随身携带，只需在 <code>.AppImage</code> 或 <code>llk2-launcher.exe</code> 同目录新建一个空白文件 <strong><code>portable.txt</code></strong> 即可启用绿色便携模式。"
      },
      {
        id: "Q005",
        q: "可以把老电脑里的 d4s.hst 高分榜文件导入重制版吗？",
        aHtml: "完全可以！重制版默认使用支持完整 Unicode 昵称的 <code>scores.json</code>，同时也内置精准的 120 字节原版 <code>d4s.hst</code> 双向导入/导出。在 <code>llk2-launcher</code> →“高分榜”选项卡（或游戏内排行榜界面）即可一键迁移。"
      },
      {
        id: "Q004",
        q: "为什么有 3 个前端（llk2-qt、llk2-imgui、llk2-bui），官方包里却只打包了 llk2-qt？",
        aHtml: "主要出于两点考虑：一是让普通玩家下载一个清爽的包就能获得体验最完整的原生界面（<code>llk2-qt</code> + <code>llk2-launcher</code>）；二是 <code>llk2-bui</code> 依赖 <strong>GPL-3.0-or-later</strong> 协议的 BUI 库，将其隔离在官方预编译包之外可确保官方发行版完全免除 GPL 约束。需要体验 <code>llk2-imgui</code> 或 Blender 风格的 <code>llk2-bui</code> 时，可随时按构建文档自行编译。"
      },
      {
        id: "Q003",
        q: "原版在 Windows XP/10 播放 MIDI 容易报错或无声，重制版如何解决？",
        aHtml: "重制版默认内置 <strong>TinySoundFont</strong> 软合成器并打包 <strong>GeneralUser-GS.sf2</strong> 音色库，完全不依赖老旧的系统 MCI MIDI 驱动，在 Linux 与 Windows 上开箱即响，同时根除了 <code>v1.00-cn</code> 切曲时的 Error 70 崩溃。您还可随时在设置菜单更换自定义 <code>.sf2</code>、切换原生 MIDI 或无损 FLAC/WAV/MP3 原声带，并独立开关 101～103 三首曲目。"
      },
      {
        id: "Q002",
        q: "升级到新版本时会不会覆盖我的素材、模组或高分记录？",
        aHtml: "不会！默认用户目录模式将个人数据与程序本体彻底分离，直接替换新版 AppImage 或覆盖解压 Windows ZIP 均不会丢失任何存档。如果启用了绿色便携模式，更新程序文件时注意保留原有的 <code>assets/</code>、<code>mods/</code>、<code>config.json</code> 和 <code>scores.json</code> 即可。"
      },
      {
        id: "Q001",
        q: "如何反馈手感差异、Bug 或贡献新语言翻译？",
        aHtml: "非常欢迎！语言包采用纯 JSON 格式，复制 <code>locales/en.json</code> 翻译后放入数据目录的 <code>locales/</code> 文件夹即可立即在游戏内验证。欢迎前往 <a href=\"https://github.com/hmtheboy154/llk2-re\" target=\"_blank\" rel=\"noopener\">GitHub 源码仓库</a> 提交 Issue 或 Pull Request。"
      }
    ]
  },
  links: {
    introRed: "本页汇总 KAWAI连连看2 非官方重制版源码仓库、原版历史档案及所采用的开源项目。",
    introBlue: "﹝点击左侧名称将在新标签页打开外部链接﹞",
    cols: ["网站 / 项目", "简介"],
    items: [
      {
        name: "llk2-re (GitHub)",
        url: "https://github.com/hmtheboy154/llk2-re",
        desc: "本项目完整源码仓库：包含 <code>remastered</code>（C++20/SDL/Qt6 重制版）与 <code>main</code>（1999 原版 VB5 反编译还原码），原创源码以 CC0-1.0 开源。"
      },
      {
        name: "llk2-ur-releases",
        url: "https://github.com/hmtheboy154/llk2-ur-releases",
        desc: "官方自动化 CI 构建与发布仓库，提供 Linux（x86_64/aarch64）AppImage、Windows（x64/arm64）ZIP 及 SHA256SUMS.txt。"
      },
      {
        name: "CHEN PROGRAM STUDY<br>(Wayback 存档)",
        url: "https://web.archive.org/web/20070615052321/http://myweb.hinet.net/home4/cps-chen/main.htm",
        desc: "原版作者陈一进先生（CPS）当年在 HiNet 的经典个人网站历史存档，亦是本网站视觉复刻的致敬原型。"
      },
      {
        name: "KAWAI连连看2 原页<br>(Wayback 存档)",
        url: "https://web.archive.org/web/20060423174908/http://myweb.hinet.net:80/home4/cps-chen/history/d4s/d4s.htm",
        desc: "原版《KAWAI连连看2 V1.02》在 CPS 官网上的经典介绍与下载存档页面。"
      },
      {
        name: "LLK.cn",
        url: "http://www.llk.cn/LLK2/",
        desc: "经典简体中文版 <code>lianliankan2.ExE (v1.00-cn)</code> 译者 Casm 维护的连连看专站（前身为经典网站 LoveSnow.com）。"
      },
      {
        name: "KAWAI连连看 OST<br>(Archive.org)",
        url: "https://archive.org/details/0_pVh1BFkfw0AihZxQ7EIPAQ3YYA4X4BIQCLfLD8Q1bf",
        desc: "Internet Archive 收录的经典三首背景音乐原声带存档，可配合本重制版的无损 OST 后端聆听。"
      },
      {
        name: "TinySoundFont",
        url: "https://github.com/schellingb/TinySoundFont",
        desc: "单头文件 SoundFont2 MIDI 合成库（MIT），提供跨平台零配置 General MIDI 软波表播放。"
      },
      {
        name: "GeneralUser GS",
        url: "https://github.com/mrbumpy409/GeneralUser-GS",
        desc: "随附于本项目的高品质 General MIDI 音色库（<code>soundfont.sf2</code>）。"
      },
      {
        name: "SDL",
        url: "https://github.com/libsdl-org/SDL",
        desc: "Simple DirectMedia Layer（zlib），提供跨平台图像渲染、音频输出与游戏手柄输入支持。"
      },
      {
        name: "Qt 6",
        url: "https://www.qt.io/",
        desc: "跨平台原生桌面 UI 框架（LGPL-3.0），驱动主力前端 <code>llk2-qt</code> 与独立启动器 <code>llk2-launcher</code>。"
      },
      {
        name: "Dear ImGui",
        url: "https://github.com/ocornut/imgui",
        desc: "轻量即时模式 GUI 库（MIT），驱动精简单窗口前端 <code>llk2-imgui</code>。"
      },
      {
        name: "BUI",
        url: "https://github.com/ppmpreetham/BUI",
        desc: "Blender 风格独立 GUI 库（GPL-3.0-or-later），驱动可选前端 <code>llk2-bui</code>。"
      }
    ]
  }
};
