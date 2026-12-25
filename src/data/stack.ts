export interface StackLayer {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  accent: string;
  description: string;
  capabilities: string[];
  technologies: { name: string; role: string }[];
  invariants: string[];
}

export const STACK_LAYERS: StackLayer[] = [
  {
    id: "silicon-edge",
    code: "LAYER 01",
    title: "Silicon, Systems & Network Edge",
    subtitle: "Rust · LLVM · Linux Networking · WAF/PoW",
    accent: "#22d3ee",
    description:
      "Làm chủ tầng thấp nơi phần lớn đội ngũ phần mềm không chạm tới: từ driver GPU #![no_std] Rust, biên dịch mã máy AMDGCN đến proxy lọc lưu lượng L7 và bộ định tuyến TCP/UDP chuyên dụng.",
    capabilities: [
      "Driver GPU & compiler toolchain (PTX → LLVM IR → AMDGCN)",
      "Sidecar WAF viết bằng Rust, lọc L7 flood và xác thực ALTCHA PoW",
      "Edge Router TCP/UDP đa tenant và Wake-on-Demand backend siêu nhẹ",
      "Kiểm thử vi sai byte-by-byte (SHA-256 & ULP) trên phần cứng thật",
    ],
    technologies: [
      { name: "Rust", role: "No-std core, WAF sidecar, network daemons" },
      { name: "LLVM / AMDGCN", role: "Native GPU codegen & ISA targeting" },
      { name: "Nginx + Linux", role: "Reverse proxy, TLS 1.3, kernel tuning" },
      { name: "ALTCHA PoW", role: "Cryptographic anti-bot challenge" },
    ],
    invariants: [
      "Zero memory-safety compromise ở tầng hệ thống",
      "Loại bỏ lưu lượng độc hại trước khi chạm vào tầng ứng dụng",
      "Mọi tuyên bố hiệu năng đều đo đạc có bằng chứng thực nghiệm",
    ],
  },
  {
    id: "core-data",
    code: "LAYER 02",
    title: "Distributed Backend & High-Throughput Data",
    subtitle: "NestJS · Go · PostgreSQL · ClickHouse · OpenSearch · Redis",
    accent: "#3b82f6",
    description:
      "Thiết kế kiến trúc backend chịu tải cao, tách bạch miền nghiệp vụ và chọn đúng công cụ lưu trữ cho từng mẫu truy cập — từ giao dịch ACID chặt chẽ đến phân tích cột và tìm kiếm toàn văn.",
    capabilities: [
      "API Monorepo đa phân hệ (NestJS 11, Prisma ORM, strict TypeScript)",
      "Giao thức thanh toán VietQR / EMVCo, đối soát webhook chữ ký HMAC",
      "Cụm dữ liệu chuyên biệt: PostgreSQL 18, MySQL 8, ClickHouse, OpenSearch, Redis",
      "Lưu trữ đối tượng chuẩn S3 (MinIO) & streaming độ trễ thấp (MediaMTX)",
    ],
    technologies: [
      { name: "NestJS 11 / Node", role: "Modular API, guards, WebSockets" },
      { name: "PostgreSQL & MySQL", role: "ACID transactional core" },
      { name: "ClickHouse & OpenSearch", role: "Realtime analytics & search" },
      { name: "Redis & MinIO", role: "Sub-ms cache, queues, S3 storage" },
    ],
    invariants: [
      "Strict schema validation tại mọi ranh giới đầu vào (Zod / DTO)",
      "Tách biệt dữ liệu giao dịch nóng khỏi cụm phân tích & log",
      "Idempotency cho toàn bộ webhook tài chính và nghiệp vụ đơn hàng",
    ],
  },
  {
    id: "security-identity",
    code: "LAYER 03",
    title: "Zero-Trust Identity, Cryptography & Defense",
    subtitle: "Dual-Layer SSO · WebCrypto E2EE · Risk Engine · RBAC",
    accent: "#8b5cf6",
    description:
      "Bảo mật không phải là checklist dán thêm sau cùng. Tại KIYODEV, mã hóa đầu cuối, phân quyền chặt chẽ và động cơ kiểm soát rủi ro được đúc trực tiếp vào kiến trúc từ ngày đầu.",
    capabilities: [
      "Định danh tập trung Dual-Layer SSO xuyên suốt hệ sinh thái đa cổng",
      "Mã hóa đầu cuối WebCrypto E2EE (ECDH + AES-256-GCM) không lưu plaintext",
      "Risk Engine đa lớp đánh giá bất thường hành vi trên endpoint nhạy cảm",
      "Hạ tầng Email độc lập có Rspamd, DKIM/SPF/DMARC và tự chủ hoàn toàn",
    ],
    technologies: [
      { name: "WebCrypto API", role: "Client-side E2EE key exchange & cipher" },
      { name: "KIYO SSO", role: "Unified multi-portal authentication" },
      { name: "RiskActionGuard", role: "Realtime fraud & anomaly defense" },
      { name: "Rspamd / TLS 1.3", role: "Mail security & transport hardening" },
    ],
    invariants: [
      "Zero client leakage — không trả về chi tiết nội bộ qua thông báo lỗi",
      "Không bao giờ lưu mật khẩu, khóa bí mật hay plaintext nhạy cảm ngoài biên bảo vệ",
      "RBAC bắt buộc ở cả tầng controller lẫn tầng giao diện",
    ],
  },
  {
    id: "product-craft",
    code: "LAYER 04",
    title: "Product Interfaces & Native Mobile Craft",
    subtitle: "Next.js 16 · React 19 · Tailwind CSS v4 · Kotlin Jetpack Compose",
    accent: "#d946ef",
    description:
      "Kỹ thuật lõi mạnh đến đâu cũng cần bề mặt tương tác xứng tầm. Chúng tôi chế tác giao diện web và di động tốc độ tức thì, độ chính xác từng pixel và phản hồi mượt mà như công cụ chuyên nghiệp.",
    capabilities: [
      "Next.js 16 App Router, React 19 Server Components & Edge-ready SEO",
      "Hệ thống thiết kế thống nhất, typography sắc nét và chuyển động có chủ đích",
      "Command Palette, tương tác phím tắt và trải nghiệm độ trễ bằng không",
      "Ứng dụng Android Native viết bằng Kotlin & Jetpack Compose",
    ],
    technologies: [
      { name: "Next.js 16 + React 19", role: "SSR/RSC web applications" },
      { name: "TypeScript + Tailwind v4", role: "Type-safe design system" },
      { name: "Framer Motion", role: "Physics-based micro-choreography" },
      { name: "Kotlin + Compose", role: "Native Android engineering" },
    ],
    invariants: [
      "Hiệu năng render 60fps & tôn trọng prefers-reduced-motion",
      "Đa thiết bị hoàn hảo từ màn hình di động đến ultrawide workstation",
      "Mỗi chi tiết UI đều phục vụ sự rõ ràng và tốc độ thao tác",
    ],
  },
];
