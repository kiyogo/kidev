export interface StackLayer {
  id: string;
  label: string;
  title: string;
  scope: string;
  description: string;
  capabilities: string[];
  technologies: { name: string; role: string }[];
  invariants: string[];
}

export const STACK_LAYERS: StackLayer[] = [
  {
    id: "silicon-edge",
    label: "Tầng phần cứng & Biên mạng",
    title: "Silicon, Hệ thống lõi và Phòng vệ biên",
    scope: "Rust, LLVM, AMDGCN, Linux Networking, Nginx",
    description:
      "Làm chủ tầng thấp nơi phần lớn đội ngũ ứng dụng không chạm tới: từ driver GPU #![no_std] Rust, biên dịch mã máy AMDGCN đến proxy lọc lưu lượng L7 và bộ định tuyến TCP/UDP chuyên dụng.",
    capabilities: [
      "Driver GPU và trình biên dịch PTX sang LLVM IR và AMDGCN (gfx803)",
      "Sidecar WAF viết bằng Rust, lọc L7 flood và xác thực ALTCHA PoW",
      "Edge Router TCP/UDP đa khách hàng và hệ thống Wake-on-Demand siêu nhẹ",
      "Kiểm thử vi sai từng byte (SHA-256 và ULP) trên phần cứng vật lý thực",
    ],
    technologies: [
      { name: "Rust", role: "Lõi no-std, WAF sidecar, daemon tầng mạng" },
      { name: "LLVM / AMDGCN", role: "Biên dịch mã máy GPU bản địa" },
      { name: "Nginx & Linux", role: "Reverse proxy, TLS 1.3, tối ưu nhân hệ điều hành" },
      { name: "ALTCHA PoW", role: "Thử thách hàm băm chống bot không gây phiền toái" },
    ],
    invariants: [
      "An toàn bộ nhớ nghiêm ngặt ở tầng hệ thống",
      "Loại bỏ lưu lượng độc hại trước khi chạm vào tầng ứng dụng",
      "Mọi tuyên bố hiệu năng đều đo đạc bằng thực nghiệm",
    ],
  },
  {
    id: "core-data",
    label: "Tầng Backend & Dữ liệu",
    title: "Backend phân tán và Lưu trữ chuyên biệt",
    scope: "NestJS 11, PostgreSQL 18, MySQL, ClickHouse, OpenSearch, Redis",
    description:
      "Thiết kế kiến trúc backend chịu tải cao, tách bạch miền nghiệp vụ và lựa chọn đúng công cụ lưu trữ cho từng mẫu truy cập: từ giao dịch ACID chặt chẽ đến phân tích cột và tìm kiếm toàn văn.",
    capabilities: [
      "API Monorepo đa phân hệ (NestJS 11, Prisma ORM, TypeScript nghiêm ngặt)",
      "Giao thức thanh toán VietQR / EMVCo, đối soát webhook chữ ký HMAC",
      "Cụm dữ liệu chuyên biệt: PostgreSQL 18, MySQL 8, ClickHouse, OpenSearch, Redis",
      "Lưu trữ đối tượng chuẩn S3 (MinIO) và truyền phát độ trễ thấp (MediaMTX)",
    ],
    technologies: [
      { name: "NestJS 11 & Node", role: "API phân mô-đun, guard bảo mật, WebSockets" },
      { name: "PostgreSQL & MySQL", role: "Lưu trữ giao dịch ACID cốt lõi" },
      { name: "ClickHouse & OpenSearch", role: "Phân tích dữ liệu lớn và tìm kiếm toàn văn" },
      { name: "Redis & MinIO", role: "Bộ nhớ đệm dưới mili-giây, hàng đợi và kho S3" },
    ],
    invariants: [
      "Kiểm tra lược đồ dữ liệu nghiêm ngặt tại mọi ranh giới đầu vào",
      "Tách biệt dữ liệu giao dịch nóng khỏi cụm phân tích và nhật ký",
      "Đảm bảo tính lũy đẳng (idempotency) cho mọi webhook tài chính",
    ],
  },
  {
    id: "security-identity",
    label: "Tầng Bảo mật & Định danh",
    title: "Định danh tập trung, Mật mã học và Kiểm soát rủi ro",
    scope: "Dual-Layer SSO, WebCrypto E2EE, Risk Engine, RBAC, Rspamd",
    description:
      "Bảo mật không phải bước kiểm tra gắn thêm ở phút cuối. Tại KIYODEV, mã hóa đầu cuối, phân quyền chặt chẽ và động cơ đánh giá rủi ro được đúc trực tiếp vào nền móng kiến trúc.",
    capabilities: [
      "Định danh tập trung Dual-Layer SSO xuyên suốt hệ sinh thái đa cổng",
      "Mã hóa đầu cuối WebCrypto E2EE (ECDH P-256 và AES-256-GCM) không lưu plaintext",
      "Risk Engine đa lớp kiểm soát bất thường hành vi trên các đường dẫn nhạy cảm",
      "Hạ tầng Email tự chủ kèm Rspamd, DKIM, SPF và DMARC",
    ],
    technologies: [
      { name: "WebCrypto API", role: "Trao đổi khóa và mã hóa ngay trên trình duyệt" },
      { name: "KIYO SSO", role: "Đồng bộ xác thực xuyên suốt đa cổng" },
      { name: "RiskActionGuard", role: "Phát hiện gian lận và chặn lạm dụng theo ngữ cảnh" },
      { name: "Rspamd & TLS 1.3", role: "Bảo vệ truyền tải và hệ thống thư tín" },
    ],
    invariants: [
      "Không rò rỉ chi tiết nội bộ qua thông báo lỗi trả về client",
      "Không lưu khóa bí mật hay văn bản gốc nhạy cảm ngoài vùng bảo vệ",
      "Kiểm soát phân quyền RBAC đồng thời ở controller và giao diện",
    ],
  },
  {
    id: "product-craft",
    label: "Tầng Giao diện & Di động",
    title: "Sản phẩm Web hiệu năng cao và Ứng dụng Native",
    scope: "Next.js 16, React 19, TypeScript, Tailwind CSS v4, Kotlin Compose",
    description:
      "Kỹ thuật lõi mạnh đến đâu cũng cần bề mặt tương tác xứng tầm. Chúng tôi chế tác giao diện web và di động phản hồi tức thì, rõ ràng về phân cấp thông tin và chuẩn xác trên mọi kích thước màn hình.",
    capabilities: [
      "Next.js 16 App Router, React 19 Server Components và tối ưu SEO kỹ thuật",
      "Hệ thống thiết kế mạch lạc, typography tiếng Việt chuẩn mực và dễ quét",
      "Tương tác bàn phím (⌘K), phản hồi rõ trạng thái tải, lỗi và trống dữ liệu",
      "Ứng dụng Android Native xây dựng bằng Kotlin và Jetpack Compose",
    ],
    technologies: [
      { name: "Next.js 16 & React 19", role: "Ứng dụng web SSR và tối ưu tải tức thì" },
      { name: "TypeScript & Tailwind v4", role: "Hệ thống thành phần chặt kiểu" },
      { name: "Framer Motion", role: "Chuyển động có chủ đích phục vụ ngữ cảnh" },
      { name: "Kotlin & Jetpack Compose", role: "Ứng dụng Android bản địa hiệu năng cao" },
    ],
    invariants: [
      "Hiển thị trọn vẹn trên điện thoại lẫn màn hình lớn, không tràn ngang",
      "Tôn trọng tùy chọn giảm chuyển động và hỗ trợ điều hướng bàn phím đầy đủ",
      "Mỗi thành phần trên màn hình đều tồn tại vì một mục đích sử dụng rõ ràng",
    ],
  },
];
