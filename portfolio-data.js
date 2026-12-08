// ============================================================================
// DỮ LIỆU HỒ SƠ & DỰ ÁN — KHANG TIÊN PHONG
// Hướng dẫn cập nhật dài hạn: Chỉ cần sửa nội dung trong các khối bên dưới,
// không cần chạm vào file HTML hay CSS.
// ============================================================================

const PROFILE_CONFIG = {
  avatarSrc: "assets/avatar.webp", // Đặt ảnh chân dung tỉ lệ 3:4 vào thư mục assets/
  monogram: "K",
  statusBadge: "TP. HCM • Sẵn sàng hợp tác",
  contacts: {
    zaloDisplay: "0933 864 533",
    zaloHref: "https://zalo.me/0933864533",
    email: "Tranhoangkhang1108@gmail.com",
    facebookName: "Khang Tiên Phong",
    facebookHref: "", // Dán link Facebook cá nhân vào đây khi sẵn sàng
    youtubeLabel: "Sắp cập nhật",
    youtubeHref: ""   // Dán link kênh YouTube Khang Tiên Phong vào đây khi ra mắt
  }
};

const CHAM_CREW_DATA = {
  eyebrow: "FEATURED CASE-STUDY • CHẠM CREW EXPERIENCE",
  title: "Chạm Crew Drive & Event Ops",
  rolePeriod: "01/2026 – Hiện tại • Project Lead & Điều phối Hậu cần",
  resultMetric:
    "Giảm ~70% thời gian tìm tài liệu & chuẩn hóa điều phối 4 ban chuyên trách cho quy mô 290+ nhân sự/học sinh",
  sopSummary:
    "1. Khảo sát dữ liệu vận hành → 2. Chuẩn hóa cấu trúc Runsheet / Cue List & Master Google Drive → 3. Đóng gói & Bàn giao thực chiến",
executedEvents: [
    "Prudential Cultural Day (11/2026)",
    "Vietravel Thưởng Nguyệt Á Đông (09/2026)",
    "B52Hub Esports Offline (07–11/2026)",
    "Beevent (08/2026)",
    "Ngày hội Năm Châu - 290+ học sinh (05/2026)",
    "Sport Day 2026 (04/2026)",
    "Sự kiện Chạm Crew (30/01/2026)"
  ],
  actions: [
    {
      label: "Web Portfolio Chạm Crew ↗",
      href: "https://pioneerkhang.github.io/Chamcrew/",
      variant: "primary"
    },
    {
      label: "Fanpage Chạm Crew ↗",
      href: "", // Dán link Fanpage Chạm Crew vào đây
      variant: "secondary"
    }
  ]
};

const EXTERNAL_EVENTS_DATA = [
  {
    id: "cham-crew-300126",
    title: "Sự kiện Chạm Crew (30/01/2026)",
    role: "Tổ chức sự kiện",
    isChamCrew: true,
    impact:
      "Trực tiếp lập kế hoạch vận hành, phân công nhân sự và điều phối tổng thể chương trình cùng team Chạm Crew.",
    imageSrc: "assets/event-chamcrew-300126.webp",
    mediaLabel: "16:9 • Ảnh sự kiện Chạm Crew (.webp)"
  },
  {
    id: "pinkrun-2025",
    title: "PinkRun (2025)",
    role: "Hậu cần & Check-in",
    impact:
      "Hỗ trợ công tác hậu cần hiện trường, kiểm soát khu vực Check-in và điều phối luồng người tham gia.",
    imageSrc: "assets/event-pinkrun-2025.webp",
    mediaLabel: "16:9 • Ảnh / Chứng nhận (.webp)"
  },
  {
    id: "tu-sac-122024",
    title: "Tự Sắc (12/2024)",
    role: "Hậu cần & Check-in",
    impact:
      "Phụ trách chuẩn bị hậu cần khu vực, đón tiếp và kiểm soát check-in đảm bảo tiến độ chương trình.",
    imageSrc: "assets/event-tusac-2024.webp",
    mediaLabel: "16:9 • Ảnh / Chứng nhận (.webp)"
  },
  {
    id: "marathon-2024",
    title: "Techcombank Marathon (2024)",
    role: "Hậu cần & Check-in",
    impact:
      "Điều phối khu vực Check-in, hỗ trợ hậu cần điểm tiếp sức và duy trì luồng vận động viên an toàn.",
    imageSrc: "assets/event-marathon-2024.webp",
    mediaLabel: "16:9 • Ảnh / Chứng nhận (.webp)"
  },
  {
    id: "pinkrun-2024",
    title: "PinkRun (2024)",
    role: "Hậu cần & Check-in",
    impact:
      "Tham gia hỗ trợ hậu cần, tiếp nhận Check-in và giữ trật tự khu vực tập kết vận động viên.",
    imageSrc: "assets/event-pinkrun-2024.webp",
    mediaLabel: "16:9 • Ảnh / Chứng nhận (.webp)"
  }
];

const PERSONAL_ROADMAP_DATA = [
  {
    id: "youtube-khang-tien-phong",
    title: "Kênh YouTube Khang Tiên Phong",
    status: "Đang triển khai",
    isActive: true,
    targetOutcome:
      "Video essay 10–15 phút phân tích kinh tế học, kỷ luật hệ thống và nhật ký kỹ thuật dưới góc nhìn thực chiến.",
    stageNote: "Giai đoạn: Biên tập kịch bản & hệ thống slide/biểu đồ số đầu tiên",
    url: ""
  },
  {
    id: "event-pocket-guide",
    title: "Event Pocket Guide",
    status: "Đang triển khai",
    isActive: true,
    targetOutcome:
      "Sổ tay bỏ túi dạng web siêu nhẹ tra cứu timeline & sơ đồ lưới FOH/BOH trong < 2 giây trên di động.",
    stageNote: "Giai đoạn: Đóng gói giao diện 60fps & dữ liệu mẫu hiện trường",
    url: ""
  },
  {
    id: "bach-khoa-dong-y",
    title: "Bách Khoa Đông Y",
    status: "Đang lên ý tưởng",
    isActive: false,
    targetOutcome:
      "Thư viện số phân loại thảo mộc, công thức trà dưỡng sinh và huyệt đạo cơ bản dễ tra cứu theo nhu cầu.",
    stageNote: "Giai đoạn: Chuẩn hóa cấu trúc dữ liệu thảo mộc & bộ lọc",
    url: ""
  },
  {
    id: "tra-cuu-ky-thuat-oto",
    title: "Tra Cứu Kỹ Thuật Ô Tô",
    status: "Đang lên ý tưởng",
    isActive: false,
    targetOutcome:
      "Chuẩn hóa thông số hệ thống treo (MacPherson), lực siết và mã phụ tùng nhanh gọn cho sinh viên kỹ thuật.",
    stageNote: "Giai đoạn: Tổng hợp thông số kỹ thuật & cấu trúc bảng tra",
    url: ""
  }
];
