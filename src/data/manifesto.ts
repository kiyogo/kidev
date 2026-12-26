export interface EngineeringPrinciple {
  title: string;
  description: string;
}

export const ENGINEERING_PRINCIPLES: EngineeringPrinciple[] = [
  {
    title: "Không gia công rập khuôn",
    description:
      "KIYODEV không bán website mẫu đại trà hay cắt ghép giao diện theo gói giá rẻ. Chúng tôi kiến tạo những hệ thống có chủ quyền kỹ thuật, giải quyết bài toán thật và vận hành dài hạn.",
  },
  {
    title: "Bằng chứng đi trước tuyên bố",
    description:
      "Mọi kiến trúc và tối ưu đều phải được kiểm chứng bằng dữ liệu thật: từ đối chiếu từng byte SHA-256 ở tầng driver GPU đến đo đạc ổn định trực tiếp trên môi trường production.",
  },
  {
    title: "Làm chủ trọn vẹn mọi tầng",
    description:
      "Khi nắm chắc từ Linux kernel, proxy biên viết bằng Rust, cơ sở dữ liệu phân tán đến Next.js và Android native, đội ngũ không bị kẹt bởi những hộp đen của bên thứ ba.",
  },
  {
    title: "Bảo mật là nền móng mặc định",
    description:
      "Từ mã hóa đầu cuối WebCrypto E2EE, phòng thủ L7 bằng Rust WAF và ALTCHA PoW đến phân quyền RBAC chặt chẽ, an toàn hệ thống luôn nằm trong bản vẽ kiến trúc từ ngày đầu.",
  },
  {
    title: "Học hỏi tinh hoa mã nguồn mở",
    description:
      "Trước mọi bài toán phức tạp, chúng tôi luôn khảo sát và đối chiếu các dự án mã nguồn mở đầu ngành để hiểu rõ đánh đổi kỹ thuật rồi đúc kết phương án gọn sạch, bền bỉ nhất.",
  },
  {
    title: "Tận tâm trong từng dòng code",
    description:
      "Đẳng cấp không nằm ở lời quảng cáo phô trương mà hiện diện trong từng chi tiết nhỏ: một cấu trúc kiểu chặt chẽ, một phản hồi tức thì và một bề mặt giao diện không thừa chi tiết.",
  },
];

export const CONTRAST_MATRIX = [
  {
    dimension: "Mục tiêu tồn tại",
    outsourcing: "Bàn giao nhanh theo gói giá rẻ, xong dự án là kết thúc trách nhiệm.",
    kiyodev: "Xây dựng, làm chủ và trực tiếp vận hành hệ sinh thái sản phẩm dài hạn.",
  },
  {
    dimension: "Độ sâu kỹ thuật",
    outsourcing: "Lắp ghép mẫu giao diện và plugin có sẵn, ít kiểm soát tầng bên dưới.",
    kiyodev: "Làm chủ toàn tầng: Rust/LLVM, WAF tầng biên, dữ liệu phân tán, Next.js 16 và Android native.",
  },
  {
    dimension: "Chuẩn mực bảo mật",
    outsourcing: "Dừng ở SSL cơ bản và xác thực mặc định của nền tảng đóng gói.",
    kiyodev: "WebCrypto E2EE không lưu plaintext, Rust WAF, ALTCHA PoW, Dual-Layer SSO và Risk Engine.",
  },
  {
    dimension: "Kỷ luật kiểm chứng",
    outsourcing: "Hiển thị ổn trên màn hình mẫu là coi như hoàn tất.",
    kiyodev: "Kiểm tra kiểu nghiêm ngặt, đối chiếu vi sai bằng chứng thực tế và giám sát production liên tục.",
  },
];
