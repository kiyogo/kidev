export interface LabTrack {
  id: string;
  domain: string;
  title: string;
  status: string;
  summary: string;
  highlights: string[];
  artifacts: { label: string; value: string }[];
  relatedProductSlug?: string;
}

export const LAB_TRACKS: LabTrack[] = [
  {
    id: "amdrive-compiler",
    domain: "Hệ thống GPU & Trình biên dịch",
    title: "amdrive: Driver GPU viết bằng Rust và trình biên dịch PTX sang AMDGCN",
    status: "Đang kiểm chứng trên phần cứng thật",
    summary:
      "Nghiên cứu khả năng chạy khối lượng tính toán tương thích CUDA trực tiếp trên phần cứng AMD Polaris (RX 590, gfx803) thông qua đường ống PTX sang LLVM IR rồi xuất mã máy AMDGCN và lõi driver viết bằng #![no_std] Rust.",
    highlights: [
      "Phân tách cứng các kiểu địa chỉ bộ nhớ (HostAddr, GpuVa, PhysAddr) bằng hệ thống kiểu Rust để chặn lỗi nhầm con trỏ ngay khi biên dịch.",
      "Đường ống dịch trực tiếp PTX sang mã máy GCN 4.0 không phụ thuộc runtime độc quyền.",
      "Hạ tầng bắt giữ mẫu tham chiếu chuẩn vàng trên GPU vật lý thực và đối chiếu sai lệch SHA-256 kèm sai số ULP.",
    ],
    artifacts: [
      { label: "Phần cứng đích", value: "AMD RX 590 (1002:6fdf, 36 CUs)" },
      { label: "Đường ống ISA", value: "PTX -> LLVM IR -> amdgcn-amd-amdhsa" },
      { label: "Bề mặt ABI", value: "libcuda.so.1 / libcudart.so" },
    ],
    relatedProductSlug: "amdrive",
  },
  {
    id: "edgecloud-pow",
    domain: "Bảo mật biên & Mạng",
    title: "EdgeCloud: WAF viết bằng Rust độ trễ dưới 1ms và thử thách ALTCHA PoW",
    status: "Đang vận hành trên production",
    summary:
      "Thiết kế tuyến phòng vệ tầng biên kết hợp bộ lọc gói HTTP tốc độ cao bằng Rust với thử thách mật mã ALTCHA PoW nhằm triệt tiêu tấn công L7 flood mà không gây phiền toái bằng CAPTCHA chọn hình.",
    highlights: [
      "Chi phí xác minh ở máy chủ rất thấp trong khi buộc botnet phải trả chi phí tính toán tuyến tính theo lượng request.",
      "Đồng bộ tín hiệu bất thường theo thời gian thực giữa KiyoShield Nginx Watcher và tiến trình bảo vệ.",
      "Kiến trúc không trạng thái giúp mở rộng ổn định mà không tạo điểm nghẽn cơ sở dữ liệu.",
    ],
    artifacts: [
      { label: "Tiến trình biên", value: "Rust Binary (127.0.0.1:8085)" },
      { label: "Cơ chế xác thực", value: "SHA-256 ALTCHA Proof-of-Work" },
      { label: "Triển khai", value: "Systemd & Nginx Reverse Proxy" },
    ],
    relatedProductSlug: "edgecloud",
  },
  {
    id: "webcrypto-e2ee",
    domain: "Mật mã học ứng dụng & Định danh",
    title: "Mã hóa đầu cuối không plaintext và cơ chế Dual-Layer SSO đa cổng",
    status: "Đang vận hành trên production",
    summary:
      "Bảo vệ dữ liệu trao đổi nhạy cảm bằng WebCrypto API bản địa của trình duyệt (ECDH P-256, HKDF và AES-256-GCM) đi cùng cơ chế đồng bộ phiên đăng nhập trên nhiều phân hệ độc lập.",
    highlights: [
      "Khóa phiên được dẫn xuất hoàn toàn ở thiết bị người dùng; máy chủ chỉ chuyển tiếp và lưu bản mã đã có thẻ xác thực GCM.",
      "Dual-Layer SSO duy trì tính nhất quán phiên đăng nhập xuyên suốt Storefront, Seller, Admin và Support.",
      "Kết hợp Risk Engine đánh giá tín hiệu bất thường trước mọi thao tác tài chính và tài khoản.",
    ],
    artifacts: [
      { label: "Bộ thuật toán", value: "ECDH P-256, HKDF-SHA256, AES-256-GCM" },
      { label: "Kiến thức máy chủ", value: "Không lưu văn bản gốc (Zero Plaintext)" },
      { label: "Mô hình định danh", value: "Multi-Portal RBAC & SSO" },
    ],
    relatedProductSlug: "kishop",
  },
  {
    id: "wake-orchestrator",
    domain: "Hạ tầng đám mây",
    title: "Rust Void Lobby và điều phối đánh thức máy chủ theo nhu cầu",
    status: "Đang vận hành trên production",
    summary:
      "Giải bài toán tối ưu mật độ tài nguyên vật lý bằng kiến trúc đánh thức theo tải thực: giữ kết nối mạng TCP/UDP sống qua proxy siêu nhẹ viết bằng Rust và chỉ khởi chạy đầy đủ tài nguyên compute khi có người dùng kết nối.",
    highlights: [
      "Hợp nhất kết nối PC TCP và PE UDP về một tầng điều phối duy nhất.",
      "Cắt giảm đáng kể tài nguyên nhàn rỗi trên cụm máy chủ NVMe Gen4 mà vẫn giữ kết nối liền mạch.",
      "Phân tuyến đa khách hàng trên cổng biên chuẩn qua bộ định tuyến hostname độc lập.",
    ],
    artifacts: [
      { label: "Tầng tiếp nhận", value: "Standalone Edge Hostname Router" },
      { label: "Lõi hàng chờ", value: "Rust Neth Void Backend" },
      { label: "Lưu trữ vật lý", value: "NVMe Gen4 Bare-Metal" },
    ],
    relatedProductSlug: "kiyomc",
  },
];
