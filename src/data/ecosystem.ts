export type EcosystemCategory =
  | "Systems & R&D"
  | "Security & Edge"
  | "Fintech"
  | "Commerce"
  | "Cloud & Gaming"
  | "Enterprise Core";

export interface SubsystemSpec {
  name: string;
  layer: string;
  detail: string;
}

export interface EngineeringChallenge {
  problem: string;
  solution: string;
}

export interface EcosystemProduct {
  slug: string;
  index: string;
  name: string;
  codename: string;
  tagline: string;
  category: EcosystemCategory;
  status: "Production" | "Active R&D" | "Core Infrastructure";
  domain?: string;
  liveUrl?: string;
  accent: "cyan" | "blue" | "violet" | "magenta" | "emerald" | "amber";
  bentoSpan?: "wide" | "normal";
  summary: string;
  architectureOverview: string;
  specs: { label: string; value: string }[];
  subsystems: SubsystemSpec[];
  challenges: EngineeringChallenge[];
  techStack: string[];
}

export const ECOSYSTEM_CATEGORIES: ("Tất cả" | EcosystemCategory)[] = [
  "Tất cả",
  "Systems & R&D",
  "Security & Edge",
  "Fintech",
  "Commerce",
  "Cloud & Gaming",
  "Enterprise Core",
];

