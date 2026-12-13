/* Vietnamese (vi) locale for llk2-ur companion website */
window.LLK2_LOCALES = window.LLK2_LOCALES || {};

window.LLK2_LOCALES["vi"] = {
  meta: {
    siteTitle: "KAWAI連連看2 — Unofficial Remaster",
    menuToggle: "Menu",
    since: "Since 2026/11",
    best: "Best 800x600",
    counterLabel: "Tổng lượt tải",
    counterFallbackLabel: "Phiên bản {tag}",
    counterTitle: "Tổng lượt tải trên GitHub Releases",
    counterFallbackTitle: "Bộ đếm phiên bản (chế độ ngoại tuyến)",
    copied: "Đã sao chép vào bộ nhớ tạm!",
    copyBtn: "Sao chép",
    copyShaBtn: "Sao chép SHA-256",
    themeLight: "Sáng",
    themeDark: "Tối",
    clickZoom: "(Nhấn vào ảnh để phóng to toàn bộ cửa sổ)",
    footerNote: "Trang giới thiệu KAWAI連連看2 — Unofficial Remaster (llk2-ur) | Giao diện cổ điển đầu thập niên 2000 tri ân CHEN PROGRAM STUDY. Mã nguồn gốc theo giấy phép CC0-1.0, không phân phối tài nguyên bản quyền."
  },
  nav: [
    { id: "news",      label: "Tin tức" },
    { id: "overview",  label: "Giới thiệu" },
    { id: "play",      label: "Chơi ngay!" },
    { id: "about",     label: "Về dự án" },
    { id: "features",  label: "Tính năng" },
    { id: "downloads", label: "Tải xuống" },
    { id: "assets",    label: "Tài nguyên" },
    { id: "history",   label: "Lịch sử" },
    { id: "faq",       label: "Hỏi đáp" },
    { id: "links",     label: "Liên kết" }
  ],
  news: {
    heading: "Tin tức mới nhất",
    entries: [
      {
        date: "2026/12/14",
        highlight: "Phát hành KAWAI連連看2 — Unofficial Remaster v1.2.1! Hiệu chỉnh chuẩn v1.02, Resampling OST & Tăng độ ổn định!",
        bullets: [
          "Khắc phục 9 điểm trong đợt kiểm tra định kỳ với <code>D4s.exe (v1.02)</code>: chốt thưởng thời gian trước hiệu ứng chớp 200 ms (không bao giờ bị âm điểm sát mốc 600 giây), bỏ qua lệnh hủy khi đang chớp nối, khớp làm tròn ngân hàng VB5 trên thanh giờ và tự căn giữa ảnh nền mod mọi kích thước.",
          "Nâng cấp bộ phát âm thanh trên Desktop &amp; WebAssembly: hỗ trợ resampling mượt cho nhạc OST khác 44.1 kHz (<code>.flac</code>/<code>.wav</code>/<code>.mp3</code>), trộn âm an toàn cho tệp &gt;2 kênh, và phát lại trạng thái nhạc cụ MIDI khi đổi nóng SoundFont <code>.sf2</code> giữa bài trên bản máy tính.",
          "Tăng độ bền giao diện &amp; lưu điểm: sửa lỗi tràn chỉ số khung gợi ý trên <code>llk2-imgui</code>/WASM và xóa gợi ý cũ khi hết nước, sửa lỗi kẹt hộp thoại hết giờ trên <code>llk2-bui</code>, cùng cơ chế đọc bảng điểm an toàn trước tệp lỗi. Tải ngay tại <a href=\"#downloads\">Tải xuống</a> hoặc chơi trực tiếp tại <a href=\"#play\">Chơi ngay!</a>."
        ]
      },
      {
        date: "2026/11/29",
        highlight: "Phát hành KAWAI連連看2 — Unofficial Remaster v1.2.0! Tinh chỉnh chuẩn xác bản gốc v1.02 & Hỗ trợ OST WAV!",
        bullets: [
          "Rà soát chuyên sâu từng thủ tục mã máy với <code>D4s.exe (v1.02)</code>: giữ nguyên mili-giây đếm giờ khi nhấp ghép bài liên tiếp và tái hiện đúng cơ chế ngắt âm đơn kênh <code>sndPlaySoundA</code> của Win32.",
          "Bổ sung phát nhạc nền OST lossless định dạng <code>.wav</code> (<code>dr_wav</code>) bên cạnh <code>.flac</code> và <code>.mp3</code> trong thư mục <code>assets/ost/</code>.",
          "Hoàn thiện đồng bộ giao diện: sửa tên quy tắc màn 7 thành <strong>Gom trái/phải</strong>, bổ sung phím tắt <code>F2</code> tạo ván mới trên <code>llk2-qt</code> và để trống các dòng chưa có điểm giống hệt <code>Form_Table</code> gốc. Tải ngay tại mục <a href=\"#downloads\">Tải xuống</a>."
        ]
      },
      {
        date: "2026/11/27",
        highlight: "Phát hành KAWAI連連看2 — Unofficial Remaster v1.1.0! Hỗ trợ đầy đủ Bàn phím & Tay cầm!",
        bullets: [
          "Cả 3 giao diện (<code>llk2-qt</code>, <code>llk2-imgui</code>, <code>llk2-bui</code>) nay đều hỗ trợ <strong>Bàn phím (Phím mũi tên / WASD)</strong> và <strong>Tay cầm chơi game SDL3/SDL2</strong> (Xbox, PlayStation DualSense, Switch Pro, Steam Deck).",
          "Bổ sung con trỏ bàn cờ thông minh tự động bỏ qua ô trống với viền xanh/trắng nổi bật (chuyển đổi mượt với chuột), rung phản hồi theo hiệu ứng âm thanh (bật mặc định, tùy chỉnh trong Cài đặt) và hiển thị tên tay cầm trực tiếp trong <code>F12</code> Bộ giám sát.",
          "Khắc phục lỗi mất tiêu điểm bàn phím sau khi nhấp chuột trên <code>llk2-bui</code> và phát hành đủ 4 gói 64-bit gốc (Linux x86_64/aarch64 AppImage, Windows x64/arm64 ZIP). Xem ngay tại mục <a href=\"#downloads\">Tải xuống</a>."
        ]
      },
      {
        date: "2026/11/26",
        highlight: "Ra mắt bản phát hành 64-bit đa nền tảng v1.0.0 — Tái hiện ký ức KAWAI連連看2 1999/2002!",
        bullets: [
          "Bản phát hành CI tự động đầu tiên gồm <code>llk2-qt</code> và trình khởi chạy <code>llk2-launcher</code> tích hợp Xưởng Mod, đi kèm tệp kiểm tra <code>SHA256SUMS.txt</code>.",
          "Giữ nguyên 100% 7 màn chơi cổ điển, 6 kiểu trượt trọng lực, thuật toán <code>CheckLink0..3</code> (tối đa 2 góc ngoặt), bộ sinh ngẫu nhiên VB5 <code>Rnd</code> và ghép hình <code>SRCAND</code>/<code>SRCPAINT</code>, đồng thời thêm Chế độ Vô tận, Toàn màn hình không viền, 4 ngôn ngữ và 3 bộ phát nhạc.",
          "Mới cài lần đầu? Hãy xem mục <a href=\"#assets\">Tài nguyên</a> và kéo thả tệp <code>D4s.exe</code> hoặc <code>lianliankan2.ExE</code> của bạn vào trình khởi chạy để trích xuất tại máy trong vài giây."
        ]
      },
      {
        date: "2026/11/20",
        highlight: "Hoàn tất dịch ngược sạch 100% bản VB5 gốc (v1.02 & v1.00-cn) và bộ kiểm thử tự động!",
        bullets: [
          "Đã đối chiếu toàn bộ 57 thủ tục mã máy của bản Phồn thể <code>D4s.exe (v1.02)</code> và bản Giản thể <code>lianliankan2.ExE (v1.00-cn)</code> của Casm; mã nguồn VB5 phục dựng lưu tại <a href=\"https://github.com/hmtheboy154/llk2-re/tree/main\" target=\"_blank\" rel=\"noopener\">llk2-re (nhánh main)</a>.",
          "Nhân lõi <code>libllk2_core</code> vượt qua 8/8 bài kiểm thử tự động <code>ctest</code> về tính điểm, đếm giờ, đảo bàn, sửa lỗi bấm mép bàn cờ và tương thích chuẩn tệp điểm cũ <code>d4s.hst</code> 120 byte."
        ]
      }
    ]
  },
  overview: {
    title: "◎ KAWAI連連看2 — Bản Làm Lại Không Chính Thức ◎",
    latestPrefix: "Phiên bản mới nhất: ",
    quickPlay: "Chơi ngay!",
    quickDownloads: "Tải xuống ngay",
    quickFeatures: "So sánh tính năng",
    quickAssets: "Hướng dẫn trích xuất tài nguyên",
    shots: [
      {
        section: "Hình ảnh 1 — Màn hình tiêu đề",
        src: "assets/screenshots/qt_title.png",
        caption: "Màn hình tiêu đề cổ điển trên llk2-qt (khung cửa sổ desktop gốc, hỗ trợ phóng to 1×–3× và co giãn tự do)"
      },
      {
        section: "Hình ảnh 2 — Màn chơi cổ điển",
        src: "assets/screenshots/qt_gameplay.png",
        caption: "Bàn cờ 16×9 quen thuộc trên llk2-qt cùng khung con trỏ xanh dương dành cho bàn phím & tay cầm"
      },
      {
        section: "Hình ảnh 3 — Bộ giám sát trạng thái (F12)",
        src: "assets/screenshots/qt_inspector.png",
        caption: "Cửa sổ F12 hiển thị trực tiếp màn chơi, bộ phát SoundFont, tên tay cầm và gợi ý chống lộ đáp án"
      },
      {
        section: "Hình ảnh 4 — Trình khởi chạy & Xem trước tài nguyên",
        src: "assets/screenshots/launcher_play.png",
        caption: "llk2-launcher: chọn giao diện, xem trước màn hình tiêu đề & 42 quân bài 3D, kiểm tra đủ 21 tệp bắt buộc"
      }
    ],
    rulesSection: "Luật chơi & Chế độ mới",
    rulesShot: {
      src: "assets/screenshots/qt_rules_en.png",
      caption: "Cửa sổ Luật chơi đa ngôn ngữ (giữ nguyên hình minh họa đường nối cổ điển kèm chữ Việt hóa / Anh hóa)"
    },
    rulesText: "Giữ trọn lối chơi kinh điển của KAWAI連連看2 (KAWAI Liên Liên Khán 2), hay thường quen gọi là Pikachu cổ điển: nối hai quân bài giống nhau (bao gồm nhóm 4 ô Hoa và 4 ô Mùa) trên bàn 16×9 (144 quân) bằng đường nối tối đa 2 góc ngoặt. Chinh phục liên tiếp 7 màn chơi (Cố định, Dồn lên, Dồn xuống, Dồn trái, Dồn phải, Tách trái/phải, Gom trái/phải), hoặc mở Chế độ Vô tận để luyện tập vòng lặp tùy chọn màn với Không giới hạn thời gian và Đảo bài vô hạn!",
    sysReqSection: "Yêu cầu hệ thống & Điều khiển",
    sysReqItems: [
      "<strong>Hệ điều hành hỗ trợ</strong>: Linux (x86_64 &amp; aarch64 AppImage, glibc 2.35+) và Windows 10/11 (64-bit x64 &amp; ARM64 giải nén chạy ngay).",
      "<strong>Điều khiển</strong>: Chuột, Bàn phím và Tay cầm.",
      "<strong>Ngôn ngữ</strong>: Tích hợp sẵn Phồn thể (<code>zh-TW</code>), Giản thể (<code>zh-CN</code>), Tiếng Anh (<code>en</code>) và <strong>Tiếng Việt (<code>vi</code>)</strong>, tự nhận diện ngôn ngữ hệ thống và chuyển trực tiếp trong game.",
      "<strong>Âm thanh</strong>: Tích hợp sẵn bộ tổng hợp MIDI <code>GeneralUser-GS</code> chạy ngay không cần cài thêm, kèm tùy chọn MIDI hệ thống và nhạc nền OST lossless FLAC/WAV/MP3."
    ],
    noticeTitle: "Lưu ý quan trọng",
    noticeParagraphs: [
      "Dự án mã nguồn mở này chỉ phát hành mã C++20 / SDL3 / SDL2 / Qt 6 viết mới và tệp thực thi sạch, <strong>không đóng gói sẵn hình ảnh, biểu tượng, âm thanh, nhạc MIDI hay OST có bản quyền của bản gốc</strong>.",
      "<span class=\"cps-warn-red\">Trước khi chơi, hãy chuẩn bị bản sao tệp gốc miễn phí D4s.exe (v1.02) hoặc lianliankan2.ExE (v1.00-cn) của riêng bạn, rồi kéo thả vào llk2-launcher → Tài nguyên &amp; Mod để tự động kiểm tra SHA-256 và trích xuất ngay tại máy!</span>",
      "Bản dựng Windows được biên dịch tự động trên GitHub Actions không có chữ ký số thương mại. Nếu Windows SmartScreen hiện \"Windows protected your PC\" ở lần mở đầu tiên, hãy chọn More info → Run anyway và kiểm tra mã băm bằng SHA256SUMS.txt."
    ],
    changelogPrefix: "Phiên bản mới nhất ",
    changelogItems: [
      "<strong>v1.2.1 (2026.12.14)</strong> Sửa thưởng thời gian sát giờ &amp; hủy chọn giữa hiệu ứng chớp 200 ms, khớp làm tròn VB5 &amp; căn giữa nền mod tự động, bổ sung resampling OST khác 44.1 kHz &amp; đổi nóng SoundFont giữa bài trên máy tính, sửa lỗi khung gợi ý/hộp thoại/bảng điểm trên Qt/ImGui/BUI/WASM.",
      "<strong>v1.2.0 (2026.11.29)</strong> Hỗ trợ phát nhạc OST .wav lossless, chuẩn hóa bộ đếm giờ khi nhấp nhanh &amp; ngắt hiệu ứng âm thanh đơn kênh chuẩn v1.02, sửa tên màn 7 (Gom trái/phải), thêm phím F2 trên llk2-qt và để trống dòng bảng điểm chưa có kỷ lục.",
      "<strong>v1.1.0 (2026.11.27)</strong> Bổ sung điều khiển Bàn phím &amp; Tay cầm SDL3/SDL2 trên cả 3 giao diện, con trỏ tự bỏ qua ô trống, rung phản hồi tùy chỉnh (bật mặc định), hiển thị tên tay cầm ở F12 và sửa lỗi tiêu điểm bàn phím trên llk2-bui.",
      "<strong>v1.0.0 (2026.11.26)</strong> Phát hành 4 gói 64-bit đa nền tảng đầu tiên: chuẩn 100% lối chơi v1.02, thêm Chế độ Vô tận, phóng to 1×–3× &amp; Toàn màn hình không viền, 3 bộ phát nhạc, 4 ngôn ngữ, tương thích d4s.hst và trình khởi chạy Xưởng Mod."
    ],
    downloadSection: "Tải phần mềm",
    freewareText: "Phần mềm tự do mã nguồn mở miễn phí (mã gốc theo giấy phép CC0-1.0)",
    dlAllLink: "Xem tất cả 4 bản tải xuống, SHA256SUMS và hướng dẫn biên dịch"
  },
  play: {
    title: "◎ Chơi KAWAI連連看2 trực tiếp trên trình duyệt (WebAssembly) ◎",
    openFullBtn: "Mở toàn trang",
    assetsLink: "Hướng dẫn tài nguyên",
    downloadsLink: "Tải bản máy tính",
    tipsTitle: "Thông tin bản WebAssembly (llk2-imgui · SDL3 · WebGL)",
    tips: [
      "<strong>Chạy 100% cục bộ trên trình duyệt</strong>: Chỉ cần kéo thả một lần tệp <code>D4s.exe (v1.02)</code>, <code>lianliankan2.ExE (v1.00-cn)</code>, <code>.zip</code> hoặc thư mục Mod của riêng bạn — tài nguyên, cài đặt và bảng điểm sẽ lưu trong <strong>IndexedDB</strong> của trình duyệt.",
      "<strong>Tải SoundFont GeneralUser-GS (31 MB) theo nhu cầu</strong>: Game khởi động tức thì với bộ tổng hợp nhẹ tích hợp; bất cứ lúc nào bạn có thể vào <strong>Cài đặt → Thiết bị phát nhạc → Tải GeneralUser-GS.sf2 (31 MB)...</strong> ngay trong game để tải kèm thanh tiến trình và lưu đệm.",
      "<strong>Điều khiển &amp; lưu điểm đầy đủ</strong>: Hỗ trợ Chuột (chuột phải để hủy chọn), Bàn phím (Mũi tên / WASD / Enter / Tab / F2 / F11 / F12), Tay cầm, nhạc OST tùy chỉnh và Nhập/Xuất tệp <code>d4s.hst</code>."
    ]
  },
  about: {
    sections: [
      {
        title: "【Giới thiệu dự án】",
        html: "Dự án: KAWAI連連看2 - Unofficial Remaster (<code>llk2-ur</code>) · <a href=\"https://github.com/hmtheboy154/llk2-re/tree/remastered\" target=\"_blank\" rel=\"noopener\">GitHub (remastered)</a><br>Người duy trì: <a href=\"https://github.com/hmtheboy154\" target=\"_blank\" rel=\"noopener\"><strong>hmtheboy154</strong></a> (cùng sự hỗ trợ của AI)<br>Ra mắt trang web: Tháng 11/2026<br><br>Dự án hướng đến việc bảo tồn tựa game nối thú <em>KAWAI連連看2</em> gắn liền với tuổi thơ của bao thế hệ, giúp trò chơi chạy mượt mà ở chế độ 64-bit gốc trên Linux và Windows hiện đại mà không đánh mất cảm giác bấm tay nguyên bản."
      },
      {
        title: "【Kiến trúc & Giấy phép mã nguồn mở】",
        html: "Bản làm lại được phân lớp tách biệt rõ ràng:<ul class=\"cps-list\"><li><strong>libllk2_core</strong>: Nhân lõi C++20 thuần không phụ thuộc giao diện, tái hiện chính xác bàn cờ 18×11, CheckLink0..3, bộ sinh ngẫu nhiên VB5 Rnd, 7 kiểu trọng lực và đọc/ghi tệp <code>d4s.hst</code> 120 byte.</li><li><strong>libllk2_media</strong>: Bộ dựng hình SDL3/SDL2 (ghép từng điểm ảnh <code>SRCAND</code>/<code>SRCPAINT</code> chuẩn Win32 BitBlt), tổng hợp TinySoundFont, MIDI gốc, phát nhạc OST lossless và bộ trộn SFX WAV không khóa.</li><li><strong>3 Giao diện độc lập + Trình khởi chạy riêng</strong>: <code>llk2-qt</code> (Qt 6 chính), <code>llk2-imgui</code> (Dear ImGui gọn nhẹ), <code>llk2-bui</code> (phong cách Blender) và <code>llk2-launcher</code> (Xưởng Mod).</li></ul><br>Toàn bộ mã do dự án tự viết được phát hành vào phạm vi công cộng theo <strong>CC0-1.0 Universal</strong>. Giao diện tùy chọn <code>llk2-bui</code> liên kết với thư viện BUI (GPL-3.0-or-later) nên được cách ly riêng thành mục tiêu độc lập; các gói phát hành chính thức chỉ gồm <code>llk2-qt</code> và <code>llk2-launcher</code>, hoàn toàn không dính ràng buộc GPL."
      },
      {
        title: "【Lời tri ân】",
        html: "Trân trọng cảm ơn tác giả gốc <strong>CHEN PROGRAM STUDY (Trần Nhất Tiến / 陳一進)</strong> đã tạo ra trò chơi miễn phí tuyệt vời gắn bó với tuổi thơ chúng ta, và <strong>Casm (LLK.cn / LoveSnow.com)</strong> với bản tiếng Trung Giản thể phổ biến <code>v1.00-cn</code>.<br><br>Nhắc lại tinh thần của tác giả CPS trong trang <em>Về tác giả</em>: tạo ra những trò chơi trí tuệ nhỏ gọn, không cần cài đặt phức tạp — vì niềm vui mới là điều quan trọng nhất!"
      }
    ]
  },
  features: {
    noticeTitle: "Lưu ý về giao diện & Tương thích",
    noticeItems: [
      "Cả 3 giao diện (<code>llk2-qt</code>, <code>llk2-imgui</code>, <code>llk2-bui</code>) dùng chung hoàn toàn nhân <code>libllk2_core</code>, tệp cấu hình <code>config.json</code> và bảng xếp hạng <code>scores.json</code>.",
      "Gói phát hành chính thức tích hợp sẵn <code>llk2-qt</code> và <code>llk2-launcher</code>; <code>llk2-imgui</code> và <code>llk2-bui</code> có thể tự biên dịch từ mã nguồn nếu muốn trải nghiệm."
    ],
    frontendsBanner: "BA GIAO DIỆN DESKTOP & TRÌNH KHỞI CHẠY ĐỘC LẬP",
    frontendsCols: ["Tệp chạy", "Công nghệ & Điểm nổi bật", "Xem trước", "Giấy phép"],
    frontendsRows: [
      {
        name: "llk2-qt",
        desc: "<strong>Giao diện chính</strong> (Qt 6 Widgets + SDL3/SDL2). Thanh menu &amp; hộp thoại chuẩn hệ điều hành, hỗ trợ đầy đủ dấu tiếng Việt &amp; CJK. Có sẵn trong gói phát hành.",
        thumb: { src: "assets/screenshots/qt_gameplay.png", caption: "Màn chơi trên cửa sổ desktop llk2-qt" },
        license: "CC0-1.0"
      },
      {
        name: "llk2-imgui",
        desc: "<strong>Giao diện một cửa sổ siêu nhẹ</strong> (SDL3/SDL2 + Dear ImGui + FreeType). Gộp phông chữ FreeType Latin/Tiếng Việt/CJK sắc nét, mở tức thì.",
        thumb: { src: "assets/screenshots/imgui_gameplay.png", caption: "Màn chơi siêu nhẹ trên llk2-imgui" },
        license: "CC0-1.0"
      },
      {
        name: "llk2-bui",
        desc: "<strong>Giao diện phong cách Blender</strong> (BUI <code>bui::kit</code>, biên dịch tùy chọn). Chuyển đổi giao diện Blender Tối/Sáng, trình duyệt tệp và cửa sổ Bộ giám sát kiểu Blender.",
        thumb: { src: "assets/screenshots/bui_gameplay.png", caption: "Giao diện Blender Tối trên llk2-bui" },
        license: "GPL-3.0-or-later (tách riêng)"
      },
      {
        name: "llk2-launcher",
        desc: "<strong>Trình khởi chạy &amp; Xưởng Mod</strong> (Qt 6). Kéo thả giải nén EXE/ZIP, kiểm tra SHA-256, xem trước 42 quân bài, chỉnh sửa hình ảnh/nhạc nền giữ nguyên chất lượng gốc, quản lý điểm cao và chẩn đoán.",
        thumb: { src: "assets/screenshots/launcher_mods.png", caption: "Thẻ Tài nguyên & Mod trên llk2-launcher" },
        license: "CC0-1.0"
      }
    ],
    compareBanner: "SO SÁNH BẢN LÀM LẠI VS BẢN GỐC VB5 1999",
    compareCols: ["Hạng mục", "Bản gốc 1999 VB5 (v1.02 / v1.00-cn)", "Bản Làm Lại"],
    compareRows: [
      ["Nền tảng", "Windows 95/98/XP (32-bit VB5 + Win32 GDI)", "Linux, Windows (64-bit gốc C++20 + SDL3/SDL2)"],
      ["Giao diện UI", "Một cửa sổ VB5 cố định", "3 giao diện riêng (Qt 6 / Dear ImGui / BUI) + trình khởi chạy llk2-launcher"],
      ["Chế độ chơi", "Chỉ có chiến dịch 7 màn cổ điển", "7 màn cổ điển + Chế độ Vô tận (Vòng lặp toàn bộ/chọn màn, tùy chọn Không giới hạn giờ & Đảo bài vô hạn)"],
      ["Điều khiển", "Chỉ dùng chuột", "Chuột + Bàn phím (Mũi tên/WASD/Tab/Enter) + Tay cầm"],
      ["Hiển thị", "Cố định 768×550", "1×, 1.5×, 2×, 3×, Co giãn tự do giữ tỷ lệ, lọc Điểm ảnh sắc nét / Mượt, Toàn màn hình không viền (F11 / Alt+Enter)"],
      ["Ngôn ngữ", "Cố định Big5 (v1.02) hoặc GBK (v1.00-cn)", "Tích hợp zh-TW, zh-CN, en, vi tự nhận diện OS, Luật chơi bản địa hóa & mở rộng locales/*.json"],
      ["Âm thanh", "Win32 MCI MIDI + PlaySound (lỗi Error 70 trên v1.00-cn)", "3 bộ phát (SoundFont GeneralUser-GS, MIDI hệ thống, OST lossless FLAC/WAV/MP3) + bật/tắt từng bài + trộn WAV không trễ"],
      ["Điểm cao", "C:\\Windows\\d4s.hst (tên ANSI tối đa 8 byte)", "scores.json UTF-8 (hỗ trợ tên có dấu tiếng Việt đầy đủ) + Nhập/Xuất chuẩn tệp cũ d4s.hst 120 byte"],
      ["Lưu trữ", "Ghi thẳng vào C:\\Windows\\ & thư mục tạm", "Thư mục người dùng chuẩn (~/.local/share/llk2, %APPDATA%\\llk2) + Chế độ Di động (portable.txt)"],
      ["Giám sát / Gợi ý", "Không có", "Bộ giám sát F12 không chặn thao tác + Gợi ý cặp ghép an toàn (hiển thị cả tên tay cầm)"],
      ["Tùy biến Mod", "Nén cứng trong EXE (ASPack + VB5 FRX)", "Thư mục assets/ & mods/<pack>/ quản lý qua Xưởng Mod (tích hợp sẵn công cụ tự động tạo mặt nạ quân bài sắc nét)"]
    ],
    controlsBanner: "BẢNG ĐIỀU KHIỂN CHUỘT, BÀN PHÍM & TAY CẦM",
    controlsCols: ["Thiết bị", "Phím / Nút bấm", "Chức năng"],
    controlsRows: [
      ["Chuột", "Chuột trái / Chuột phải", "Chọn hoặc ghép cặp hai quân bài giống nhau (≤ 2 góc ngoặt) / Hủy chọn"],
      ["Bàn phím (Di chuyển)", "Phím mũi tên / WASD / Tab / Shift+Tab", "Di chuyển con trỏ tự bỏ qua ô trống (cuộn vòng ở mép) / Nhảy sang quân còn lại tiếp theo hoặc trước đó"],
      ["Bàn phím (Thao tác)", "Enter / Space / Backspace / Esc", "Chọn/ghép quân (hoặc bắt đầu chơi ở màn tiêu đề) / Hủy chọn hoặc đóng hộp thoại"],
      ["Phím tắt toàn cục", "F2 / F11 (Alt+Enter) / F12", "Ván mới (ở màn tiêu đề) / Bật tắt Toàn màn hình không viền / Bật tắt Bộ giám sát F12"],
      ["Tay cầm (Di chuyển)", "D-Pad / Cần gạt trái / LB / RB", "Di chuyển con trỏ bỏ qua ô trống (hỗ trợ giữ lặp) / Nhảy quân trước hoặc kế tiếp"],
      ["Tay cầm (Thao tác)", "A (×) hoặc RT / B (○) hoặc LT", "Chọn/ghép quân, bắt đầu chơi, xác nhận qua màn / Hủy chọn hoặc quay lại"],
      ["Tay cầm (Hỗ trợ)", "X (□) hoặc Y (△) / Back / Start", "Bật tắt tô sáng cặp gợi ý / Mở Bộ giám sát F12 / Bắt đầu ván mới (tùy chỉnh rung trong Cài đặt)"]
    ]
  },
  downloads: {
    noticeTitle: "Lưu ý tải xuống & Cài đặt",
    noticeItems: [
      "<strong>Không kèm sẵn tài nguyên gốc</strong>: Sau khi tải về, mở <code>llk2-launcher</code> → thẻ <strong>Tài nguyên &amp; Mod</strong> rồi kéo thả tệp <code>D4s.exe (v1.02)</code> hoặc <code>lianliankan2.ExE (v1.00-cn)</code> của bạn để trích xuất tại máy (xem <a href=\"#assets\">Tài nguyên</a>).",
      "<strong>Nâng cấp không mất dữ liệu</strong>: Các gói chính thức không chứa <code>portable.txt</code> để toàn bộ tài nguyên, mod, cài đặt và điểm cao luôn an toàn trong thư mục người dùng. Muốn chạy di động trên USB, chỉ cần tạo tệp trống <code>portable.txt</code> ngay cạnh tệp chạy.",
      "<strong>Lưu ý Windows SmartScreen</strong>: Bản dựng mã nguồn mở trên GitHub Actions không ký chứng chỉ thương mại. Lần đầu mở trên Windows nếu gặp cảnh báo SmartScreen, hãy bấm <strong>More info → Run anyway</strong> và đối chiếu bằng <code>SHA256SUMS.txt</code>."
    ],
    statusLoading: "Đang kết nối GitHub Releases để lấy thông tin phiên bản mới nhất...",
    statusLive: "Đã đồng bộ trực tiếp từ GitHub Releases: {tag} (Ngày phát hành: {date})",
    statusFallback: "Đang hiển thị bản lưu sẵn đã xác thực: {tag} (Ngày phát hành: {date} · Tự dùng khi ngoại tuyến)",
    tableBanner: "CÁC GÓI PHÁT HÀNH 64-BIT CHÍNH THỨC",
    tableCols: ["Hệ điều hành & Kiến trúc", "Tệp tải xuống & Dung lượng", "Cổng chạy & Thư mục dữ liệu"],
    pkgDescriptions: {
      "linux-x86_64": {
        platform: "Linux (x86_64)",
        desc: "Gồm <code>llk2-launcher</code> &amp; <code>llk2-qt</code> (dựng trên Ubuntu 22.04, tương thích glibc 2.35+). Mặc định mở trình khởi chạy; thêm <code>--qt</code> để vào thẳng game. Dữ liệu: <code>~/.local/share/llk2</code>"
      },
      "linux-aarch64": {
        platform: "Linux (aarch64 / ARM64)",
        desc: "AppImage ARM64 gốc cho máy tính &amp; bo mạch Linux ARM (Raspberry Pi 4/5...), gồm <code>llk2-launcher</code> &amp; <code>llk2-qt</code>. Dữ liệu: <code>~/.local/share/llk2</code>"
      },
      "win-x64": {
        platform: "Windows 10/11 (x64)",
        desc: "Gói nén độc lập MSYS2 UCRT64 + SDL3 gồm đủ DLL và Python 3 nhúng sẵn (không cần cài thêm Python để trích xuất). Chạy <code>llk2-launcher.exe</code> hoặc <code>llk2-qt.exe</code>. Dữ liệu: <code>%APPDATA%\\llk2</code>"
      },
      "win-arm64": {
        platform: "Windows 10/11 (ARM64)",
        desc: "Gói Windows ARM64 gốc (MSYS2 CLANGARM64) cho máy tính Snapdragon/ARM64 kèm đủ DLL và Python 3 nhúng. Dữ liệu: <code>%APPDATA%\\llk2</code>"
      }
    },
    freewareLine: "Phần mềm tự do mã nguồn mở miễn phí (CC0-1.0)",
    checksumTitle: "Kiểm tra mã băm & Trang phát hành GitHub",
    checksumLinkLabel: "Tải SHA256SUMS.txt",
    releasePageLabel: "Mở trang GitHub Releases đầy đủ",
    verifyCmdTitle: "Lệnh kiểm tra SHA-256 trên máy:",
    buildTitle: "Tự biên dịch từ mã nguồn (llk2-imgui & llk2-bui)",
    buildNote: "Để biên dịch <code>llk2-imgui</code> hoặc giao diện Blender <code>llk2-bui</code>, hãy tải nhánh <code>remastered</code> kèm submodule và xem <code>docs/BUILD_FOR_LINUX.md</code> / <code>docs/BUILD_FOR_WINDOWS.md</code>:"
  },
  assets: {
    title: "◎ Chuẩn bị Tài nguyên, OST, SoundFont & Mod ◎",
    introParagraphs: [
      "KAWAI連連看2 — Unofficial Remaster chỉ cung cấp mã nguồn và chương trình viết mới, không phân phối hình ảnh, âm thanh, nhạc MIDI hay OST có bản quyền. Bạn có thể tự trích xuất đủ 21 tệp cần thiết trong vài giây từ bản sao tệp gốc miễn phí sẵn có.",
      "Sau khi trích xuất, bạn có thể nhập thêm nhạc nền OST lossless, thay bộ âm sắc .sf2 SoundFont hoặc tự tạo gói Mod quân bài ngay trong Xưởng Mod tích hợp."
    ],
    shotCaption: "Thẻ Tài nguyên & Mod trên llk2-launcher: kéo thả tệp EXE/ZIP để tự kiểm tra SHA-256 và chỉnh sửa gói Mod trực quan",
    hashBanner: "【 Các tệp thực thi gốc được hỗ trợ & Mã kiểm tra SHA-256 】",
    hashCols: ["Phiên bản gốc", "Tên tệp", "Mã SHA-256 chuẩn"],
    hashRows: [
      {
        ver: "Bản Phồn thể chính thức (v1.02)<br><a href=\"https://web.archive.org/web/20060423174908/http://myweb.hinet.net:80/home4/cps-chen/history/d4s/d4s.htm\" target=\"_blank\" rel=\"noopener\">Lưu trữ CHEN PROGRAM STUDY</a>",
        file: "D4s.exe",
        sha: "72c8a9882badac35faf618e40b751d4c11d1f1cdf935fb94043c41afdba64c7a"
      },
      {
        ver: "Bản Giản thể cộng đồng (v1.00-cn)<br><a href=\"http://www.llk.cn/LLK2/\" target=\"_blank\" rel=\"noopener\">LLK.cn</a>",
        file: "lianliankan2.ExE",
        sha: "d5306b7fdc3125259d49cee9054eaffebf67237f9240da82b244b932af7c919b"
      }
    ],
    extractBanner: "【 Hai cách trích xuất (Python 3 thuần — Không cần Wine) 】",
    extractCols: ["Cách làm", "Hướng dẫn"],
    extractRows: [
      [
        "Cách A<br><strong>Giao diện đồ họa (Khuyên dùng)</strong>",
        "Mở <code>llk2-launcher</code> → chọn thẻ <strong>Tài nguyên &amp; Mod</strong> → kéo thả <code>D4s.exe</code>, <code>lianliankan2.ExE</code> hoặc tệp <code>.zip</code> chứa nó vào cửa sổ → xác nhận dấu xanh SHA-256 hợp lệ → nhấn <strong>Trích xuất vào assets/ mặc định</strong>. Chuyển về thẻ <strong>Chơi</strong> để xem trước màn hình tiêu đề và 42 quân bài 3D!"
      ],
      [
        "Cách B<br><strong>Dòng lệnh (CLI)</strong>",
        "Giải nén ASPack hoàn toàn trên RAM bằng thư viện chuẩn Python 3 (không cần pip):<pre class=\"cps-code-block\"># Trích xuất vào ./assets/ (Chế độ Di động / thư mục hiện tại)\npython3 tools/extract_assets.py D4s.exe -o assets\n\n# Trích xuất thẳng vào thư mục người dùng Linux (hỗ trợ .zip &amp; --ost)\npython3 tools/extract_assets.py D4s.zip -o ~/.local/share/llk2/assets --ost ./OST</pre>"
      ]
    ],
    storageBanner: "【 Thứ tự ưu tiên thư mục dữ liệu & Chế độ Di động 】",
    storageCols: ["Ưu tiên", "Điều kiện", "Thư mục dữ liệu đang dùng"],
    storageRows: [
      ["1", "Tham số dòng lệnh <code>--data-dir &lt;dir&gt;</code>", "Thư mục <code>&lt;dir&gt;</code> chỉ định"],
      ["2", "Biến môi trường <code>LLK2_DATA_DIR</code>", "<code>$LLK2_DATA_DIR</code>"],
      ["3", "<strong>Chế độ Di động</strong>: có tệp <code>portable.txt</code> cạnh tệp chạy / <code>$APPIMAGE</code>, hoặc thư mục ghi được đã có sẵn <code>assets/</code> / <code>config.json</code>", "Ngay trong thư mục chứa tệp chạy (khép kín hoàn toàn)"],
      ["4", "<strong>Thư mục người dùng chuẩn</strong> (mặc định của bản phát hành)", "Linux: <code>~/.local/share/llk2</code><br>Windows: <code>%APPDATA%\\llk2</code>"]
    ],
    extrasBanner: "【 Nâng cấp tùy chọn: OST Lossless, SoundFont, Gói Mod & Ngôn ngữ 】",
    extrasRows: [
      {
        title: "Nhạc nền OST Lossless",
        html: "<div class=\"cps-ost-block\"><p>Ba bản nhạc nền kinh điển tương ứng:</p><ul class=\"cps-list\"><li><strong>101</strong> — Michael P. Sirotkin: <em>Aquarelle</em></li><li><strong>102</strong> — Miyuki Nakajima: <em>Sora to Kimi no Aida ni</em></li><li><strong>103</strong> — Air Supply: <em>Making Love Out Of Nothing At All</em></li></ul><p>Tham khảo <a href=\"https://archive.org/details/0_pVh1BFkfw0AihZxQ7EIPAQ3YYA4X4BIQCLfLD8Q1bf\" target=\"_blank\" rel=\"noopener\">bộ sưu tập OST trên Archive.org</a>.</p><p>Chép tệp <code>101..103.{flac,wav,mp3}</code> của bạn vào <code>assets/ost/</code> (hoặc nhập qua <code>llk2-launcher</code>), sau đó chọn <strong>Nhạc OST Lossless</strong> trong Cài đặt.</p></div>"
      },
      {
        title: "Bộ âm sắc SoundFont (.sf2 / .sf3)",
        html: "Đi kèm sẵn <strong>GeneralUser-GS.sf2</strong> phát qua TinySoundFont cho âm thanh MIDI dày ấm trên mọi hệ điều hành. Bạn có thể chọn tệp <code>.sf2</code> / <code>.sf3</code> tùy ý ngay trong <strong>Cài đặt → Thiết bị phát nhạc</strong>."
      },
      {
        title: "Xưởng Mod (mods/)",
        html: "Mở <code>llk2-launcher</code> → <strong>Tài nguyên &amp; Mod</strong>, nhấn <strong>Tạo gói Mod mới...</strong> để nhân bản bộ gốc sang <code>mods/&lt;tên&gt;/</code>. Khi thay bất kỳ quân bài nào (#0–41), trình tạo ảnh C++/Qt tích hợp sẽ giữ kênh trong suốt PNG (hoặc tự tách nền 4 góc), căn giữa 32×32 và ghi mặt nạ <code>SRCAND</code>/<code>SRCPAINT</code> sắc nét vào <code>Pic_MjData_Picture.bmp</code> 24-bit (<code>360×612</code>, lưới 9×5 ô <code>40×50</code>). Cũng hỗ trợ thay ảnh nền <code>600×450</code>, ảnh tiêu đề <code>500×375</code>, WAV và MIDI."
      },
      {
        title: "Bản dịch tùy chỉnh (locales/)",
        html: "Sao chép <code>locales/en.json</code>, dịch sang ngôn ngữ mới và đặt vào <code>&lt;data_dir&gt;/locales/&lt;lang&gt;.json</code> — ngôn ngữ mới sẽ tự hiện trong menu Ngôn ngữ. Có thể đặt thêm ảnh luật chơi tại <code>assets/locales/&lt;lang&gt;/Form_Explain_Picture.png</code>."
      }
    ]
  },
  history: {
    title: "◎ Lịch sử phiên bản ◎",
    introParagraphs: [
      "Từ tựa game xếp hình Visual Basic 5 kinh điển KAWAI連連看2 do CHEN PROGRAM STUDY viết trên Windows 98 năm 2002, cho đến dự án dịch ngược sạch và tái sinh bằng C++20/SDL đa nền tảng sau hơn hai thập kỷ.",
      "Các cột mốc bên dưới được sắp xếp từ mới nhất đến cũ nhất, ghi lại hành trình trọn vẹn của trò chơi."
    ],
    tableBanner: "【 Dòng thời gian phát triển & Các cột mốc 】",
    cols: ["Phiên bản / Dự án", "Thời gian", "Tóm tắt & Thay đổi"],
    rows: [
      {
        name: "llk2-ur v1.2.1<br>(Remaster)",
        date: "12/2026",
        desc: "Khắc phục 9 mục kiểm tra định kỳ chuẩn v1.02, thêm resampling OST, đổi nóng SoundFont và tăng độ ổn định giao diện Desktop & WebAssembly.",
        bullets: [
          "Chốt thưởng thời gian trước chớp 200 ms sát mốc 600 giây, bỏ qua hủy chọn giữa hiệu ứng chớp, khớp làm tròn ngân hàng VB5 cho thanh giờ và căn giữa động ảnh tiêu đề/màn chơi mod.",
          "Thêm resampling về 44.1 kHz và trộn âm >2 kênh cho nhạc nền OST FLAC/WAV/MP3, sửa cắt sớm mono >2048 khung hình, và đưa cơ chế phát lại trạng thái MIDI khi đổi SoundFont lên bản máy tính.",
          "Kiểm tra biên khung gợi ý ImGui/WASM và xóa gợi ý cũ khi hết nước, xả hàng đợi hộp thoại hết giờ trên llk2-bui / tránh chồng hộp thoại trên llk2-imgui, và tăng độ an toàn đọc bảng điểm + cắt khoảng trắng tên người chơi."
        ]
      },
      {
        name: "llk2-ur v1.2.0<br>(Remastered)",
        date: "11/2026",
        desc: "Tinh chỉnh độ chính xác lối chơi & âm thanh chuẩn v1.02, hỗ trợ nhạc OST WAV lossless và đồng bộ giao diện.",
        bullets: [
          "Bổ sung phát trực tiếp nhạc nền OST .wav qua dr_wav bên cạnh .flac và .mp3.",
          "Giữ chính xác mili-giây đếm giờ khi nhấp ghép bài nhanh và khớp cơ chế ngắt SFX WAV đơn kênh sndPlaySoundA của Win32.",
          "Sửa nhãn màn 7 thành Gom trái/phải ở cả 4 ngôn ngữ, gán phím F2 tạo ván mới trên llk2-qt và để trống dòng điểm cao chưa có kỷ lục giống Form_Table."
        ]
      },
      {
        name: "llk2-ur v1.1.0<br>(Remastered)",
        date: "11/2026",
        desc: "Bản cập nhật lớn bổ sung điều khiển Bàn phím & Tay cầm cho toàn bộ các giao diện.",
        bullets: [
          "Thêm con trỏ tự động bỏ qua ô trống cho phím mũi tên / WASD và tay cầm SDL3/SDL2 (kèm Tab / LB / RB nhảy quân theo thứ tự).",
          "Thêm phản hồi rung tay cầm tùy chỉnh (bật mặc định) và hiển thị tên tay cầm trong Bộ giám sát F12.",
          "Sửa lỗi mất tiêu điểm bàn phím sau khi nhấp chuột trên llk2-bui cùng bài kiểm thử hồi quy.",
          "Phát hành đủ 4 gói 64-bit: Linux (x86_64, aarch64) AppImage & Windows (x64, arm64) ZIP."
        ]
      },
      {
        name: "llk2-ur v1.0.0<br>(Remastered)",
        date: "11/2026",
        desc: "Bản phát hành 64-bit đa nền tảng đầu tiên (C++20 + SDL3/SDL2 + Qt 6).",
        bullets: [
          "Chuẩn 100% cơ chế v1.02: 7 màn cổ điển, 6 kiểu trượt, VB5 Rnd LCG, tia sét 200ms, ghép pixel chuẩn xác và tệp điểm cũ d4s.hst 120 byte.",
          "Ra mắt 3 giao diện (llk2-qt, llk2-imgui, llk2-bui) cùng trình khởi chạy llk2-launcher & Xưởng Mod.",
          "Thêm Chế độ Vô tận, Toàn màn hình không viền, phóng to 1×–3× & Co giãn tự do, 4 ngôn ngữ, Bộ giám sát F12 và 3 bộ phát nhạc."
        ]
      },
      {
        name: "llk2-re (main)<br>Dịch ngược VB5",
        date: "10–11/2026",
        desc: "Dịch ngược sạch và phục dựng toàn bộ mã nguồn của D4s.exe (v1.02) và lianliankan2.ExE (v1.00-cn).",
        bullets: [
          "Viết công cụ giải nén ASPack trên RAM và trích xuất tài nguyên VB5 FRX/PE bằng Python 3 thuần.",
          "Kiểm chứng từng dòng cho tất cả 57 thủ tục gốc trên môi trường Wine VB5."
        ]
      },
      {
        name: "KAWAI連連看2<br>v1.00-cn (Giản thể)",
        date: "2002–2003",
        desc: "Bản tiếng Trung Giản thể quen thuộc (lianliankan2.ExE) do Casm (LLK.cn / LoveSnow.com) thực hiện, rất phổ biến tại Việt Nam và Trung Quốc.",
        bullets: [
          "Giữ trọn đồ họa và âm thanh gốc nhưng vẫn mang lỗi Run-time error 70 khi chuyển nhạc MIDI trên Windows NT/2000/XP (đã sửa triệt để ở bản làm lại)."
        ]
      },
      {
        name: "KAWAI連連看2<br>Bản gốc V1.00–V1.02",
        date: "02–08/2002",
        desc: "Bản gốc kinh điển của CHEN PROGRAM STUDY (D4s.exe) với bàn chơi 16×9 và 7 màn trọng lực liên tiếp.",
        bullets: [
          "V1.01 (01/08/2002): Sửa lỗi nhạc nền trên Windows NT/2000 và lỗi lệch vị trí chuột.",
          "V1.02 (09/08/2002): Sửa lỗi tràn mảng khi bấm vào mép dưới/phải bàn cờ (mốc đối chiếu chính của bản làm lại)."
        ]
      }
    ]
  },
  faq: {
    tocTitle: "Câu hỏi thường gặp",
    tocIntro: "Giải đáp các thắc mắc phổ biến về tải xuống, trích xuất tài nguyên, điều khiển và lưu trữ dữ liệu (nhấn để nhảy tới câu trả lời):",
    cols: ["Câu hỏi", "Giải đáp"],
    items: [
      {
        id: "Q011",
        q: "Có dự định port các phiên bản sau này như 2003, 2004 hay 2005 không?",
        aHtml: "Không — hiện không có kế hoạch port các phiên bản sau này vì hai lý do chính:<ul class=\"cps-list\"><li><strong>Ít gắn bó hơn:</strong> Mình hầu như không chơi hay tiếp xúc nhiều với các bản 2003, 2004, 2005 so với <strong>KAWAI連連看2</strong>.</li><li><strong>Chữ được vẽ cứng vào hình ảnh tài nguyên:</strong> Tất cả các bản mới hơn đó đều nhúng trực tiếp chữ giao diện vào bên trong tệp ảnh. Nếu muốn Việt hóa hay làm mod thì buộc phải chỉnh sửa trực tiếp hình ảnh hoặc vẽ lớp phủ đè lên trên — theo quan điểm của mình thì cả hai cách đều không ổn.</li></ul>"
      },
      {
        id: "Q010",
        q: "Tại sao gói tải xuống không kèm sẵn hình ảnh, âm thanh và nhạc MIDI gốc?",
        aHtml: "Hình ảnh Pokémon, hình nền và các bản nhạc MIDI gốc vẫn thuộc bản quyền của bên thứ ba và tác giả gốc. Để dự án mã nguồn mở (<code>CC0-1.0</code>) tuân thủ pháp lý sạch sẽ, chúng tôi chỉ phân phối mã tự viết. Bạn chỉ cần chuẩn bị tệp miễn phí gốc <code>D4s.exe (v1.02)</code> hoặc <code>lianliankan2.ExE (v1.00-cn)</code> và kéo thả vào <code>llk2-launcher</code> → <strong>Tài nguyên &amp; Mod</strong> để trích xuất tại máy trong vài giây (xem <a href=\"#assets\">Tài nguyên</a>)."
      },
      {
        id: "Q009",
        q: "Windows SmartScreen báo \"Windows protected your PC\" — tệp có an toàn không?",
        aHtml: "Hoàn toàn an toàn. Do đây là dự án mã nguồn mở miễn phí không mua chứng chỉ ký số thương mại, các tệp dựng mới trên Windows thường gặp SmartScreen. Mọi gói chính thức đều do GitHub Actions dựng công khai từ mã nguồn kèm <code>SHA256SUMS.txt</code> để kiểm chứng. Lần đầu mở hãy chọn <strong>More info → Run anyway</strong>."
      },
      {
        id: "Q008",
        q: "Tại sao Chế độ Cổ điển không có nút \"Tạm dừng\" (Pause)?",
        aHtml: "Chúng tôi giữ nguyên triết lý thiết kế của tác giả gốc! Trên trang CHEN PROGRAM STUDY xưa, mục <strong>FAQ Q008</strong> từng giải thích:<br><em>\"Vì mỗi màn chơi chỉ tốn ít thời gian, giữa các màn đã có lúc nghỉ ngơi và việc không có nút tạm dừng giúp giữ công bằng cho bảng điểm. Trò chơi giải trí chủ yếu để thư giãn lúc rảnh; khi có việc quan trọng cần làm, hãy ưu tiên việc chính trước — kỷ lục mới lúc nào cũng có thể lập lại!\"</em><br><br>Nếu bạn muốn chơi thư thả và rời máy bất cứ lúc nào, bản làm lại đã thêm <strong>Trò chơi → Chế độ Vô tận</strong> với tùy chọn <strong>Không giới hạn thời gian</strong> (không ghi đè bảng điểm cổ điển)!"
      },
      {
        id: "Q007",
        q: "Làm sao chơi bằng Bàn phím hoặc Tay cầm (Xbox / DualSense / Switch Pro)?",
        aHtml: "Hỗ trợ sẵn từ bản <strong>v1.1.0</strong>! Chỉ cần nhấn <strong>Phím mũi tên / WASD</strong> hoặc kết nối bất kỳ tay cầm tương thích SDL nào (tự nhận ngay cả khi đang chơi). Con trỏ xanh/trắng tự động nhảy qua các ô trống; nhấn <strong>Enter / Space</strong> (<code>A</code> / × / <code>RT</code>) để chọn/ghép, <strong>Backspace / Esc</strong> (<code>B</code> / ○ / <code>LT</code>) để hủy, <strong>Tab</strong> (<code>LB</code> / <code>RB</code>) để nhảy quân. Rung tay cầm bật mặc định (tắt/bật ở <strong>Cài đặt → Rung tay cầm</strong>), nhấn <code>F12</code> để xem tên tay cầm đang kết nối."
      },
      {
        id: "Q006",
        q: "Tài nguyên, cài đặt và điểm cao lưu ở đâu? Bật Chế độ Di động thế nào?",
        aHtml: "Gói chính thức lưu gọn trong một thư mục người dùng duy nhất:<ul class=\"cps-list\"><li><strong>Linux</strong>: <code>~/.local/share/llk2</code> (hoặc <code>$XDG_DATA_HOME/llk2</code>)</li><li><strong>Windows</strong>: <code>%APPDATA%\\llk2</code> (không còn ghi vào <code>C:\\Windows\\</code>!)</li></ul>Muốn chạy di động hoàn toàn trên USB, chỉ cần tạo một tệp rỗng tên là <strong><code>portable.txt</code></strong> nằm ngay cạnh tệp <code>.AppImage</code> hoặc <code>llk2-launcher.exe</code>."
      },
      {
        id: "Q005",
        q: "Có thể nhập tệp điểm cao d4s.hst cũ từ máy Windows 1999 sang không?",
        aHtml: "Được hoàn toàn! Dù bản làm lại mặc định lưu điểm bằng <code>scores.json</code> (UTF-8 hỗ trợ tên tiếng Việt đầy đủ dấu), trình khởi chạy <code>llk2-launcher</code> → thẻ <strong>Điểm cao</strong> vẫn tích hợp sẵn Nhập/Xuất chuẩn 120 byte của <code>d4s.hst</code>."
      },
      {
        id: "Q004",
        q: "Tại sao có tới 3 giao diện (llk2-qt, llk2-imgui, llk2-bui) nhưng gói chính thức chỉ có llk2-qt?",
        aHtml: "Có hai lý do: thứ nhất, giúp người chơi phổ thông chỉ cần tải một gói gọn gàng với giao diện đầy đủ nhất (<code>llk2-qt</code> + <code>llk2-launcher</code>); thứ hai, <code>llk2-bui</code> dùng thư viện BUI theo giấy phép <strong>GPL-3.0-or-later</strong>, nên tách khỏi gói chính thức giúp bản phát hành hoàn toàn tự do không vướng điều khoản GPL. Người dùng nâng cao vẫn có thể tự biên dịch <code>llk2-imgui</code> hoặc <code>llk2-bui</code> từ mã nguồn."
      },
      {
        id: "Q003",
        q: "Bản gốc hay bị mất tiếng hoặc văng lỗi MIDI trên Windows mới — bản làm lại xử lý ra sao?",
        aHtml: "Bản làm lại tích hợp sẵn bộ tổng hợp <strong>TinySoundFont</strong> cùng bộ tiếng <strong>GeneralUser-GS.sf2</strong>, phát nhạc MIDI ổn định đồng nhất trên Linux và Windows mà không lệ thuộc trình điều khiển MCI cũ (chấm dứt lỗi Error 70 trên <code>v1.00-cn</code>). Bạn còn có thể đổi sang <code>.sf2</code> tùy chọn, MIDI hệ thống, hoặc nhạc OST lossless FLAC/WAV/MP3 và bật/tắt riêng từng bài 101–103."
      },
      {
        id: "Q002",
        q: "Khi cập nhật lên phiên bản mới có bị mất tài nguyên, mod hay bảng điểm không?",
        aHtml: "Không! Chế độ lưu trữ thư mục người dùng tách biệt hoàn toàn dữ liệu cá nhân khỏi tệp chương trình, nên bạn chỉ việc thay tệp AppImage hoặc giải nén bản ZIP mới đè lên. Nếu dùng Chế độ Di động, chỉ cần giữ lại các mục <code>assets/</code>, <code>mods/</code>, <code>config.json</code> và <code>scores.json</code> cũ."
      },
      {
        id: "Q001",
        q: "Làm thế nào để báo lỗi, góp ý độ chuẩn xác hoặc đóng góp bản dịch mới?",
        aHtml: "Rất hoan nghênh! Tệp ngôn ngữ chỉ là JSON thuần — sao chép <code>locales/en.json</code>, dịch và thả vào <code>&lt;data_dir&gt;/locales/</code> để thử ngay. Hãy gửi Issue hoặc Pull Request trên <a href=\"https://github.com/hmtheboy154/llk2-re\" target=\"_blank\" rel=\"noopener\">kho mã nguồn GitHub</a>."
      }
    ]
  },
  links: {
    introRed: "Các kho mã nguồn chính thức, bản lưu trữ trang CHEN PROGRAM STUDY xưa, phiên bản cộng đồng và thư viện nguồn mở nền tảng.",
    introBlue: "(Nhấn tên bên trái để mở liên kết trong thẻ mới)",
    cols: ["Trang web / Dự án", "Giới thiệu"],
    items: [
      {
        name: "llk2-re (GitHub)",
        url: "https://github.com/hmtheboy154/llk2-re",
        desc: "Kho mã nguồn chính chứa cả nhánh <code>remastered</code> (bản làm lại C++20/SDL/Qt6) và <code>main</code> (dịch ngược VB5 1999), giấy phép CC0-1.0."
      },
      {
        name: "llk2-ur-releases",
        url: "https://github.com/hmtheboy154/llk2-ur-releases",
        desc: "Kho phát hành CI tự động cung cấp AppImage cho Linux (x86_64/aarch64), tệp ZIP cho Windows (x64/arm64) và SHA256SUMS.txt."
      },
      {
        name: "CHEN PROGRAM STUDY<br>(Lưu trữ Wayback)",
        url: "https://web.archive.org/web/20070615052321/http://myweb.hinet.net/home4/cps-chen/main.htm",
        desc: "Bản lưu trữ cổng thông tin HiNet cổ điển của tác giả Trần Nhất Tiến (CPS) — nguyên mẫu thẩm mỹ mà trang web này tái hiện."
      },
      {
        name: "Trang gốc d4s.htm<br>(Lưu trữ Wayback)",
        url: "https://web.archive.org/web/20060423174908/http://myweb.hinet.net:80/home4/cps-chen/history/d4s/d4s.htm",
        desc: "Trang giới thiệu và tải xuống lịch sử của KAWAI連連看2 V1.02 trên trang CHEN PROGRAM STUDY."
      },
      {
        name: "LLK.cn",
        url: "http://www.llk.cn/LLK2/",
        desc: "Trang chủ phiên bản tiếng Trung Giản thể quen thuộc <code>lianliankan2.ExE (v1.00-cn)</code> của Casm (trước đây là LoveSnow.com)."
      },
      {
        name: "KAWAI連連看 OST<br>(Archive.org)",
        url: "https://archive.org/details/0_pVh1BFkfw0AihZxQ7EIPAQ3YYA4X4BIQCLfLD8Q1bf",
        desc: "Bộ sưu tập nhạc nền lưu trữ trên Internet Archive cho 3 bản nhạc kinh điển, dùng kèm bộ phát OST lossless."
      },
      {
        name: "TinySoundFont",
        url: "https://github.com/schellingb/TinySoundFont",
        desc: "Thư viện tổng hợp MIDI SoundFont2 gọn nhẹ (MIT) giúp phát General MIDI đa nền tảng không cần cấu hình."
      },
      {
        name: "GeneralUser GS",
        url: "https://github.com/mrbumpy409/GeneralUser-GS",
        desc: "Bộ âm sắc General MIDI chất lượng cao tích hợp sẵn thành tệp <code>soundfont.sf2</code>."
      },
      {
        name: "SDL",
        url: "https://github.com/libsdl-org/SDL",
        desc: "Simple DirectMedia Layer (zlib) vận hành đồ họa, âm thanh và tay cầm chơi game đa nền tảng."
      },
      {
        name: "Qt 6",
        url: "https://www.qt.io/",
        desc: "Khung giao diện desktop gốc đa nền tảng (LGPL-3.0) chạy <code>llk2-qt</code> và <code>llk2-launcher</code>."
      },
      {
        name: "Dear ImGui",
        url: "https://github.com/ocornut/imgui",
        desc: "Thư viện giao diện chế độ tức thì siêu nhẹ (MIT) chạy giao diện một cửa sổ <code>llk2-imgui</code>."
      },
      {
        name: "BUI",
        url: "https://github.com/ppmpreetham/BUI",
        desc: "Thư viện giao diện độc lập phong cách Blender (GPL-3.0-or-later) chạy giao diện tùy chọn <code>llk2-bui</code>."
      }
    ]
  }
};
