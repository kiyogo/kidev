export interface KiyoDevProduct {
  sku: string;
  slug: string;
  name: string;
  category: "website" | "software" | "integration" | "operations";
  categoryLabel: string;
  priceVnd: number;
  unit: string;
  vatNote: string;
  deliveryTime: string;
  summary: string;
  deliverables: string[];
  image: string;
}

export const KIYODEV_CATALOG: KiyoDevProduct[] = [
  {
    sku: "KD-WEB-CORP",
    slug: "thiet-ke-website-doanh-nghiep",
    name: "Website Doanh nghiệp & TMĐT Chuẩn Nghị định 248",
    category: "website",
    categoryLabel: "Website & TMĐT",
    priceVnd: 6500000,
    unit: "trọn gói",
    vatNote: "Chưa bao gồm thuế GTGT 8%–10% theo quy định",
    deliveryTime: "07–14 ngày làm việc",
    summary:
      "Thiết kế website doanh nghiệp tích hợp danh mục sản phẩm, giỏ hàng đặt mua trực tuyến, chuẩn SEO và đầy đủ trang chính sách pháp lý.",
    deliverables: [
      "Giao diện thiết kế riêng chuẩn di động & máy tính",
      "Danh mục sản phẩm, giỏ hàng & biểu mẫu đặt hàng trực tuyến",
      "Bộ trang pháp lý NĐ 248/2026 & cấu hình HTTPS/SEO",
      "Bàn giao toàn bộ mã nguồn & bảo hành kỹ thuật 12 tháng",
    ],
    image: "/showcase/kipay-studio.jpg",
  },
  {
    sku: "KD-WEB-SHOP",
    slug: "nen-tang-ban-hang-truc-tuyen",
    name: "Nền tảng Bán hàng Trực tuyến (Giỏ hàng & VietQR)",
    category: "website",
    categoryLabel: "Website & TMĐT",
    priceVnd: 14900000,
    unit: "trọn gói",
    vatNote: "Chưa bao gồm thuế GTGT 8%–10% theo quy định",
    deliveryTime: "14–21 ngày làm việc",
    summary:
      "Hệ thống thương mại điện tử trực tiếp hoàn chỉnh với quản lý kho SKU, giỏ hàng, thanh toán chuyển khoản VietQR tự động và trang quản trị đơn hàng.",
    deliverables: [
      "Trang khách hàng, giỏ hàng, theo dõi đơn & lịch sử mua hàng",
      "Tích hợp thanh toán chuyển khoản VietQR NAPAS 247 tự động",
      "Trang quản trị sản phẩm, đơn hàng, khách hàng & báo cáo doanh thu",
      "Hỗ trợ triển khai máy chủ & xuất hóa đơn điện tử",
    ],
    image: "/showcase/hero-monolith.jpg",
  },
  {
    sku: "KD-APP-SYS",
    slug: "phat-trien-he-thong-web-app",
    name: "Hệ thống Web App & Phần mềm Quản trị Doanh nghiệp",
    category: "software",
    categoryLabel: "Phần mềm lõi",
    priceVnd: 25000000,
    unit: "từ / dự án",
    vatNote: "Áp dụng quy định thuế GTGT đối với sản xuất phần mềm",
    deliveryTime: "20–45 ngày làm việc",
    summary:
      "Thiết kế và lập trình phần mềm quản trị nội bộ, ERP/CRM, cổng khách hàng B2B với phân quyền RBAC, nhật ký kiểm toán và cơ sở dữ liệu PostgreSQL.",
    deliverables: [
      "Kiến trúc Next.js / NestJS / Rust & PostgreSQL tối ưu tải cao",
      "Phân quyền RBAC đa vai trò, xác thực bảo mật & Audit Log",
      "Bộ API chuẩn hóa REST/WebSocket & tài liệu kỹ thuật đầy đủ",
      "Nghiệm thu theo từng sprint & bàn giao tài liệu vận hành",
    ],
    image: "/showcase/amdrive-silicon.jpg",
  },
  {
    sku: "KD-API-PAY",
    slug: "tich-hop-vietqr-webhook-hoa-don",
    name: "Gói Tích hợp VietQR, Webhook Đối soát & Hóa đơn điện tử",
    category: "integration",
    categoryLabel: "Tích hợp API",
    priceVnd: 4500000,
    unit: "trọn gói",
    vatNote: "Chưa bao gồm thuế GTGT 8%–10% theo quy định",
    deliveryTime: "03–07 ngày làm việc",
    summary:
      "Tích hợp luồng sinh mã VietQR động, xác thực chữ ký Webhook HMAC-SHA256 và kết nối phát hành hóa đơn điện tử vào website hoặc ERP hiện có.",
    deliverables: [
      "Tích hợp sinh mã VietQR động gắn mã đơn hàng tự động",
      "Xác thực Webhook HMAC-SHA256 chống giả mạo giao dịch",
      "Kết nối API phát hành hóa đơn điện tử theo NĐ 123 & NĐ 70",
      "Kiểm thử thực tế & hướng dẫn vận hành cho bộ phận kế toán",
    ],
    image: "/showcase/kipay-studio.jpg",
  },
  {
    sku: "KD-SEC-EDGE",
    slug: "bao-mat-tang-bien-chong-ddos",
    name: "Gói Bảo mật Tầng biên, Chống DDoS & Kiểm thử Hệ thống",
    category: "integration",
    categoryLabel: "Bảo mật & Hạ tầng",
    priceVnd: 5900000,
    unit: "trọn gói",
    vatNote: "Đã bao gồm thuế GTGT theo quy định hiện hành",
    deliveryTime: "05–10 ngày làm việc",
    summary:
      "Rà soát lỗ hổng bảo mật web/API, triển khai tường lửa ứng dụng tầng biên, giới hạn tốc độ truy cập và gia cố hạ tầng Linux/Nginx.",
    deliverables: [
      "Đánh giá bảo mật OWASP Top 10, xác thực & phân quyền",
      "Triển khai lọc L7 flood, rate limiting & gia cố TLS/Nginx",
      "Thiết lập cảnh báo xâm nhập & sao lưu tự động mã hóa",
      "Báo cáo kỹ thuật chi tiết & xác nhận khắc phục lỗ hổng",
    ],
    image: "/showcase/edgecloud-hardware.jpg",
  },
  {
    sku: "KD-OPS-SLA",
    slug: "bao-tri-ky-thuat-van-hanh-sla",
    name: "Gói Bảo trì Kỹ thuật & Giám sát Hệ thống 24/7 (SLA)",
    category: "operations",
    categoryLabel: "Vận hành SLA",
    priceVnd: 3500000,
    unit: "/ tháng",
    vatNote: "Đã bao gồm thuế GTGT theo quy định hiện hành",
    deliveryTime: "Kích hoạt trong 24 giờ sau xác nhận đơn",
    summary:
      "Giám sát uptime 24/7, sao lưu cơ sở dữ liệu định kỳ, cập nhật bản vá bảo mật và hỗ trợ kỹ sư trực tuyến xử lý sự cố theo cam kết SLA.",
    deliverables: [
      "Giám sát dịch vụ 24/7 & phản hồi sự cố trong tối đa 01 giờ",
      "Cập nhật bản vá hệ điều hành, runtime & chứng chỉ SSL",
      "Sao lưu tự động hằng ngày & diễn tập khôi phục định kỳ",
      "Báo cáo hiệu năng & độ ổn định hệ thống hàng tháng",
    ],
    image: "/showcase/edgecloud-hardware.jpg",
  },
];

export function formatVnd(amount: number): string {
  return `${amount.toLocaleString("vi-VN")} ₫`;
}

export function findCatalogProduct(skuOrSlug: string): KiyoDevProduct | undefined {
  const q = skuOrSlug.trim().toLowerCase();
  return KIYODEV_CATALOG.find(
    (p) => p.sku.toLowerCase() === q || p.slug.toLowerCase() === q
  );
}
