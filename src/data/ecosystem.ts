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
  tagline: string;
  category: EcosystemCategory;
  status: "Đang vận hành" | "Nghiên cứu R&D" | "Hạ tầng lõi";
  domain?: string;
  liveUrl?: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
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
    tagline:
      "Driver GPU AMD Polaris viết bằng #![no_std] Rust và trình biên dịch PTX sang AMDGCN tương thích CUDA ABI.",
    category: "Hệ thống & R&D",
    status: "Nghiên cứu R&D",
    image: "/showcase/amdrive-silicon.jpg",
    imageAlt: "Bảng mạch GPU AMD kiến trúc Polaris và tản nhiệt nhôm trong phòng lab phần cứng",
    imageCaption: "Nghiên cứu phần cứng AMD Polaris (gfx803, GCN 4.0) trên Linux x86_64",
    summary:
      "Dự án kỹ thuật hệ thống tầng thấp viết hoàn toàn bằng Rust hướng tới GPU AMD Radeon RX 590 / Polaris (gfx803, GCN 4.0) trên Linux x86_64: tự chủ từ lớp HAL phần cứng, quản lý bộ nhớ ảo GPU mạnh kiểu đến đường ống biên dịch PTX sang LLVM IR và AMDGCN.",
    architectureOverview:
      "Thay vì phụ thuộc vào các stack đóng hoặc bản ROCm đã ngừng hỗ trợ kiến trúc Polaris, amdrive tách bạch lõi #![no_std] HAL quản lý bộ nhớ mạnh kiểu (HostAddr, GpuVa, PhysAddr, BufferHandle), trình biên dịch PTX trực tiếp sang mã máy amdgcn-amd-amdhsa, cùng lớp tương thích libcuda.so.1 và libcudart.so được đối chiếu từng byte bằng SHA-256 trên phần cứng thật.",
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
          "Định kiểu nghiêm ngặt không gian địa chỉ HostAddr, GpuVa, PhysAddr và quản lý vòng đời BufferHandle an toàn bộ nhớ ngay từ lúc biên dịch.",
      },
      {
        name: "Đường ống PTX sang LLVM IR và AMDGCN",
        layer: "Trình biên dịch",
        detail:
          "Biên dịch trực tiếp kernel PTX sang tập lệnh GPU AMD bản địa không cần tầng trung gian ZLUDA.",
      },
      {
        name: "Lớp tương thích CUDA ABI",
        layer: "Tương thích ứng dụng",
        detail:
          "Cung cấp bề mặt ABI minh bạch cho libcuda.so.1 và libcudart.so đi kèm ma trận kiểm thử tự động.",
      },
      {
        name: "Bộ đối chiếu vi sai chuẩn vàng",
        layer: "Kiểm định thực nghiệm",
        detail:
          "Ghi lại kết quả tham chiếu bất biến trên RX 590 thực tế và đối chiếu sai lệch từng byte lẫn sai số dấu phẩy động (ULP, NaN, Inf).",
      },
    ],
    challenges: [
      {
        problem:
          "Các dòng GPU AMD GCN 4.0 bị loại khỏi chuỗi hỗ trợ chính thức của những stack tính toán mới dù phần cứng vẫn còn giá trị tính toán thực tế.",
        solution:
          "Xây dựng đường ống biên dịch độc lập từ PTX sang LLVM IR rồi xuất mã máy gfx803 trực tiếp, loại bỏ phụ thuộc vào runtime độc quyền.",
      },
      {
        problem:
          "Sai sót ở tầng driver GPU rất khó phát hiện và có thể gây sai lệch số liệu âm thầm trong tính toán song song.",
        solution:
          "Áp dụng kỷ luật kiểm chứng bằng chứng thực tế: mọi phân hệ chỉ được xác nhận khi vượt qua đối chiếu SHA-256 và dung sai ULP trên GPU thật.",
      },
    ],
    techStack: [
      "Rust (#![no_std])",
      "LLVM IR",
      "AMDGCN / GCN 4.0",
      "PTX ISA",
      "Linux x86_64",
      "CUDA ABI",
    ],
  },
  {
    slug: "kipay",
    name: "KiPay",
    tagline:
      "Nền tảng thanh toán chuẩn VietQR và NAPAS 247 đưa tiền về thẳng tài khoản ngân hàng kèm đối soát webhook tự động.",
    category: "Tài chính",
    status: "Đang vận hành",
    domain: "kipay.vn",
    liveUrl: "https://kipay.vn",
    image: "/showcase/kipay.png",
    imageAlt: "Giao diện vận hành thực tế của nền tảng thanh toán KiPay tại kipay.vn",
    imageCaption: "Ảnh chụp giao diện thực tế từ https://kipay.vn",
    summary:
      "Hạ tầng thanh toán mã QR thế hệ mới cho cửa hàng, SaaS và doanh nghiệp Việt Nam: dòng tiền chuyển thẳng vào tài khoản ngân hàng không qua ví giữ hộ, danh bạ chuẩn hóa 78 ngân hàng cùng mã BIN/SWIFT và đối soát webhook có chữ ký số.",
    architectureOverview:
      "KiPay chuẩn hóa toàn bộ vòng đời thanh toán QR: khởi tạo chuỗi TLV đúng đặc tả EMVCo kèm checksum CRC-16/CCITT-FALSE, cung cấp 78 trang tra cứu ngân hàng từ dữ liệu chuẩn hóa và xác thực chữ ký HMAC cho mọi sự kiện webhook gửi về hệ thống thương mại điện tử.",
    specs: [
      { label: "Chuẩn giao thức", value: "VietQR, NAPAS 247, EMVCo" },
      { label: "Độ phủ", value: "78 ngân hàng Việt Nam" },
      { label: "Đối soát", value: "Webhook ký số thời gian thực" },
    ],
    subsystems: [
      {
        name: "Động cơ EMVCo & VietQR",
        layer: "Giao thức thanh toán",
        detail:
          "Khởi tạo và kiểm định chuỗi dữ liệu TLV chuẩn EMVCo QR kèm checksum CRC-16/CCITT-FALSE tương thích mọi ứng dụng ngân hàng.",
      },
      {
        name: "Danh bạ 78 ngân hàng Việt Nam",
        layer: "Dữ liệu chuẩn hóa",
        detail:
          "Tra cứu mã BIN 6 số, mã SWIFT, logo chính thức và xem trước mã VietQR cho từng ngân hàng trong mạng lưới NAPAS.",
      },
      {
        name: "Hệ thống Webhook đối soát",
        layer: "Tích hợp lập trình viên",
        detail:
          "Gửi thông báo biến động giao dịch về backend đối tác kèm chữ ký mật mã chống giả mạo và xác nhận đơn hàng tức thời.",
      },
    ],
    challenges: [
      {
        problem:
          "Doanh nghiệp vừa và nhỏ thường phải chọn giữa ví trung gian giữ tiền hoặc kiểm tra chuyển khoản thủ công dễ nhầm lẫn.",
        solution:
          "Thiết kế luồng tiền đi thẳng về tài khoản ngân hàng của người bán kết hợp đối soát webhook có chữ ký số tự động hóa hoàn toàn khâu xác nhận đơn.",
      },
    ],
    techStack: ["VietQR / EMVCo", "NAPAS 247", "TypeScript", "React", "HMAC Webhook"],
  },
  {
    slug: "kishop",
    name: "Kishop",
    tagline:
      "Sàn giao dịch sản phẩm số kiến trúc đa cổng: 5 ứng dụng Next.js 16, NestJS 11, WebCrypto E2EE và ứng dụng Android Kotlin.",
    category: "Thương mại số",
    status: "Đang vận hành",
    domain: "shop.kiyo.vn",
    liveUrl: "https://shop.kiyo.vn",
    image: "/showcase/kishop.png",
    imageAlt: "Giao diện sàn giao dịch sản phẩm số Kishop đang vận hành tại shop.kiyo.vn",
    imageCaption: "Ảnh chụp giao diện thực tế từ https://shop.kiyo.vn",
    summary:
      "Hệ sinh thái thương mại sản phẩm số quy mô lớn chia tách 5 phân hệ độc lập (Storefront, Seller, Admin, Support, API) đi kèm ứng dụng Android Kotlin Jetpack Compose, trò chuyện mã hóa đầu cuối WebCrypto E2EE và động cơ đánh giá rủi ro thời gian thực.",
    architectureOverview:
      "Kishop vận hành theo kiến trúc monorepo phân tách chặt theo vai trò RBAC: bốn cổng web Next.js 16 giao tiếp thống nhất với NestJS 11 API, Prisma, PostgreSQL/MySQL, Redis và Socket.IO. Tin nhắn nhạy cảm được mã hóa E2EE trực tiếp trên trình duyệt để cơ sở dữ liệu máy chủ không bao giờ nắm giữ văn bản gốc.",
    specs: [
      { label: "Kiến trúc", value: "5 cổng Web + API + Android" },
      { label: "Mã hóa", value: "WebCrypto E2EE không plaintext" },
      { label: "Phòng vệ", value: "Risk Engine & Dual-Layer SSO" },
    ],
    subsystems: [
      {
        name: "Hệ 4 cổng Web chuyên biệt",
        layer: "Tầng giao diện",
        detail:
          "Tách biệt Storefront, Seller Portal, Admin Telemetry và Support Center với Dual-Layer SSO đồng bộ phiên đăng nhập.",
      },
      {
        name: "NestJS Core & Risk Engine",
        layer: "API & Chống gian lận",
        detail:
          "Bảo vệ các đường dẫn trọng yếu (đăng nhập, thanh toán, đơn hàng, tin nhắn) bằng RiskActionGuard, chữ ký WebCrypto và giới hạn tần suất.",
      },
      {
        name: "Trò chuyện WebCrypto E2EE",
        layer: "Mật mã học phía client",
        detail:
          "Khóa phiên được dẫn xuất và giải mã hoàn toàn ở thiết bị người dùng; backend chỉ chuyển tiếp và lưu bản mã đã xác thực.",
      },
      {
        name: "Ứng dụng Android Native",
        layer: "Di động",
        detail:
          "Xây dựng bằng Kotlin và Jetpack Compose tối ưu luồng mua sắm, nhận thông báo đơn hàng và thao tác nhanh trên điện thoại.",
      },
    ],
    challenges: [
      {
        problem:
          "Sàn sản phẩm số đối mặt rủi ro gian lận cao, tranh chấp đơn hàng và yêu cầu bảo vệ dữ liệu trao đổi cực kỳ khắt khe.",
        solution:
          "Tích hợp Risk Engine đa tín hiệu ngay tại tầng guard, kết hợp mã hóa E2EE đầu cuối và cô lập hoàn toàn không gian vận hành giữa người mua, người bán và quản trị.",
      },
    ],
    techStack: [
      "Next.js 16",
      "React 19",
      "NestJS 11",
      "Prisma ORM",
      "Redis",
      "Socket.IO",
      "WebCrypto E2EE",
      "Kotlin Compose",
    ],
  },
  {
    slug: "edgecloud",
    name: "EdgeCloud & KiyoShield",
    tagline:
      "Tường lửa ứng dụng Rust chạy ở tầng biên, bộ giám sát L7 Flood và thử thách mật mã ALTCHA Proof-of-Work.",
    category: "Bảo mật biên",
    status: "Hạ tầng lõi",
    image: "/showcase/edgecloud-hardware.jpg",
    imageAlt: "Cụm máy chủ vật lý và dây cáp quang tầng biên của hạ tầng EdgeCloud",
    imageCaption: "Hạ tầng phòng vệ tầng biên bảo vệ cụm dịch vụ web của hệ sinh thái KIYO",
    summary:
      "Tuyến phòng thủ tầng biên tự phát triển bằng Rust chạy dạng sidecar tốc độ cao bảo vệ toàn bộ cụm dịch vụ web của KIYO trước lưu lượng bot tự động, tấn công L7 flood và các truy vấn lạm dụng tài nguyên.",
    architectureOverview:
      "EdgeCloud đứng trước tầng ứng dụng như bộ lọc độ trễ thấp. Khi phối hợp cùng KiyoShield L7 Flood Watcher giám sát luồng truy cập Nginx theo thời gian thực, hệ thống phân loại hành vi bất thường, kích hoạt thử thách ALTCHA Proof-of-Work không làm phiền người dùng và cô lập nguồn tấn công trước khi chạm vào backend.",
    specs: [
      { label: "Lõi xử lý", value: "Rust Sidecar bản địa" },
      { label: "Cơ chế chống bot", value: "ALTCHA PoW & Rate Limit" },
      { label: "Phạm vi bảo vệ", value: "L7 WAF & Flood Watcher" },
    ],
    subsystems: [
      {
        name: "EdgeCloud Rust Sidecar",
        layer: "Proxy tầng biên",
        detail:
          "Kiểm tra giới hạn tần suất theo IP/route và xác thực thông điệp Proof-of-Work với chi phí CPU tối thiểu.",
      },
      {
        name: "KiyoShield L7 Flood Watcher",
        layer: "Giám sát thời gian thực",
        detail:
          "Phát hiện bất thường lưu lượng HTTP ngay tại tầng Nginx và kích hoạt quy tắc chặn tức thì không gây gián đoạn dịch vụ.",
      },
      {
        name: "Cổng ALTCHA Proof-of-Work",
        layer: "Ngăn chặn botnet",
        detail:
          "Thay thế CAPTCHA chọn ảnh phiền toái bằng bài toán hàm băm mật mã nhẹ cho người dùng thật nhưng tốn kém chi phí với botnet.",
      },
    ],
    challenges: [
      {
        problem:
          "Lưu lượng bot L7 và tấn công vét cạn endpoint dễ làm nghẽn tiến trình ứng dụng và đẩy tải CPU máy chủ tăng đột biến.",
        solution:
          "Tách toàn bộ logic lọc tốc độ và xác thực PoW ra tiến trình Rust độc lập ở tầng biên để loại bỏ lưu lượng rác trước khi vào backend.",
      },
    ],
    techStack: ["Rust", "Nginx", "ALTCHA PoW", "Linux systemd", "L7 Telemetry"],
  },
  {
    slug: "kiyomc",
    name: "KiyoMC Cloud & MinePanel",
    tagline:
      "Hạ tầng Game Cloud NVMe Gen4, Edge Router độc lập, Rust Neth Wake Lobby và hệ thống quản trị đa máy chủ MinePanel.",
    category: "Hạ tầng Cloud",
    status: "Đang vận hành",
    domain: "kiyomc.com",
    liveUrl: "https://kiyomc.com",
    image: "/showcase/kiyomc.png",
    imageAlt: "Giao diện nền tảng KiyoMC Cloud đang vận hành tại kiyomc.com",
    imageCaption: "Ảnh chụp giao diện thực tế từ https://kiyomc.com",
    summary:
      "Hệ sinh thái hạ tầng máy chủ trò chơi hiệu năng cao tích hợp trọn bộ phần mềm do KIYODEV tự phát triển: cổng web Next.js 16, bộ định tuyến hostname TCP/UDP độc lập, hệ thống Wake-on-Demand viết bằng Rust và bảng điều khiển đa node MinePanel.",
    architectureOverview:
      "Thay vì phụ thuộc phần mềm điều khiển có sẵn, KIYODEV xây dựng toàn bộ tầng điều phối mạng: mc-edge-router phân tuyến trực tiếp theo hostname trên cổng 25565, kmc-wake-lobby (TCP/UDP) kết hợp backend Rust Neth giúp đánh thức máy chủ theo nhu cầu sử dụng thực tế, và MinePanel API điều khiển cụm đa máy chủ thống nhất.",
    specs: [
      { label: "Định tuyến biên", value: "TCP/UDP Hostname Router" },
      { label: "Đánh thức theo tải", value: "Rust Neth Void Lobby" },
      { label: "Điều khiển", value: "MinePanel & Next.js 16" },
    ],
    subsystems: [
      {
        name: "Standalone Hostname Edge Router",
        layer: "Tầng mạng biên",
        detail:
          "Định tuyến lưu lượng đa khách hàng qua cổng biên chuẩn với độ trễ thấp và chuyển tiếp tương thích Velocity.",
      },
      {
        name: "Unified Free Wake Lobby (Rust)",
        layer: "Điều phối tài nguyên",
        detail:
          "Hợp nhất kết nối PC TCP và PE UDP vào hàng chờ siêu nhẹ viết bằng Rust để đánh thức máy chủ ngay khi có người chơi kết nối.",
      },
      {
        name: "MinePanel Multi-Server API",
        layer: "Tầng quản trị",
        detail:
          "Quản trị cụm máy chủ phân tán, cấp phát cổng proxy và giám sát phần cứng NVMe Gen4 tập trung.",
      },
    ],
    challenges: [
      {
        problem:
          "Duy trì hàng loạt máy chủ trò chơi chạy liên tục gây lãng phí RAM và CPU lớn trong khi người chơi cần kết nối ngay lập tức.",
        solution:
          "Xây dựng bộ đôi Wake Lobby và Rust Void Backend siêu nhẹ, giữ phiên kết nối mượt mà trong vài giây khởi động máy chủ thực.",
      },
    ],
    techStack: [
      "Next.js 16",
      "Rust",
      "Velocity Proxy",
      "PostgreSQL 18",
      "MySQL",
      "NVMe Gen4 Bare-Metal",
    ],
  },
  {
    slug: "kiyo-erp",
    name: "KIYO ERP Sandbox & Postline",
    tagline:
      "Cổng dùng thử ERP cô lập theo từng trình duyệt, cụm truyền phát WebRTC MediaMTX và lưu trữ đối tượng MinIO S3.",
    category: "Nền tảng doanh nghiệp",
    status: "Đang vận hành",
    domain: "demo.kiyo.vn",
    liveUrl: "https://demo.kiyo.vn",
    image: "/showcase/demo-erp.png",
    imageAlt: "Cổng dùng thử phần mềm ERP cô lập KIYO tại demo.kiyo.vn",
    imageCaption: "Ảnh chụp cổng dùng thử thực tế từ https://demo.kiyo.vn",
    summary:
      "Tổ hợp nền tảng doanh nghiệp và hạ tầng dữ liệu media: từ trung tâm trải nghiệm ERP cấp phát không gian dữ liệu mẫu độc lập cho từng trình duyệt đến cụm Postline xử lý video WebRTC/RTSP và lưu trữ đối tượng tương thích S3.",
    architectureOverview:
      "KIYO ERP Sandbox Gateway tự động tạo môi trường thử nghiệm cô lập theo phiên trình duyệt với bộ dữ liệu doanh nghiệp đầy đủ (Tài chính Kế toán chuẩn TT99/2025, Nhân sự, Kho, CRM, Văn bản). Nền tảng dữ liệu phía dưới gồm ClickHouse cho phân tích thời gian thực, OpenSearch cho tìm kiếm toàn văn, MinIO cho lưu trữ đối tượng và MediaMTX cho streaming độ trễ thấp.",
    specs: [
      { label: "Cô lập phiên", value: "Per-Browser Sandbox Gateway" },
      { label: "Media & Lưu trữ", value: "MediaMTX WebRTC & MinIO" },
      { label: "Phân tích dữ liệu", value: "ClickHouse & OpenSearch" },
    ],
    subsystems: [
      {
        name: "Per-Browser ERP Sandbox Gateway",
        layer: "Cấp phát môi trường",
        detail:
          "Cấp phát không gian ERP độc lập cho từng người dùng thử nghiệm, tự động dọn sạch dữ liệu khi kết thúc phiên.",
      },
      {
        name: "Postline Media & Object Cluster",
        layer: "Media thời gian thực",
        detail:
          "Truyền tải WebRTC/RTSP độ trễ thấp qua MediaMTX kết hợp lưu trữ phân tán chuẩn S3 trên MinIO.",
      },
      {
        name: "Lõi tìm kiếm & phân tích",
        layer: "Hạ tầng dữ liệu",
        detail:
          "Đánh chỉ mục tìm kiếm tức thì bằng OpenSearch và tổng hợp dữ liệu quy mô lớn trên ClickHouse.",
      },
    ],
    challenges: [
      {
        problem:
          "Môi trường demo ERP dùng chung thường nhanh chóng bị xáo trộn hoặc xóa hỏng dữ liệu khi nhiều doanh nghiệp cùng thử nghiệm.",
        solution:
          "Xây dựng Sandbox Gateway tách riêng hoàn toàn dữ liệu theo từng phiên trình duyệt kèm khả năng khôi phục tức thì.",
      },
    ],
    techStack: [
      "Sandbox Gateway",
      "MediaMTX (WebRTC)",
      "MinIO (S3)",
      "ClickHouse",
      "OpenSearch",
      "Docker",
    ],
  },
  {
    slug: "kiyo-identity",
    name: "KIYO Identity (SSO) & Mail Suite",
    tagline:
      "Hệ thống định danh tập trung đa cổng (Auth, Account, Console, Admin) và hạ tầng Email doanh nghiệp tự chủ hoàn toàn.",
    category: "Nền tảng doanh nghiệp",
    status: "Hạ tầng lõi",
    image: "/showcase/edgecloud-hardware.jpg",
    imageAlt: "Hạ tầng máy chủ định danh tập trung và email tự chủ của KIYO",
    imageCaption: "Xương sống định danh và truyền thông tự chủ của toàn hệ sinh thái KIYO",
    summary:
      "Lớp xương sống định danh và thư tín nội bộ của toàn hệ sinh thái KIYO: thống nhất phiên đăng nhập và phân quyền tài khoản giữa nhiều dịch vụ web, đồng thời tự vận hành máy chủ email doanh nghiệp kèm lớp lọc chống spam Rspamd.",
    architectureOverview:
      "KIYO Identity phân tách rõ bốn bề mặt nghiệp vụ (sso-auth, sso-account, sso-console, sso-admin) kết nối qua sso-backend tập trung. Cụm KIYO Mail kết hợp MTA/IMAP, bộ lọc Rspamd và giao diện Webmail Next.js tốc độ cao giúp tổ chức toàn quyền kiểm soát dữ liệu thư tín.",
    specs: [
      { label: "Bề mặt định danh", value: "Auth, Account, Console, Admin" },
      { label: "Hệ thống thư", value: "SMTP/IMAP, Rspamd, Next.js" },
      { label: "Chủ quyền dữ liệu", value: "100% tự vận hành" },
    ],
    subsystems: [
      {
        name: "Centralized SSO Authority",
        layer: "Nhà cung cấp định danh",
        detail:
          "Cấp phát, kiểm soát và thu hồi phiên đăng nhập đồng bộ xuyên suốt các ứng dụng trong hệ sinh thái KIYO.",
      },
      {
        name: "Enterprise Mail API & Webmail",
        layer: "Truyền thông doanh nghiệp",
        detail:
          "Webmail viết trên Next.js kết nối trực tiếp Mail API và bộ lọc thư rác Rspamd chuyên sâu.",
      },
    ],
    challenges: [
      {
        problem:
          "Tài khoản phân mảnh theo từng sản phẩm làm giảm trải nghiệm và tăng bề mặt rủi ro khi quản trị phân quyền.",
        solution:
          "Hợp nhất toàn bộ xác thực và kiểm soát phiên về một lõi KIYO Identity có kiến trúc tách lớp chặt chẽ.",
      },
    ],
    techStack: ["Next.js 16", "Node.js", "OAuth2 / OIDC", "Rspamd", "SMTP / IMAP"],
  },
];

export function getProductBySlug(slug: string): EcosystemProduct | undefined {
  return ECOSYSTEM_PRODUCTS.find((item) => item.slug === slug);
}
