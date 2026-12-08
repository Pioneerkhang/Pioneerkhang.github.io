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
    "Sport Day 2026 (04/2026)"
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
    id: "techcombank-marathon",
    title: "Techcombank Marathon",
    role: "Điều phối Luồng VĐV & Hậu cần BOH",
    impact:
      "Kiểm soát khu vực Check-in, điểm hỗ trợ kỹ thuật BOH và duy trì luồng vận hành an toàn dưới áp lực thời gian thực.",
    imageSrc: "assets/event-techcombank.webp",
    mediaLabel: "16:9 • Ảnh / Chứng nhận (.webp)"
  },
  {
    id: "pinkrun",
    title: "PinkRun",
    role: "Hậu cần Kỹ thuật & Check-in",
    impact:
      "Tối ưu tốc độ tiếp nhận người tham gia, giữ trật tự khu vực và phối hợp điều phối điểm tập kết.",
    imageSrc: "assets/event-pinkrun.webp",
    mediaLabel: "16:9 • Ảnh / Chứng nhận (.webp)"
  },
  {
    id: "earth-day-hcmc",
    title: "Earth Day HCMC",
    role: "Điều phối Vận hành Cộng đồng",
    impact:
      "Chuẩn bị vật tư hiện trường từ sáng sớm, quản lý khu vực trải nghiệm và điều phối đúng tiến độ chương trình.",
    imageSrc: "assets/event-earthday.webp",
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
