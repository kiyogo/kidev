export interface EngineeringPrinciple {
  number: string;
  title: string;
  english: string;
  description: string;
}

export const ENGINEERING_PRINCIPLES: EngineeringPrinciple[] = [
  {
    number: "01",
    title: "Không gia công rập khuôn",
    english: "Sovereign Engineering, Not Disposable Outsourcing",
    description:
      "KIYODEV không bán website mẫu đại trà hay cắt ghép giao diện ăn xổi. Chúng tôi kiến tạo những hệ thống có chủ quyền kỹ thuật, phục vụ bài toán thực tế và tự vận hành lâu dài.",
  },
  {
    number: "02",
    title: "Bằng chứng đi trước tuyên bố",
    english: "Evidence-First Verification",
    description:
      "Mọi kiến trúc và tối ưu đều phải được kiểm chứng bằng dữ liệu thật — từ kiểm thử vi sai SHA-256 ở tầng driver GPU đến đo đạc độ trễ thực tế dưới tải trên production.",
  },
  {
    number: "03",
    title: "Làm chủ trọn vẹn mọi tầng",
    english: "Full-Stack Ownership From Silicon To Pixel",
    description:
      "Khi nắm chắc từ Linux kernel, Rust edge proxy, cơ sở dữ liệu phân tán đến Next.js và Android native, chúng tôi không bị chặn bởi hộp đen của bên thứ ba.",
  },
  {
    number: "04",
    title: "Bảo mật là kiến trúc mặc định",
    english: "Security By Design, Never An Afterthought",
    description:
      "Từ mã hóa đầu cuối WebCrypto E2EE, phòng thủ L7 bằng Rust WAF + ALTCHA PoW đến RBAC chặt chẽ — an toàn hệ thống luôn nằm ở tầng móng chứ không phải lớp sơn phủ.",
  },
  {
    number: "05",
    title: "Học hỏi tinh hoa mã nguồn mở",
    english: "Stand On Giants, Engineer Better",
    description:
      "Trước mọi bài toán khó, chúng tôi luôn đối chiếu các dự án mã nguồn mở đầu ngành để hiểu sâu trade-off kiến trúc rồi đúc kết giải pháp sắc gọn, bền bỉ nhất.",
  },
  {
    number: "06",
    title: "Tận tâm trong từng dòng code",
    english: "Craft In Every Line, Every Millisecond",
    description:
      "Đẳng cấp không nằm ở lời quảng cáo phô trương mà hiện diện trong từng chi tiết nhỏ: một kiểu dữ liệu chặt chẽ, một phản hồi dưới 50ms, một giao diện không thừa một pixel.",
  },
];

export const CONTRAST_MATRIX = [
  {
    dimension: "Mục tiêu tồn tại",
    outsourcing: "Bàn giao nhanh theo gói giá rẻ, xong dự án là kết thúc trách nhiệm.",
    kiyodev: "Xây dựng, sở hữu và vận hành hệ sinh thái sản phẩm công nghệ dài hạn.",
  },
  {
    dimension: "Độ sâu kỹ thuật",
    outsourcing: "Chủ yếu cài đặt CMS/template sẵn, phụ thuộc hoàn toàn vào plugin bên ngoài.",
    kiyodev: "Làm chủ toàn tầng: Rust/LLVM, WAF tầng biên, phân tán dữ liệu, Next.js 16 & Native Mobile.",
  },
  {
    dimension: "Tiêu chuẩn bảo mật",
    outsourcing: "Chỉ dừng ở SSL cơ bản và form đăng nhập mặc định.",
    kiyodev: "WebCrypto E2EE không plaintext, Rust WAF + ALTCHA PoW, Dual-Layer SSO & Risk Engine.",
  },
  {
    dimension: "Tư duy kiểm chứng",
    outsourcing: "Chạy được trên màn hình demo là coi như hoàn thành.",
    kiyodev: "Type-safety nghiêm ngặt, kiểm thử vi sai bằng chứng thực tế và giám sát production 24/7.",
  },
];