export const ECOSYSTEM_PRODUCTS: EcosystemProduct[] = [
  {
    slug: "amdrive",
    index: "01",
    name: "amdrive",
    codename: "PROJECT // SILICON",
    tagline:
      "Native #![no_std] Rust AMD GPU Driver & trình biên dịch PTX → AMDGCN tương thích CUDA ABI.",
    category: "Systems & R&D",
    status: "Active R&D",
    accent: "cyan",
    bentoSpan: "wide",
    summary:
      "Dự án kỹ thuật hệ thống tầng thấp viết hoàn toàn bằng Rust hướng tới GPU AMD Polaris (gfx803 / GCN 4.0) trên Linux x86_64 — tự chủ từ lớp HAL phần cứng, quản lý bộ nhớ ảo GPU đến trình biên dịch PTX → LLVM IR → AMDGCN và kiểm chứng vi sai chuẩn vàng.",
    architectureOverview:
      "Thay vì phụ thuộc vào các stack đóng hoặc bản ROCm đã ngừng hỗ trợ kiến trúc Polaris, amdrive thiết kế kiến trúc phân lớp rõ ràng: lõi #![no_std] HAL quản lý bộ nhớ mạnh kiểu (HostAddr, GpuVa, PhysAddr, BufferHandle), trình biên dịch PTX trực tiếp sang mã máy amdgcn-amd-amdhsa, cùng lớp tương thích libcuda.so.1 và libcudart.so được đối chiếu byte-by-byte bằng SHA-256 trên phần cứng thật.",
    specs: [
      { label: "Target ISA", value: "gfx803 · GCN 4.0" },
      { label: "Core Runtime", value: "#![no_std] Rust" },
      { label: "Verification", value: "SHA-256 & ULP Diff" },
    ],
    subsystems: [
      {
        name: "Polaris10 HAL & Memory Manager",
        layer: "Hardware Layer",
        detail:
          "Định kiểu nghiêm ngặt không gian địa chỉ HostAddr / GpuVa / PhysAddr và quản lý vòng đời BufferHandle an toàn bộ nhớ.",
      },
      {
        name: "PTX → LLVM IR → AMDGCN Pipeline",
        layer: "Compiler Layer",
        detail:
          "Biên dịch trực tiếp kernel PTX sang tập lệnh GPU AMD bản địa không cần trung gian ZLUDA.",
      },
      {
        name: "CUDA Driver & Runtime ABI",
        layer: "Compatibility Layer",
        detail:
          "Cung cấp ma trận ABI minh bạch cho libcuda.so.1 và libcudart.so đi kèm hồ sơ kiểm thử đối chiếu tự động.",
      },
      {
        name: "Golden Differential Harness",
        layer: "Verification Layer",
        detail:
          "Bắt giữ kết quả tham chiếu bất biến trên RX 590 thực tế và đối chiếu sai lệch từng byte lẫn sai số dấu phẩy động (ULP / NaN / Inf).",
      },
    ],
    challenges: [
      {
        problem:
          "Các dòng GPU AMD GCN 4.0 bị loại khỏi chuỗi hỗ trợ chính thức của các stack compute hiện đại nhưng vẫn sở hữu năng lực tính toán lớn.",
        solution:
          "Xây dựng đường ống biên dịch độc lập từ PTX sang LLVM IR rồi xuất mã máy gfx803 trực tiếp, tách biệt hoàn toàn khỏi ràng buộc runtime độc quyền.",
      },
      {
        problem:
          "Lỗi ở tầng driver GPU rất khó truy vết và dễ gây sai lệch dữ liệu âm thầm trong tính toán song song.",
        solution:
          "Áp dụng kỷ luật evidence-first: mọi subsystem chỉ được xác nhận khi vượt qua kiểm thử vi sai SHA-256 và dung sai số học ULP trên phần cứng thật.",
      },
    ],
    techStack: [
      "Rust (#![no_std])",
      "LLVM IR",
      "AMDGCN / GCN 4.0",
      "PTX ISA",
      "Linux x86_64",
      "CUDA ABI",
      "Differential Testing",
    ],
  },
  {
    slug: "edgecloud",
    index: "02",
    name: "EdgeCloud & KiyoShield",
    codename: "PROJECT // SENTINEL",
    tagline:
      "Rust WAF tầng biên, bộ lọc L7 Flood Watcher, Rate-Limiter & thử thách ALTCHA Proof-of-Work.",
    category: "Security & Edge",
    status: "Core Infrastructure",
    accent: "violet",
    bentoSpan: "normal",
    summary:
      "Tuyến phòng thủ tầng biên tự phát triển bằng Rust chạy dạng sidecar tốc độ cao bảo vệ toàn bộ cụm dịch vụ web của KIYO trước lưu lượng bot tự động, tấn công L7 flood và các truy vấn lạm dụng tài nguyên.",
    architectureOverview:
      "EdgeCloud hoạt động như lớp khiên tốc độ thấp độ trễ đứng trước tầng ứng dụng. Kết hợp cùng KiyoShield L7 Flood Watcher giám sát luồng log Nginx theo thời gian thực, hệ thống phân loại hành vi truy cập, kích hoạt thử thách ALTCHA Proof-of-Work không xâm phạm quyền riêng tư và cô lập nguồn tấn công trước khi chạm vào backend.",
    specs: [
      { label: "Engine", value: "Rust Native Sidecar" },
      { label: "Challenge", value: "ALTCHA PoW + Rate Limit" },
      { label: "Defense Scope", value: "L7 WAF & Flood Shield" },
    ],
    subsystems: [
      {
        name: "EdgeCloud Rust Sidecar",
        layer: "Edge Proxy",
        detail:
          "Xử lý kiểm tra chữ ký, giới hạn tần suất theo IP/route và xác thực thông điệp Proof-of-Work với chi phí CPU tối thiểu.",
      },
      {
        name: "KiyoShield L7 Flood Watcher",
        layer: "Realtime Detection",
        detail:
          "Theo dõi bất thường lưu lượng HTTP ở tầng Nginx và cập nhật quy tắc chặn tức thì không cần khởi động lại máy chủ.",
      },
      {
        name: "ALTCHA Proof-of-Work Gate",
        layer: "Bot Mitigation",
        detail:
          "Thay thế cơ chế CAPTCHA phiền toái bằng bài toán hàm băm mật mã nhẹ cho người dùng thật nhưng tốn kém cho botnet.",
      },
    ],
    challenges: [
      {
        problem:
          "Lưu lượng bot L7 và tấn công vét cạn endpoint dễ làm nghẽn PHP-FPM/Node.js và tăng chi phí hạ tầng đột biến.",
        solution:
          "Đưa toàn bộ logic kiểm soát tốc độ và xác thực PoW ra sidecar viết bằng Rust để loại bỏ lưu lượng rác ngay ở tầng biên.",
      },
      {
        problem:
          "Chặn nhầm người dùng thật sẽ làm giảm trải nghiệm trên các dịch vụ thương mại và game cloud.",
        solution:
          "Phân tầng chính sách theo ngữ cảnh route nhạy cảm kết hợp thử thách PoW tự động chạy ngầm ở trình duyệt.",
      },
    ],
    techStack: [
      "Rust",
      "Nginx",
      "ALTCHA PoW",
      "Linux systemd",
      "L7 Telemetry",
      "Zero-Downtime Rules",
    ],
  },
  {
    slug: "kishop",
    index: "03",
    name: "Kishop",
    codename: "PROJECT // MARKETPLACE",
    tagline:
      "Sàn giao dịch số Multi-Portal Monorepo: 5 cổng Next.js 16, NestJS 11, WebCrypto E2EE & Android Native.",
    category: "Commerce",
    status: "Production",
    domain: "shop.kiyo.vn",
    liveUrl: "https://shop.kiyo.vn",
    accent: "magenta",
    bentoSpan: "wide",
    summary:
      "Nền tảng thương mại điện tử và giao dịch sản phẩm số quy mô lớn với kiến trúc 5 phân hệ độc lập (Storefront, Seller, Admin, Support, API) đi kèm ứng dụng Android Kotlin Jetpack Compose, trò chuyện mã hóa đầu cuối WebCrypto E2EE và động cơ đánh giá rủi ro thời gian thực.",
    architectureOverview:
      "Kishop được kiến trúc như một hệ thống thương mại cấp doanh nghiệp: mọi cổng web chạy Next.js 16 App Router tách biệt theo vai trò RBAC, giao tiếp thống nhất với NestJS 11 API + Prisma + PostgreSQL/MySQL + Redis + Socket.IO. Nội dung trao đổi nhạy cảm được mã hóa E2EE ngay trên trình duyệt bằng WebCrypto để backend không lưu plaintext.",
    specs: [
      { label: "Architecture", value: "5 Portals + API + Android" },
      { label: "Privacy", value: "WebCrypto E2EE Zero-Plaintext" },
      { label: "Security", value: "Risk Engine + Dual-Layer SSO" },
    ],
    subsystems: [
      {
        name: "Multi-Portal Web Suite",
        layer: "Web Tier",
        detail:
          "Tách biệt Storefront, Seller Portal, Admin Telemetry, và Support Help Center chạy độc lập với Dual-Layer SSO đồng bộ phiên.",
      },
      {
        name: "NestJS Core & Risk Engine",
        layer: "API & Anti-Fraud",
        detail:
          "Bảo vệ các endpoint trọng yếu (auth, checkout, chat, order) bằng RiskActionGuard, chữ ký WebCrypto và rate limiter đa lớp.",
      },
      {
        name: "WebCrypto E2EE Messaging",
        layer: "Cryptography",
        detail:
          "Khóa phiên được trao đổi và giải mã hoàn toàn ở phía client; cơ sở dữ liệu máy chủ không bao giờ nắm giữ văn bản gốc.",
      },
      {
        name: "Android Native Companion",
        layer: "Mobile Client",
        detail:
          "Ứng dụng viết bằng Kotlin & Jetpack Compose tối ưu luồng mua sắm, thông báo tức thì và quản lý đơn hàng di động.",
      },
    ],
    challenges: [
      {
        problem:
          "Sàn sản phẩm số đối mặt rủi ro gian lận cao, tranh chấp đơn hàng và yêu cầu bảo mật dữ liệu trao đổi cực kỳ khắt khe.",
        solution:
          "Tích hợp Risk Engine đa tín hiệu ngay tại tầng guard, kết hợp mã hóa E2EE đầu cuối và phân tách hoàn toàn không gian vận hành của Buyer/Seller/Admin.",
      },
      {
        problem:
          "Đảm bảo trải nghiệm đồng nhất giữa 5 cổng web và ứng dụng di động mà không phá vỡ khả năng bảo trì.",
        solution:
          "Tổ chức monorepo chuẩn hóa design token, chia sẻ hợp đồng API rõ ràng và đồng bộ phiên đăng nhập qua Dual-Layer SSO.",
      },
    ],
    techStack: [
      "Next.js 16",
      "React 19",
      "NestJS 11",
      "Prisma ORM",
      "PostgreSQL / MySQL",
      "Redis",
      "Socket.IO",
      "WebCrypto E2EE",
      "Kotlin & Jetpack Compose",
    ],
  },
  {
    slug: "kipay",
    index: "04",
    name: "KiPay",
    codename: "PROJECT // LEDGER",
    tagline:
      "Hạ tầng thanh toán chuẩn VietQR & NAPAS 247 về thẳng ngân hàng, đối soát webhook tự động.",
    category: "Fintech",
    status: "Production",
    domain: "kipay.vn",
    liveUrl: "https://kipay.vn",
    accent: "emerald",
    bentoSpan: "normal",
    summary:
      "Nền tảng hạ tầng thanh toán mã QR thế hệ mới cho doanh nghiệp và nhà phát triển tại Việt Nam: dòng tiền về trực tiếp tài khoản ngân hàng, danh bạ chuẩn hóa 78 ngân hàng cùng mã BIN/SWIFT và cơ chế đối soát webhook chữ ký số tức thời.",
    architectureOverview:
      "KiPay thiết kế trải nghiệm thanh toán minh bạch không giam vốn trung gian: sinh payload VietQR chuẩn EMVCo chính xác tới từng checksum CRC-16, chuẩn hóa thông tin 78 ngân hàng Việt Nam và cung cấp bộ tài liệu tích hợp webhook có xác thực chữ ký cho thương mại điện tử, SaaS, F&B và bán lẻ.",
    specs: [
      { label: "Standard", value: "VietQR · NAPAS 247 · EMVCo" },
      { label: "Coverage", value: "78 Ngân hàng Việt Nam" },
      { label: "Reconciliation", value: "Signed Webhook Realtime" },
    ],
    subsystems: [
      {
        name: "EMVCo & VietQR Engine",
        layer: "Payment Protocol",
        detail:
          "Sinh và kiểm định chuỗi dữ liệu TLV chuẩn EMVCo QR kèm checksum CRC-16/CCITT-FALSE tương thích mọi ứng dụng ngân hàng.",
      },
      {
        name: "78-Bank Directory & BIN Matrix",
        layer: "Data Reference",
        detail:
          "Hệ thống tra cứu chuẩn hóa mã BIN 6 số, mã SWIFT và xem trước mã QR trực quan cho toàn bộ ngân hàng trong mạng lưới NAPAS.",
      },
      {
        name: "Webhook Verification Pipeline",
        layer: "Developer API",
        detail:
          "Đẩy sự kiện biến động giao dịch về hệ thống đối tác kèm chữ ký mật mã chống giả mạo và đối soát đơn hàng tự động.",
      },
    ],
    challenges: [
      {
        problem:
          "Doanh nghiệp vừa và nhỏ thường phải chọn giữa ví trung gian phí cao/giam tiền hoặc tự kiểm tra chuyển khoản thủ công dễ nhầm lẫn.",
        solution:
          "Kiến trúc dòng tiền về thẳng tài khoản ngân hàng của merchant kết hợp đối soát webhook có chữ ký số tự động hóa 100% khâu xác nhận đơn.",
      },
    ],
    techStack: [
      "VietQR / EMVCo",
      "NAPAS 247",
      "TypeScript",
      "React / Vite",
      "HMAC Webhook Auth",
      "Structured Evidence Docs",
    ],
  },
  {
    slug: "kiyomc",
    index: "05",
    name: "KiyoMC Cloud & MinePanel",
    codename: "PROJECT // INFRASTRUCTURE",
    tagline:
      "Hạ tầng Game Cloud NVMe Gen4, Edge Router :25565 độc lập, Rust Neth Wake Lobby & MinePanel API.",
    category: "Cloud & Gaming",
    status: "Production",
    domain: "kiyomc.com",
    liveUrl: "https://kiyomc.com",
    accent: "blue",
    bentoSpan: "normal",
    summary:
      "Hệ sinh thái hạ tầng lưu trữ máy chủ Minecraft hiệu năng cao tích hợp trọn bộ phần mềm tự phát triển: Next.js 16 Portal, bộ định tuyến hostname tầng TCP/UDP độc lập, Rust Wake-on-Demand Void Lobby và bảng điều khiển đa máy chủ MinePanel.",
    architectureOverview:
      "Thay vì dùng bảng điều khiển đại trà, KIYODEV xây dựng toàn bộ tầng điều phối mạng cho KiyoMC: mc-edge-router phân tuyến trực tiếp ở cổng 25565 theo hostname, hệ thống kmc-wake-lobby (TCP/UDP) kết hợp backend Rust Neth giúp đánh thức máy chủ theo nhu cầu và tiết kiệm tài nguyên vật lý tối đa, đồng thời MinePanel API điều khiển cụm đa node thống nhất.",
    specs: [
      { label: "Edge Routing", value: "Custom TCP/UDP Router" },
      { label: "Wake Backend", value: "Rust Neth Void Lobby" },
      { label: "Control Plane", value: "MinePanel + Next.js 16" },
    ],
    subsystems: [
      {
        name: "Standalone Hostname Edge Router",
        layer: "Network Edge",
        detail:
          "Định tuyến lưu lượng đa tenant qua một cổng biên duy nhất với độ trễ cực thấp và hỗ trợ chuyển tiếp chuẩn Velocity.",
      },
      {
        name: "Unified Free Wake Lobby (Rust)",
        layer: "Resource Orchestration",
        detail:
          "Hợp nhất kết nối PC TCP và PE UDP vào hàng chờ nhẹ viết bằng Rust để tự động đánh thức container máy chủ khi có người chơi vào.",
      },
      {
        name: "MinePanel Multi-Server API",
        layer: "Control Plane",
        detail:
          "Quản trị cụm máy chủ phân tán, cấp phát cổng proxy, giám sát tài nguyên và tự động sao lưu trên ổ cứng NVMe Gen4.",
      },
    ],
    challenges: [
      {
        problem:
          "Vận hành hàng loạt máy chủ game luôn bật gây lãng phí RAM/CPU cực lớn trong khi người chơi đòi hỏi kết nối tức thì.",
        solution:
          "Xây dựng bộ đôi Wake Lobby & Rust Void Backend siêu nhẹ: giữ kết nối người chơi mượt mà trong vài giây khởi động node thực tế.",
      },
    ],
    techStack: [
      "Next.js 16",
      "Rust",
      "Velocity Proxy",
      "PostgreSQL 18",
      "MySQL",
      "Linux Networking",
      "NVMe Gen4 Bare-Metal",
    ],
  },
  {
    slug: "kiyo-identity",
    index: "06",
    name: "KIYO Identity (SSO) & Mail Suite",
    codename: "PROJECT // CORE AUTH",
    tagline:
      "Định danh tập trung đa cổng (Auth, Account, Console, Admin) & hạ tầng Email doanh nghiệp tự chủ.",
    category: "Enterprise Core",
    status: "Core Infrastructure",
    accent: "cyan",
    bentoSpan: "normal",
    summary:
      "Lớp xương sống định danh và truyền thông nội bộ của toàn hệ sinh thái KIYO — thống nhất phiên đăng nhập, phân quyền tài khoản giữa nhiều dịch vụ web và tự vận hành máy chủ email doanh nghiệp chống spam độc lập.",
    architectureOverview:
      "KIYO Identity tách biệt rõ ràng bốn bề mặt nghiệp vụ (sso-auth, sso-account, sso-console, sso-admin) giao tiếp qua sso-backend tập trung. Song hành với đó, cụm KIYO Mail kết hợp MTA/IMAP, bộ lọc Rspamd cùng giao diện Webmail Next.js hiện đại giúp toàn tổ chức làm chủ hoàn toàn dữ liệu thư tín.",
    specs: [
      { label: "Identity Surfaces", value: "Auth · Account · Console · Admin" },
      { label: "Mail Stack", value: "SMTP/IMAP + Rspamd + Next.js" },
      { label: "Sovereignty", value: "100% Self-Hosted Data" },
    ],
    subsystems: [
      {
        name: "Centralized SSO Authority",
        layer: "Identity Provider",
        detail:
          "Cấp phát, thu hồi phiên và đồng bộ trạng thái xác thực xuyên suốt các sản phẩm thuộc hệ sinh thái KIYO.",
      },
      {
        name: "Enterprise Mail API & Webmail",
        layer: "Communication",
        detail:
          "Giao diện webmail tốc độ cao viết trên Next.js kết nối trực tiếp Mail API và lớp lọc thư rác Rspamd chuyên sâu.",
      },
    ],
    challenges: [
      {
        problem:
          "Mỗi sản phẩm dùng hệ thống tài khoản riêng khiến trải nghiệm rời rạc và tăng diện tích tấn công bảo mật.",
        solution:
          "Hợp nhất toàn bộ xác thực và phân quyền về lõi KIYO Identity có kiểm soát phiên chặt chẽ và kiến trúc tách lớp rõ ràng.",
      },
    ],
    techStack: [
      "Next.js 16",
      "Node.js",
      "OAuth2 / OIDC Patterns",
      "Rspamd",
      "SMTP / IMAP",
      "Zero-Trust Sessions",
    ],
  },
  {
    slug: "kiyo-erp",
    index: "07",
    name: "KIYO ERP Sandbox & Postline",
    codename: "PROJECT // ENTERPRISE & MEDIA",
    tagline:
      "Cổng Sandbox ERP cô lập theo từng trình duyệt, MediaMTX WebRTC Streaming & MinIO Object Storage.",
    category: "Enterprise Core",
    status: "Production",
    domain: "demo.kiyo.vn",
    liveUrl: "https://demo.kiyo.vn",
    accent: "amber",
    bentoSpan: "normal",
    summary:
      "Tổ hợp nền tảng doanh nghiệp và hạ tầng dữ liệu/media: từ trung tâm trải nghiệm ERP cấp phát môi trường cô lập tức thì cho từng người dùng đến cụm Postline xử lý luồng video WebRTC/RTSP và lưu trữ đối tượng chuẩn S3.",
    architectureOverview:
      "KIYO ERP Demo Gateway tự động khởi tạo không gian thử nghiệm sạch tách biệt theo phiên trình duyệt, đảm bảo dữ liệu dùng thử không bao giờ chồng chéo. Bên dưới là hạ tầng dữ liệu mạnh mẽ gồm ClickHouse cho phân tích thời gian thực, OpenSearch cho tìm kiếm toàn văn, MinIO cho lưu trữ đối tượng và MediaMTX cho streaming độ trễ thấp.",
    specs: [
      { label: "Isolation", value: "Per-Browser Sandbox Gateway" },
      { label: "Media Engine", value: "MediaMTX WebRTC + MinIO S3" },
      { label: "Analytics", value: "ClickHouse + OpenSearch" },
    ],
    subsystems: [
      {
        name: "Per-Browser ERP Sandbox Gateway",
        layer: "Provisioning",
        detail:
          "Cấp phát phiên bản ERP độc lập theo từng trình duyệt, tự động dọn dẹp tài nguyên khi hết phiên.",
      },
      {
        name: "Postline Media & Object Cluster",
        layer: "Realtime Media",
        detail:
          "Truyền tải WebRTC/RTSP độ trễ cực thấp qua MediaMTX kết hợp lưu trữ phân tán tương thích S3 bằng MinIO.",
      },
      {
        name: "Search & Telemetry Core",
        layer: "Data Infrastructure",
        detail:
          "Chỉ mục tìm kiếm tức thì bằng OpenSearch và tổng hợp dữ liệu phân tích hàng triệu bản ghi trên ClickHouse.",
      },
    ],
    challenges: [
      {
        problem:
          "Khách hàng doanh nghiệp muốn trải nghiệm ERP thực tế nhưng môi trường demo dùng chung thường bị phá hỏng dữ liệu nhanh chóng.",
        solution:
          "Thiết kế Sandbox Gateway cấp phát không gian riêng cho từng phiên trình duyệt với chu kỳ tự động làm mới hoàn toàn.",
      },
    ],
    techStack: [
      "Sandbox Gateway",
      "MediaMTX (WebRTC)",
      "MinIO (S3)",
      "ClickHouse",
      "OpenSearch",
      "Docker",
      "Nginx",
    ],
  },
];

export function getProductBySlug(slug: string): EcosystemProduct | undefined {
  return ECOSYSTEM_PRODUCTS.find((item) => item.slug === slug);
}
