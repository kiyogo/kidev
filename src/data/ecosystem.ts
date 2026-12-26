export type EcosystemCategory =
  | "Hệ thống & R&D"
  | "Bảo mật biên"
  | "Tài chính"
  | "Thương mại số"
  | "Hạ tầng Cloud"
  | "Nền tảng doanh nghiệp";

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
  name: string;
  shortPitch: string;
  tagline: string;
  category: EcosystemCategory;
  status: "Đang vận hành" | "Nghiên cứu R&D" | "Hạ tầng lõi";
  domain?: string;
  liveUrl?: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
  tone: "dark" | "light";
  summary: string;
  architectureOverview: string;
  specs: { label: string; value: string }[];
  subsystems: SubsystemSpec[];
  challenges: EngineeringChallenge[];
  techStack: string[];
}

export const ECOSYSTEM_CATEGORIES: ("Tất cả" | EcosystemCategory)[] = [
  "Tất cả",
  "Hệ thống & R&D",
  "Bảo mật biên",
  "Tài chính",
  "Thương mại số",
  "Hạ tầng Cloud",
  "Nền tảng doanh nghiệp",
];

export const ECOSYSTEM_PRODUCTS: EcosystemProduct[] = [
  {
    slug: "amdrive",
    name: "amdrive",
    shortPitch: "Driver GPU AMD viết bằng Rust thuần và trình biên dịch PTX bản địa.",
    tagline:
      "Driver GPU AMD Polaris viết bằng #![no_std] Rust và trình biên dịch PTX sang AMDGCN tương thích CUDA ABI.",
    category: "Hệ thống & R&D",
    status: "Nghiên cứu R&D",
    image: "/showcase/amdrive-silicon.jpg",
    imageAlt: "Bảng mạch GPU AMD Polaris cho dự án driver Rust amdrive",
    imageCaption: "Nghiên cứu phần cứng AMD Polaris (gfx803, GCN 4.0)",
    tone: "light",
    summary:
      "Dự án kỹ thuật hệ thống tầng thấp viết hoàn toàn bằng Rust hướng tới GPU AMD Radeon RX 590 (gfx803, GCN 4.0) trên Linux x86_64: tự chủ từ lớp HAL phần cứng, quản lý bộ nhớ ảo GPU mạnh kiểu đến đường ống biên dịch PTX sang LLVM IR và AMDGCN.",
    architectureOverview:
      "amdrive tách bạch lõi #![no_std] HAL quản lý bộ nhớ mạnh kiểu (HostAddr, GpuVa, PhysAddr, BufferHandle), trình biên dịch PTX trực tiếp sang mã máy amdgcn-amd-amdhsa, cùng lớp tương thích libcuda.so.1 và libcudart.so được đối chiếu từng byte bằng SHA-256 trên phần cứng thật.",
    specs: [
      { label: "Kiến trúc đích", value: "gfx803 (GCN 4.0)" },
      { label: "Lõi thực thi", value: "#![no_std] Rust" },
      { label: "Kiểm chứng", value: "SHA-256 & ULP Diff" },
    ],
    subsystems: [
      {
        name: "Polaris10 HAL & Memory Manager",
        layer: "Tầng phần cứng",
        detail:
          "Định kiểu nghiêm ngặt HostAddr, GpuVa, PhysAddr và quản lý vòng đời BufferHandle an toàn bộ nhớ.",
      },
      {
        name: "Đường ống PTX sang AMDGCN",
        layer: "Trình biên dịch",
        detail:
          "Biên dịch trực tiếp kernel PTX sang tập lệnh GPU AMD bản địa thông qua LLVM IR.",
      },
      {
        name: "Lớp tương thích CUDA ABI",
        layer: "Tương thích",
        detail:
          "Bề mặt ABI cho libcuda.so.1 và libcudart.so đi kèm bộ kiểm thử tự động.",
      },
      {
        name: "Bộ đối chiếu chuẩn vàng",
        layer: "Kiểm định",
        detail:
          "Đối chiếu đầu ra từng byte bằng SHA-256 và sai số ULP trực tiếp trên RX 590.",
      },
    ],
    challenges: [
      {
        problem:
          "Các dòng GPU AMD GCN 4.0 không còn nằm trong chuỗi hỗ trợ compute chính thức dù phần cứng vẫn mạnh mẽ.",
        solution:
          "Xây dựng đường ống biên dịch độc lập PTX sang LLVM IR và mã máy gfx803 không phụ thuộc stack đóng.",
      },
    ],
    techStack: ["Rust (#![no_std])", "LLVM IR", "AMDGCN", "PTX ISA", "CUDA ABI"],
  },
  {
    slug: "edgecloud",
    name: "EdgeCloud",
    shortPitch: "Tường lửa biên viết bằng Rust lọc L7 flood và xác thực ALTCHA PoW.",
    tagline:
      "Tường lửa ứng dụng Rust chạy ở tầng biên, bộ giám sát L7 Flood và thử thách mật mã ALTCHA Proof-of-Work.",
    category: "Bảo mật biên",
    status: "Hạ tầng lõi",
    image: "/showcase/edgecloud-hardware.jpg",
    imageAlt: "Cụm máy chủ tầng biên EdgeCloud của hệ sinh thái KIYO",
    imageCaption: "Tuyến phòng thủ tầng biên bảo vệ toàn bộ cụm dịch vụ web KIYO",
    tone: "light",
    summary:
      "Tuyến phòng thủ tầng biên viết bằng Rust chạy dạng sidecar tốc độ cao bảo vệ toàn bộ cụm dịch vụ web của KIYO trước bot tự động, tấn công L7 flood và truy vấn lạm dụng.",
    architectureOverview:
      "EdgeCloud phối hợp cùng KiyoShield L7 Flood Watcher theo dõi lưu lượng Nginx thời gian thực, kích hoạt thử thách ALTCHA Proof-of-Work không gây phiền toái và chặn nguồn tấn công trước khi chạm vào backend.",
    specs: [
      { label: "Lõi xử lý", value: "Rust Native Sidecar" },
      { label: "Chống bot", value: "ALTCHA PoW & Rate Limit" },
      { label: "Phạm vi", value: "L7 WAF & Flood Watcher" },
    ],
    subsystems: [
      {
        name: "EdgeCloud Rust Sidecar",
        layer: "Proxy tầng biên",
        detail: "Giới hạn tần suất theo IP/route và xác thực Proof-of-Work dưới 1ms.",
      },
      {
        name: "KiyoShield L7 Watcher",
        layer: "Giám sát thực tế",
        detail: "Phát hiện bất thường HTTP và cập nhật quy tắc chặn tức thì không downtime.",
      },
    ],
    challenges: [
      {
        problem: "Lưu lượng bot L7 dễ làm nghẽn tiến trình ứng dụng và đẩy tải CPU đột biến.",
        solution: "Tách toàn bộ lọc tốc độ và PoW ra tiến trình Rust độc lập ngay ở tầng biên.",
      },
    ],
    techStack: ["Rust", "Nginx", "ALTCHA PoW", "Linux systemd"],
  },
  {
    slug: "kipay",
    name: "KiPay",
    shortPitch: "Thanh toán VietQR về thẳng ngân hàng, kết nối 78 ngân hàng Việt Nam.",
    tagline:
      "Nền tảng thanh toán chuẩn VietQR và NAPAS 247 đưa tiền về thẳng tài khoản ngân hàng kèm đối soát webhook tự động.",
    category: "Tài chính",
    status: "Đang vận hành",
    domain: "kipay.vn",
    liveUrl: "https://kipay.vn",
    image: "/showcase/kipay-studio.jpg",
    imageAlt: "Thiết bị thanh toán VietQR tối giản của nền tảng KiPay",
    imageCaption: "Hạ tầng thanh toán VietQR & NAPAS 247 tại kipay.vn",
    tone: "light",
    summary:
      "Hạ tầng thanh toán mã QR cho cửa hàng, SaaS và doanh nghiệp Việt Nam: dòng tiền chuyển thẳng vào tài khoản ngân hàng không qua ví giữ hộ, chuẩn hóa danh bạ 78 ngân hàng và đối soát webhook ký số.",
    architectureOverview:
      "KiPay sinh và kiểm định chuỗi EMVCo TLV kèm checksum CRC-16/CCITT-FALSE, cung cấp danh bạ 78 ngân hàng Việt Nam (BIN/SWIFT) và webhook xác thực chữ ký HMAC theo thời gian thực.",
    specs: [
      { label: "Chuẩn giao thức", value: "VietQR, NAPAS 247, EMVCo" },
      { label: "Độ phủ", value: "78 ngân hàng Việt Nam" },
      { label: "Đối soát", value: "Webhook ký số tự động" },
    ],
    subsystems: [
      {
        name: "Động cơ EMVCo & VietQR",
        layer: "Giao thức thanh toán",
        detail: "Tạo chuỗi TLV chuẩn NAPAS kèm checksum CRC-16/CCITT-FALSE chính xác tuyệt đối.",
      },
      {
        name: "Hệ thống Webhook đối soát",
        layer: "Tích hợp API",
        detail: "Đẩy sự kiện giao dịch ký số về backend đối tác để xác nhận đơn tự động.",
      },
    ],
    challenges: [
      {
        problem: "Doanh nghiệp thường bị giam vốn qua ví trung gian hoặc phải đối soát tay dễ sai sót.",
        solution: "Kiến trúc tiền về thẳng tài khoản ngân hàng kèm webhook ký số tức thời.",
      },
    ],
    techStack: ["VietQR / EMVCo", "NAPAS 247", "TypeScript", "HMAC Webhook"],
  },
  {
    slug: "kishop",
    name: "Kishop",
    shortPitch: "Sàn giao dịch số 5 cổng Next.js 16, mã hóa WebCrypto E2EE và Android Native.",
    tagline:
      "Sàn giao dịch sản phẩm số kiến trúc đa cổng: 5 ứng dụng Next.js 16, NestJS 11, WebCrypto E2EE và ứng dụng Android Kotlin.",
    category: "Thương mại số",
    status: "Đang vận hành",
    domain: "shop.kiyo.vn",
    liveUrl: "https://shop.kiyo.vn",
    image: "/showcase/kishop-studio.jpg",
    imageAlt: "Kiến trúc mô-đun 5 cổng độc lập của hệ sinh thái Kishop",
    imageCaption: "Hệ sinh thái thương mại số đa cổng đang vận hành tại shop.kiyo.vn",
    tone: "dark",
    summary:
      "Nền tảng thương mại sản phẩm số phân tách 5 phân hệ độc lập (Storefront, Seller, Admin, Support, API) đi kèm ứng dụng Android Kotlin Jetpack Compose, trò chuyện mã hóa đầu cuối WebCrypto E2EE và Risk Engine thời gian thực.",
    architectureOverview:
      "Bốn cổng web Next.js 16 giao tiếp thống nhất qua NestJS 11 API, Prisma, Redis và Socket.IO. Mọi nội dung trao đổi nhạy cảm được mã hóa E2EE ngay tại thiết bị người dùng để máy chủ không lưu plaintext.",
    specs: [
      { label: "Kiến trúc", value: "5 cổng Web + API + Android" },
      { label: "Bảo mật tin nhắn", value: "WebCrypto E2EE Zero-Plaintext" },
      { label: "Chống gian lận", value: "Risk Engine & Dual-Layer SSO" },
    ],
    subsystems: [
      {
        name: "Multi-Portal Web Suite",
        layer: "Tầng giao diện",
        detail: "Tách biệt Storefront, Seller, Admin và Support với Dual-Layer SSO.",
      },
      {
        name: "WebCrypto E2EE & Risk Engine",
        layer: "Mật mã & An toàn",
        detail: "Mã hóa đầu cuối trên trình duyệt kết hợp kiểm soát rủi ro đa tín hiệu.",
      },
    ],
    challenges: [
      {
        problem: "Sàn sản phẩm số đòi hỏi chống gian lận chặt và bảo vệ tuyệt đối dữ liệu trao đổi.",
        solution: "Nhúng RiskActionGuard ngay tại API và mã hóa E2EE hoàn toàn phía client.",
      },
    ],
    techStack: ["Next.js 16", "NestJS 11", "WebCrypto E2EE", "Redis", "Kotlin Compose"],
  },
  {
    slug: "kiyomc",
    name: "KiyoMC Cloud",
    shortPitch: "Hạ tầng Game Cloud NVMe Gen4, Edge Router độc lập và Rust Wake Lobby.",
    tagline:
      "Hạ tầng Game Cloud NVMe Gen4, Edge Router độc lập, Rust Neth Wake Lobby và hệ thống quản trị đa máy chủ MinePanel.",
    category: "Hạ tầng Cloud",
    status: "Đang vận hành",
    domain: "kiyomc.com",
    liveUrl: "https://kiyomc.com",
    image: "/showcase/kiyomc-studio.jpg",
    imageAlt: "Cụm máy chủ lưu trữ NVMe Gen4 của hạ tầng KiyoMC Cloud",
    imageCaption: "Hạ tầng lưu trữ NVMe Gen4 và điều phối máy chủ tại kiyomc.com",
    tone: "dark",
    summary:
      "Hệ sinh thái hạ tầng máy chủ trò chơi hiệu năng cao với cổng Next.js 16, bộ định tuyến hostname TCP/UDP độc lập, hệ thống Wake-on-Demand viết bằng Rust và bảng điều khiển đa node MinePanel.",
    architectureOverview:
      "mc-edge-router phân tuyến trực tiếp theo hostname trên cổng chuẩn; kmc-wake-lobby (TCP/UDP) kết hợp backend Rust Neth đánh thức container máy chủ theo nhu cầu thực tế trên cụm NVMe Gen4.",
    specs: [
      { label: "Định tuyến", value: "TCP/UDP Hostname Router" },
      { label: "Đánh thức theo tải", value: "Rust Neth Void Lobby" },
      { label: "Quản trị", value: "MinePanel & Next.js 16" },
    ],
    subsystems: [
      {
        name: "Standalone Edge Router",
        layer: "Mạng biên",
        detail: "Định tuyến đa khách hàng qua một cổng biên với độ trễ cực thấp.",
      },
      {
        name: "Rust Void Wake Lobby",
        layer: "Điều phối compute",
        detail: "Giữ kết nối mượt mà trong vài giây đánh thức máy chủ khi có người chơi vào.",
      },
    ],
    challenges: [
      {
        problem: "Máy chủ chạy liên tục gây lãng phí tài nguyên vật lý lớn khi không có người chơi.",
        solution: "Xây dựng hàng chờ Rust siêu nhẹ tự động đánh thức máy chủ theo nhu cầu.",
      },
    ],
    techStack: ["Next.js 16", "Rust", "Velocity", "PostgreSQL 18", "NVMe Gen4"],
  },
  {
    slug: "kiyo-erp",
    name: "KIYO ERP & Postline",
    shortPitch: "Sandbox ERP cô lập theo trình duyệt, WebRTC MediaMTX và cụm dữ liệu ClickHouse.",
    tagline:
      "Cổng dùng thử ERP cô lập theo từng trình duyệt, cụm truyền phát WebRTC MediaMTX và lưu trữ đối tượng MinIO S3.",
    category: "Nền tảng doanh nghiệp",
    status: "Đang vận hành",
    domain: "demo.kiyo.vn",
    liveUrl: "https://demo.kiyo.vn",
    image: "/showcase/kiyo-core-studio.jpg",
    imageAlt: "Không gian kiến trúc nền tảng doanh nghiệp KIYO ERP và Postline",
    imageCaption: "Cổng dùng thử ERP cô lập theo phiên trình duyệt tại demo.kiyo.vn",
    tone: "light",
    summary:
      "Tổ hợp nền tảng doanh nghiệp và hạ tầng dữ liệu: cổng dùng thử ERP cấp phát không gian độc lập cho từng trình duyệt đi cùng cụm truyền phát WebRTC MediaMTX, lưu trữ MinIO S3, ClickHouse và OpenSearch.",
    architectureOverview:
      "Sandbox Gateway khởi tạo phiên ERP tách biệt theo trình duyệt với đầy đủ phân hệ Kế toán, Nhân sự, Kho, CRM; phía dưới là hạ tầng ClickHouse, OpenSearch, MinIO và MediaMTX.",
    specs: [
      { label: "Cô lập phiên", value: "Per-Browser Sandbox" },
      { label: "Media & Kho", value: "MediaMTX & MinIO S3" },
      { label: "Dữ liệu lớn", value: "ClickHouse & OpenSearch" },
    ],
    subsystems: [
      {
        name: "ERP Sandbox Gateway",
        layer: "Cấp phát tự động",
        detail: "Tách biệt dữ liệu dùng thử theo từng trình duyệt và khôi phục tức thì.",
      },
      {
        name: "Postline Media & Analytics",
        layer: "Dữ liệu & Media",
        detail: "Streaming WebRTC độ trễ thấp, lưu trữ S3 và tìm kiếm OpenSearch.",
      },
    ],
    challenges: [
      {
        problem: "Môi trường demo ERP dùng chung dễ bị phá hỏng dữ liệu khi nhiều doanh nghiệp cùng thử.",
        solution: "Cấp phát không gian cô lập hoàn toàn theo từng phiên trình duyệt.",
      },
    ],
    techStack: ["Sandbox Gateway", "MediaMTX", "MinIO S3", "ClickHouse", "OpenSearch"],
  },
  {
    slug: "kiyo-identity",
    name: "KIYO Identity & Mail",
    shortPitch: "Định danh tập trung đa cổng SSO và hạ tầng Email doanh nghiệp tự chủ hoàn toàn.",
    tagline:
      "Hệ thống định danh tập trung đa cổng (Auth, Account, Console, Admin) và hạ tầng Email doanh nghiệp tự chủ hoàn toàn.",
    category: "Nền tảng doanh nghiệp",
    status: "Hạ tầng lõi",
    image: "/showcase/edgecloud-hardware.jpg",
    imageAlt: "Hạ tầng định danh tập trung KIYO Identity và Email tự chủ",
    imageCaption: "Lớp định danh SSO và thư tín tự chủ của hệ sinh thái KIYO",
    tone: "light",
    summary:
      "Xương sống định danh và truyền thông của toàn hệ sinh thái KIYO: thống nhất xác thực và phân quyền trên nhiều cổng dịch vụ, song hành cùng hệ thống Email tự chủ có bộ lọc Rspamd và giao diện Webmail Next.js.",
    architectureOverview:
      "Bốn bề mặt định danh (Auth, Account, Console, Admin) kết nối lõi SSO tập trung, đi cùng hạ tầng SMTP/IMAP tự vận hành và Webmail tốc độ cao.",
    specs: [
      { label: "Định danh", value: "Auth, Account, Console, Admin" },
      { label: "Thư tín", value: "SMTP/IMAP, Rspamd, Next.js" },
      { label: "Chủ quyền", value: "100% tự vận hành" },
    ],
    subsystems: [
      {
        name: "Centralized SSO Authority",
        layer: "Định danh",
        detail: "Đồng bộ phiên đăng nhập và thu hồi quyền tập trung xuyên suốt hệ sinh thái.",
      },
      {
        name: "Enterprise Mail Suite",
        layer: "Thư tín",
        detail: "Webmail Next.js kết nối trực tiếp Mail API và lớp lọc chống spam Rspamd.",
      },
    ],
    challenges: [
      {
        problem: "Tài khoản rời rạc theo từng sản phẩm gây bất tiện và tăng bề mặt tấn công.",
        solution: "Hợp nhất xác thực về lõi KIYO Identity với kiến trúc tách lớp chặt chẽ.",
      },
    ],
    techStack: ["Next.js 16", "Node.js", "OAuth2 / OIDC", "Rspamd", "SMTP / IMAP"],
  },
];

export function getProductBySlug(slug: string): EcosystemProduct | undefined {
  return ECOSYSTEM_PRODUCTS.find((item) => item.slug === slug);
}
