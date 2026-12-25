export interface LabTrack {
  id: string;
  code: string;
  title: string;
  domain: string;
  status: string;
  summary: string;
  highlights: string[];
  artifacts: { label: string; value: string }[];
  relatedProductSlug?: string;
}

export const LAB_TRACKS: LabTrack[] = [
  {
    id: "amdrive-compiler",
    code: "R&D // 01",
    title: "amdrive: Native Rust GPU Driver & PTX → AMDGCN Compiler",
    domain: "GPU Systems & Compilers",
    status: "Active Hardware Validation",
    summary:
      "Nghiên cứu khả năng chạy khối lượng tính toán tương thích CUDA trực tiếp trên phần cứng AMD Polaris (RX 590 / gfx803) thông qua trình biên dịch PTX → LLVM IR → AMDGCN và lõi driver viết bằng #![no_std] Rust.",
    highlights: [
      "Phân tách kiểu địa chỉ cứng bằng hệ thống kiểu Rust (HostAddr, GpuVa, PhysAddr) nhằm triệt tiêu lỗi nhầm con trỏ ở compile-time.",
      "Đường ống dịch trực tiếp PTX sang mã máy GCN 4.0 không phụ thuộc runtime độc quyền.",
      "Hạ tầng bắt giữ golden reference trên GPU vật lý thực và đối chiếu vi sai SHA-256 + ULP tự động.",
    ],
    artifacts: [
      { label: "Hardware Target", value: "AMD RX 590 (1002:6fdf · 36 CUs)" },
      { label: "ISA Pipeline", value: "PTX → LLVM IR → amdgcn-amd-amdhsa" },
      { label: "ABI Surface", value: "libcuda.so.1 / libcudart.so" },
    ],
    relatedProductSlug: "amdrive",
  },
  {
    id: "edgecloud-pow",
    code: "R&D // 02",
    title: "EdgeCloud: Sub-Millisecond Rust WAF & ALTCHA Proof-of-Work",
    domain: "Edge Security & Networking",
    status: "Running in Production",
    summary:
      "Thiết kế lớp phòng vệ tầng biên kết hợp bộ lọc gói HTTP tốc độ cao bằng Rust với thử thách mật mã ALTCHA PoW nhằm triệt tiêu tấn công L7 flood mà không làm phiền người dùng bằng CAPTCHA chọn hình.",
    highlights: [
      "Chi phí xác minh ở server cực thấp trong khi buộc botnet phải trả giá tính toán tuyến tính theo số lượng request.",
      "Đồng bộ tín hiệu tấn công thời gian thực giữa KiyoShield Nginx Watcher và sidecar bảo vệ.",
      "Kiến trúc không trạng thái giúp mở rộng tuyến tính mà không tạo nút thắt cơ sở dữ liệu.",
    ],
    artifacts: [
      { label: "Sidecar Runtime", value: "Rust Compiled Binary (127.0.0.1:8085)" },
      { label: "Challenge Spec", value: "SHA-256 ALTCHA Proof-of-Work" },
      { label: "Deployment", value: "Systemd + Nginx Reverse Proxy" },
    ],
    relatedProductSlug: "edgecloud",
  },
  {
    id: "webcrypto-e2ee",
    code: "R&D // 03",
    title: "Zero-Plaintext E2EE & Dual-Layer Multi-Portal SSO",
    domain: "Applied Cryptography & Identity",
    status: "Running in Production",
    summary:
      "Kiến trúc bảo vệ dữ liệu trao đổi nhạy cảm bằng WebCrypto API bản địa của trình duyệt (ECDH P-256 + HKDF + AES-256-GCM) đi cùng cơ chế xác thực đồng bộ phiên trên nhiều subdomain độc lập.",
    highlights: [
      "Khóa phiên được dẫn xuất hoàn toàn ở thiết bị người dùng; máy chủ chỉ chuyển tiếp và lưu bản mã đã xác thực tag GCM.",
      "Cơ chế Dual-Layer SSO duy trì tính nhất quán phiên đăng nhập xuyên suốt Storefront, Seller, Admin và Support.",
      "Kết hợp Risk Engine đánh giá tín hiệu bất thường trước khi cho phép thao tác tài chính hoặc tài khoản.",
    ],
    artifacts: [
      { label: "Cipher Suite", value: "ECDH P-256 · HKDF-SHA256 · AES-256-GCM" },
      { label: "Server Knowledge", value: "Zero Plaintext Guarantee" },
      { label: "Identity Model", value: "Multi-Portal RBAC + SSO" },
    ],
    relatedProductSlug: "kishop",
  },
  {
    id: "wake-orchestrator",
    code: "R&D // 04",
    title: "Rust Void Lobby & On-Demand Compute Orchestration",
    domain: "Cloud Infrastructure",
    status: "Running in Production",
    summary:
      "Giải bài toán mật độ hạ tầng bằng kiến trúc đánh thức theo nhu cầu: giữ kết nối mạng TCP/UDP luôn sống qua proxy nhẹ viết bằng Rust và chỉ cấp phát toàn bộ tài nguyên compute khi có phiên thực tế.",
    highlights: [
      "Hợp nhất hai giao thức PC TCP và PE UDP về một lớp điều phối thống nhất.",
      "Cắt giảm đáng kể tài nguyên nhàn rỗi trên cụm bare-metal NVMe Gen4 mà không gián đoạn trải nghiệm kết nối.",
      "Định tuyến đa tenant ở cổng chuẩn qua hostname router độc lập.",
    ],
    artifacts: [
      { label: "Ingress", value: "Standalone Edge Hostname Router" },
      { label: "Lobby Core", value: "Rust Neth Void Backend" },
      { label: "Storage Tier", value: "NVMe Gen4 Bare-Metal" },
    ],
    relatedProductSlug: "kiyomc",
  },
];
