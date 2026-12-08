// ============================================================================
// KHO DỮ LIỆU CẨM NANG & BLOG — KHANG TIÊN PHONG
// Cách thêm bài mới: Copy khối mẫu bên trong /* ... */ và dán vào HANDBOOK_POSTS
// ============================================================================

const HANDBOOK_CATEGORIES = [
  "Tất cả",
  "SOP & Vận hành",
  "Kỹ thuật Ô tô",
  "Hệ thống & Web"
];

/* MẪU BÀI VIẾT CHUẨN (Copy khối dưới đây khi đăng bài đầu tiên):
  {
    id: "sop-master-drive-cham-crew",
    title: "Cách cấu trúc cây thư mục Master Google Drive giảm 70% thời gian tìm file",
    category: "SOP & Vận hành",
    date: "12/2026",
    readTime: "5 phút đọc",
    tags: ["Google Drive", "SOP", "Vận hành"],
    summary: "Quy tắc đặt tên file gắn thẻ phân loại và phân tầng thư mục nông giúp team sự kiện truy xuất tài liệu trong vài giây.",
    content: [
      "1. Vấn đề thực tế: Khi chạy nhiều sự kiện nối tiếp, file báo giá, runsheet và ảnh hiện trường rất dễ bị trùng phiên bản.",
      "2. Nguyên tắc 3 tầng thư mục: Không tạo quá 3 lớp thư mục con; dùng tiền tố số thứ tự [00_ADMIN], [01_OPS], [02_MEDIA] để cố định vị trí.",
      "3. Quy chuẩn đặt tên file: [Mã_Dự_Án]_[Hạng_Mục]_[Ngày_Tháng]_[Version] giúp thanh tìm kiếm của Drive trả về đúng bản cuối cùng."
    ]
  }
*/

const HANDBOOK_POSTS = [];
