export interface CompanyLegalInfo {
  name: string;
  taxCode: string;
  registrationNo: string;
  firstIssuedDate: string;
  firstAmendmentDate: string;
  issuer: string;
  legalRep: string;
  legalRepTitle: string;
  address: string;
  phone: string;
  email: string;
  platformDomain: string;
  websiteUrl: string;
  chatUrl: string;
  effectiveDate: string;
}

export const KIYOVN_COMPANY_INFO: CompanyLegalInfo = {
  name: "CÔNG TY CỔ PHẦN KIYOVN",
  taxCode: "5901249295",
  registrationNo: "5901249295",
  firstIssuedDate: "01/04/2026",
  firstAmendmentDate: "19/08/2026",
  issuer: "Phòng Doanh nghiệp và Kinh tế tập thể – Sở Tài chính tỉnh Gia Lai",
  legalRep: "Bà Mai Thị Hoa",
  legalRepTitle: "Chủ tịch Hội đồng quản trị kiêm Tổng Giám đốc",
  address: "Thôn 1, Phường Pleiku, Tỉnh Gia Lai, Việt Nam",
  phone: "0369575506",
  email: "contact@kiyovn.com",
  platformDomain: "kiyodev.com",
  websiteUrl: "https://kiyodev.com",
  chatUrl: "https://chat.kiyo.vn",
  effectiveDate: "02/01/2027",
};

export interface ServicePackage {
  code: string;
  name: string;
  priceVnd: string;
  unit: string;
  vatNote: string;
  deliveryTime: string;
  summary: string;
}

export const KIYODEV_SERVICE_PACKAGES: ServicePackage[] = [
  {
    code: "KD-WEB-STD",
    name: "Thiết kế Website doanh nghiệp & Thương hiệu",
    priceVnd: "6.500.000 ₫",
    unit: "trọn gói",
    vatNote: "Chưa bao gồm thuế GTGT 8%–10% theo quy định hiện hành",
    deliveryTime: "07–14 ngày làm việc",
    summary:
      "Thiết kế giao diện chuẩn thương hiệu, tối ưu SEO, tương thích di động, tích hợp biểu mẫu đặt hàng/liên hệ và bàn giao mã nguồn.",
  },
  {
    code: "KD-SYS-APP",
    name: "Phát triển Phần mềm Web App & Hệ thống quản trị",
    priceVnd: "25.000.000 ₫",
    unit: "từ / dự án",
    vatNote: "Chưa bao gồm thuế GTGT 8%–10%; báo giá chính xác theo tài liệu yêu cầu kỹ thuật",
    deliveryTime: "20–45 ngày làm việc",
    summary:
      "Xây dựng hệ thống đặt hàng trực tuyến, cổng khách hàng, quản trị dữ liệu, phân quyền RBAC và API kết nối theo yêu cầu.",
  },
  {
    code: "KD-OPS-SLA",
    name: "Bảo trì kỹ thuật, Tối ưu hiệu năng & Hỗ trợ vận hành",
    priceVnd: "3.500.000 ₫",
    unit: "/ tháng",
    vatNote: "Đã bao gồm thuế GTGT theo quy định hiện hành",
    deliveryTime: "Kích hoạt trong 24 giờ sau xác nhận đơn",
    summary:
      "Giám sát hệ thống 24/7, cập nhật bản vá bảo mật, sao lưu dữ liệu định kỳ và hỗ trợ kỹ thuật trực tuyến theo cam kết SLA.",
  },
];

export interface PolicySection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  afterParagraphs?: string[];
}

export interface PolicyDocument {
  slug: string;
  href: string;
  shortTitle: string;
  title: string;
  legalBasis: string;
  summary: string;
  sections: PolicySection[];
}

export const FOOTER_POLICY_LINKS = [
  { label: "Chính sách bảo mật", href: "/privacy" },
  { label: "Điều kiện hoạt động", href: "/terms" },
  { label: "Giải quyết khiếu nại", href: "/policies/complaints" },
  { label: "Chính sách giá", href: "/policies/pricing" },
  { label: "Điều kiện cung cấp dịch vụ", href: "/policies/service-conditions" },
  { label: "Chính sách thanh toán", href: "/policies/payment" },
  { label: "Cung cấp, chấm dứt & hoàn tiền", href: "/policies/refund" },
  { label: "Hỗ trợ trực tuyến", href: "/policies/online-support" },
];

export const KIYODEV_POLICIES: PolicyDocument[] = [
  {
    slug: "privacy",
    href: "/privacy",
    shortTitle: "Chính sách bảo mật",
    title: "CHÍNH SÁCH BẢO MẬT THÔNG TIN",
    legalBasis:
      "Căn cứ Luật Thương mại điện tử số 122/2025/QH15 và Điều 5 Nghị định số 248/2026/NĐ-CP ngày 30/06/2026 của Chính phủ quy định chi tiết một số điều của Luật Thương mại điện tử.",
    summary:
      "Quy định mục đích, phạm vi thu thập, sử dụng, thời gian lưu trữ, biện pháp bảo mật và quyền của chủ thể dữ liệu tại kiyodev.com.",
    sections: [
      {
        heading: "1. Mục đích, căn cứ pháp lý và phạm vi thu thập thông tin",
        paragraphs: [
          "CÔNG TY CỔ PHẦN KIYOVN (chủ quản nền tảng KiyoDev – kiyodev.com) chỉ thu thập và xử lý những thông tin cần thiết do khách hàng chủ động cung cấp khi gửi yêu cầu đặt dịch vụ phần mềm, thiết kế website, hợp tác R&D hoặc liên hệ hỗ trợ tại https://kiyodev.com/order và https://kiyodev.com/connect.",
          "Căn cứ pháp lý xử lý dữ liệu cá nhân (theo Nghị định số 13/2023/NĐ-CP và Điều 5 Nghị định số 248/2026/NĐ-CP): (a) Sự đồng ý rõ ràng, tự nguyện của chủ thể dữ liệu khi gửi đơn đặt hàng/liên hệ; (b) Thực hiện nghĩa vụ theo hợp đồng, báo giá, bàn giao sản phẩm và bảo hành giữa khách hàng với CÔNG TY CỔ PHẦN KIYOVN; (c) Tuân thủ nghĩa vụ pháp lý bắt buộc theo Luật Kế toán, Luật Quản lý thuế, Nghị định 123/2020/NĐ-CP, Nghị định 70/2025/NĐ-CP và yêu cầu hợp pháp của cơ quan nhà nước có thẩm quyền.",
        ],
        bullets: [
          "Thông tin định danh và liên hệ: Họ tên, tên tổ chức/doanh nghiệp, mã số thuế (khi xuất hóa đơn điện tử), địa chỉ email, số điện thoại liên hệ.",
          "Thông tin giao dịch và yêu cầu dịch vụ: Gói dịch vụ lựa chọn, phạm vi kỹ thuật, thời điểm đặt dịch vụ, mã đơn hàng, thông tin đối soát thanh toán và nội dung trao đổi hỗ trợ.",
          "Dữ liệu kỹ thuật truy cập: Địa chỉ IP, loại trình duyệt, nhật ký lỗi và thông số chống lạm dụng nhằm bảo vệ an toàn hệ thống và ngăn chặn truy cập trái phép.",
        ],
      },
      {
        heading: "2. Phạm vi sử dụng thông tin",
        bullets: [
          "Tiếp nhận yêu cầu đặt dịch vụ, lập báo giá kỹ thuật, ký kết hợp đồng và triển khai bàn giao sản phẩm phần mềm, website hoặc dịch vụ bảo trì.",
          "Xác nhận thanh toán, đối soát giao dịch và phát hành hóa đơn điện tử theo quy định pháp luật về thuế.",
          "Tiếp nhận và giải quyết phản ánh, yêu cầu hỗ trợ kỹ thuật, bảo hành và khiếu nại của khách hàng.",
          "Phát hiện, phòng ngừa hành vi giả mạo, tấn công mạng hoặc vi phạm điều kiện hoạt động của nền tảng.",
        ],
      },
      {
        heading: "3. Thời gian lưu trữ dữ liệu cụ thể",
        paragraphs: [
          "CÔNG TY CỔ PHẦN KIYOVN áp dụng thời hạn lưu trữ cụ thể cho từng nhóm dữ liệu nhằm tuân thủ đúng quy định pháp luật và tối thiểu hóa dữ liệu:",
        ],
        bullets: [
          "Chứng từ kế toán, hợp đồng dịch vụ, đơn đặt hàng đã thanh toán và hóa đơn điện tử GTGT: Lưu trữ đúng 10 năm theo quy định của Luật Kế toán số 88/2015/QH13 và pháp luật về quản lý thuế.",
          "Hồ sơ kỹ thuật dự án, biên bản nghiệm thu và thông tin bảo hành/bảo trì SLA: Lưu trữ trong suốt thời hạn thực hiện hợp đồng và thời hạn bảo hành (12–24 tháng tùy gói); xóa hoặc ẩn danh trong vòng 30 ngày sau khi kết thúc nghĩa vụ bảo hành hoặc theo yêu cầu xóa hợp lệ bằng văn bản của khách hàng.",
          "Dữ liệu phiếu tư vấn, yêu cầu báo giá chưa phát sinh giao dịch và lịch sử chat hỗ trợ: Lưu trữ tối đa 12 tháng kể từ lần tương tác cuối cùng (hoặc xóa sớm hơn trong vòng 72 giờ theo yêu cầu của khách hàng).",
          "Nhật ký truy cập kỹ thuật, địa chỉ IP và nhật ký an toàn thông tin hệ thống: Lưu trữ tối đa 12 tháng, sau đó tự động ghi đè/xóa định kỳ.",
        ],
      },
      {
        heading: "4. Danh sách tổ chức, cá nhân có thể được tiếp cận thông tin cá nhân",
        paragraphs: [
          "CÔNG TY CỔ PHẦN KIYOVN cam kết không bán, không cho thuê và không chia sẻ dữ liệu cá nhân của khách hàng cho bên thứ ba phục vụ mục đích quảng cáo hay môi giới dữ liệu. Chỉ các tổ chức, cá nhân cụ thể sau được tiếp cận dữ liệu trong phạm vi tối thiểu cần thiết:",
        ],
        bullets: [
          "Nhân sự kỹ thuật, kinh doanh, kế toán và bộ phận chăm sóc khách hàng được phân quyền theo vai trò (RBAC) của CÔNG TY CỔ PHẦN KIYOVN.",
          "Ngân hàng thương mại nơi CÔNG TY CỔ PHẦN KIYOVN mở tài khoản thụ hưởng (chỉ tiếp cận thông tin giao dịch chuyển khoản để đối soát thanh toán đơn hàng).",
          "Đơn vị cung cấp giải pháp hóa đơn điện tử được Tổng cục Thuế chấp thuận (chỉ tiếp cận thông tin pháp nhân, mã số thuế, email nhận hóa đơn để phát hành hóa đơn điện tử GTGT).",
          "Cơ quan quản lý nhà nước, cơ quan điều tra hoặc tòa án có thẩm quyền khi có yêu cầu hợp pháp bằng văn bản theo quy định pháp luật Việt Nam.",
        ],
      },
      {
        heading: "5. Biện pháp bảo mật thông tin, dữ liệu của người sử dụng",
        bullets: [
          "Toàn bộ kết nối giữa trình duyệt và máy chủ kiyodev.com được mã hóa bằng giao thức HTTPS (TLS 1.2/1.3).",
          "Phân quyền truy cập nội bộ theo nguyên tắc tối thiểu, kiểm soát tốc độ gửi yêu cầu (rate limiting) và lưu nhật ký truy cập bất thường.",
          "Dữ liệu cấu hình và tài liệu kỹ thuật dự án của khách hàng được tách biệt theo từng dự án và sao lưu định kỳ có kiểm soát truy cập.",
        ],
      },
      {
        heading: "6. Cơ chế rút lại sự đồng ý và quyền xem, chỉnh sửa, xóa, hủy, hạn chế xử lý dữ liệu",
        paragraphs: [
          "Chủ thể dữ liệu có quyền xem, cập nhật, chỉnh sửa, yêu cầu xóa, hủy, hạn chế xử lý hoặc rút lại sự đồng ý đối với dữ liệu cá nhân bất kỳ lúc nào hoàn toàn miễn phí thông qua 03 kênh chính thức: (i) Chat trực tuyến 24/7 tại https://chat.kiyo.vn; (ii) Gửi email về contact@kiyovn.com với tiêu đề 'Yêu cầu rút lại sự đồng ý / Xóa dữ liệu cá nhân'; hoặc (iii) Gọi hotline 0369575506 kèm mã đơn hàng/email để xác minh chủ thể.",
          "Quy trình và thời hạn thực hiện: KIYOVN xác nhận tiếp nhận trong tối đa 01 giờ qua chat (hoặc tối đa 04 giờ làm việc qua email) và hoàn tất ngừng xử lý, xóa hoặc ẩn danh dữ liệu trong vòng 72 giờ (tối đa 03 ngày làm việc) kể từ khi xác minh hợp lệ.",
          "Hệ quả pháp lý khi rút lại sự đồng ý: Việc rút lại sự đồng ý không ảnh hưởng đến tính hợp pháp của việc xử lý dữ liệu đã thực hiện trước thời điểm rút và không áp dụng xóa đối với hóa đơn điện tử, chứng từ kế toán đang thuộc thời hạn lưu trữ bắt buộc 10 năm theo Luật Kế toán; trường hợp dữ liệu bị rút đồng ý là điều kiện bắt buộc để tiếp tục triển khai dự án hoặc bảo hành đang hiệu lực, KIYOVN sẽ thông báo rõ ảnh hưởng để khách hàng xác nhận trước khi thực hiện.",
        ],
      },
      {
        heading: "7. Tiếp nhận và giải quyết khiếu nại liên quan đến bảo mật thông tin",
        paragraphs: [
          "Khi phát hiện dấu hiệu rò rỉ hoặc sử dụng sai mục đích thông tin cá nhân, khách hàng thông báo ngay qua https://chat.kiyo.vn, email contact@kiyovn.com hoặc điện thoại 0369575506. KIYOVN ưu tiên khoanh vùng, kiểm tra nhật ký truy cập, thông báo kết quả xác minh trong vòng 24 giờ và phối hợp khắc phục theo quy định pháp luật bảo vệ dữ liệu cá nhân.",
        ],
      },
    ],
  },
  {
    slug: "operating-conditions",
    href: "/terms",
    shortTitle: "Điều kiện hoạt động và quyền, nghĩa vụ các bên",
    title: "ĐIỀU KIỆN HOẠT ĐỘNG VÀ QUYỀN, NGHĨA VỤ CỦA CÁC BÊN",
    legalBasis:
      "Căn cứ Luật Thương mại điện tử số 122/2025/QH15 và Điều 4, Điều 6 Nghị định số 248/2026/NĐ-CP ngày 30/06/2026 của Chính phủ quy định chi tiết một số điều của Luật Thương mại điện tử.",
    summary:
      "Thông tin chủ quản nền tảng kiyodev.com, quy trình đặt dịch vụ trực tuyến, quyền và nghĩa vụ của CÔNG TY CỔ PHẦN KIYOVN và khách hàng.",
    sections: [
      {
        heading: "1. Thông tin chủ quản nền tảng thương mại điện tử (Điều 4 NĐ 248/2026/NĐ-CP)",
        bullets: [
          "Tên tổ chức: CÔNG TY CỔ PHẦN KIYOVN.",
          "Mã số doanh nghiệp / Giấy chứng nhận đăng ký doanh nghiệp số: 5901249295, đăng ký lần đầu ngày 01/04/2026, đăng ký thay đổi lần thứ 1 ngày 19/08/2026.",
          "Cơ quan cấp: Phòng Doanh nghiệp và Kinh tế tập thể – Sở Tài chính tỉnh Gia Lai.",
          "Người đại diện theo pháp luật: Bà Mai Thị Hoa – Chủ tịch Hội đồng quản trị kiêm Tổng Giám đốc.",
          "Địa chỉ trụ sở chính: Thôn 1, Phường Pleiku, Tỉnh Gia Lai, Việt Nam.",
          "Điện thoại: 0369575506 • Email: contact@kiyovn.com • Hỗ trợ trực tuyến 24/7: https://chat.kiyo.vn.",
        ],
      },
      {
        heading: "2. Phạm vi hoạt động và quy trình đặt dịch vụ trực tuyến",
        paragraphs: [
          "kiyodev.com là nền tảng thương mại điện tử kinh doanh trực tiếp có chức năng đặt hàng trực tuyến do CÔNG TY CỔ PHẦN KIYOVN sở hữu và vận hành, trực tiếp cung cấp các dịch vụ phát triển phần mềm, thiết kế website, tích hợp API, nghiên cứu R&D và bảo trì hệ thống CNTT.",
          "Khách hàng tham khảo thông tin dịch vụ, bảng giá công khai và điều kiện giao dịch tại kiyodev.com; chọn gói dịch vụ tại https://kiyodev.com/connect, rà soát thông tin trước khi nhấn gửi đặt dịch vụ và nhận mã xác nhận đơn hàng. Nền tảng không cung cấp tính năng livestream bán hàng (Điều 12) và không áp dụng cơ chế thu phí ưu tiên hiển thị tìm kiếm của bên thứ ba (Điều 11).",
        ],
      },
      {
        heading: "3. Quyền và nghĩa vụ của chủ quản nền tảng CÔNG TY CỔ PHẦN KIYOVN",
        bullets: [
          "Ban hành, công khai và tổ chức thực hiện điều kiện hoạt động, điều kiện giao dịch, chính sách giá, thanh toán, bảo mật và giải quyết khiếu nại trên kiyodev.com.",
          "Xây dựng và công khai tiêu chuẩn kỹ thuật, phạm vi bàn giao, quy trình đặt dịch vụ và các hình thức ưu đãi/khuyến mại (nếu có) trước khi khách hàng xác nhận đặt dịch vụ.",
          "Thu phí dịch vụ đúng theo biểu giá công khai hoặc báo giá/hợp đồng đã thống nhất với khách hàng và xuất hóa đơn điện tử hợp lệ.",
          "Bảo đảm vận hành nền tảng an toàn, ổn định; bảo vệ bí mật kinh doanh, mã nguồn, tài liệu kỹ thuật và dữ liệu cá nhân của khách hàng.",
          "Có quyền tạm ngừng, từ chối hoặc chấm dứt xử lý đơn hàng/tài khoản nếu phát hiện thông tin giả mạo, hành vi spam, tấn công hệ thống hoặc yêu cầu phát triển phần mềm trái pháp luật Việt Nam.",
          "Tiếp nhận, giải quyết phản ánh, yêu cầu, khiếu nại đúng thời hạn; giám sát, ngăn chặn hành vi vi phạm pháp luật và phối hợp cung cấp thông tin theo yêu cầu hợp pháp của cơ quan nhà nước có thẩm quyền.",
        ],
      },
      {
        heading: "4. Quyền và nghĩa vụ của khách hàng (người mua dịch vụ)",
        bullets: [
          "Được bảo đảm đầy đủ quyền lợi người tiêu dùng; được cung cấp thông tin trung thực, rõ ràng về tính năng, tiến độ, giá dịch vụ và chính sách bảo hành trước khi đặt hàng.",
          "Được tự do lựa chọn gói dịch vụ, hình thức thanh toán phù hợp; được bảo vệ dữ liệu cá nhân, bảo mật tài liệu dự án và được tiếp nhận, giải quyết khiếu nại theo quy định.",
          "Cung cấp thông tin liên hệ và yêu cầu kỹ thuật chính xác, phối hợp cung cấp tài nguyên/nội dung đúng tiến độ và thanh toán đầy đủ, đúng hạn theo đơn hàng/hợp đồng đã xác nhận.",
          "Tuân thủ pháp luật Việt Nam, điều kiện hoạt động và quyền sở hữu trí tuệ; không lợi dụng nền tảng kiyodev.com hoặc sản phẩm bàn giao để thực hiện hành vi vi phạm pháp luật.",
        ],
      },
    ],
  },
  {
    slug: "complaints",
    href: "/policies/complaints",
    shortTitle: "Tiếp nhận và giải quyết phản ánh, khiếu nại",
    title: "PHƯƠNG THỨC TIẾP NHẬN VÀ GIẢI QUYẾT PHẢN ÁNH, YÊU CẦU, KHIẾU NẠI",
    legalBasis:
      "Căn cứ Luật Thương mại điện tử số 122/2025/QH15 và Điều 7 Nghị định số 248/2026/NĐ-CP ngày 30/06/2026 của Chính phủ quy định chi tiết một số điều của Luật Thương mại điện tử.",
    summary:
      "Kênh tiếp nhận trực tuyến 24/7, quy trình 4 bước, thời hạn phản hồi lần đầu tối đa 01 giờ và mốc giải quyết cụ thể cho từng nhóm khiếu nại.",
    sections: [
      {
        heading: "1. Phương thức tiếp nhận phản ánh, yêu cầu, khiếu nại",
        paragraphs: [
          "CÔNG TY CỔ PHẦN KIYOVN tiếp nhận miễn phí mọi phản ánh, yêu cầu và khiếu nại của khách hàng thông qua các kênh chính thức sau:",
        ],
        bullets: [
          "Hỗ trợ trực tuyến 24/7: https://chat.kiyo.vn (kênh trực tuyến ưu tiên, phản hồi nhanh nhất).",
          "Biểu mẫu trực tuyến: https://kiyodev.com/connect.",
          "Email tiếp nhận chính thức: contact@kiyovn.com.",
          "Điện thoại: 0369575506.",
          "Văn bản trực tiếp hoặc qua bưu điện: CÔNG TY CỔ PHẦN KIYOVN – Thôn 1, Phường Pleiku, Tỉnh Gia Lai, Việt Nam.",
        ],
      },
      {
        heading: "2. Trình tự, thủ tục tiếp nhận và xử lý",
        bullets: [
          "Bước 1 – Gửi thông tin: Khách hàng cung cấp mã đơn hàng/hợp đồng, thời điểm phát sinh, mô tả vấn đề, ảnh chụp màn hình hoặc tài liệu liên quan và đề xuất phương án xử lý.",
          "Bước 2 – Xác nhận tiếp nhận & phân loại: Bộ phận hỗ trợ xác nhận tiếp nhận, cấp mã theo dõi yêu cầu và phân loại mức độ ưu tiên (lỗi kỹ thuật khẩn cấp, đối soát thanh toán, tiến độ bàn giao hoặc bảo mật dữ liệu).",
          "Bước 3 – Kiểm tra, đối soát & khắc phục: Đội ngũ kỹ thuật/kế toán kiểm tra nhật ký hệ thống, biên bản nghiệm thu và chứng từ thanh toán để đưa ra phương án xử lý (khắc phục lỗi, điều chỉnh tiến độ, hoàn phí hoặc bồi hoàn theo thỏa thuận).",
          "Bước 4 – Thông báo kết quả & đóng hồ sơ: KIYOVN phản hồi kết quả bằng văn bản/tin nhắn trên kênh tiếp nhận. Trường hợp khách hàng chưa đồng ý, hai bên tiếp tục thương lượng bổ sung chứng cứ hoặc giải quyết tại cơ quan nhà nước/tòa án có thẩm quyền.",
        ],
      },
      {
        heading: "3. Thời hạn phản hồi ban đầu và thời hạn dự kiến giải quyết",
        bullets: [
          "Thời hạn phản hồi ban đầu: Tối đa 01 giờ qua https://chat.kiyo.vn (24/7) và tối đa 04 giờ làm việc qua email contact@kiyovn.com.",
          "Lỗi kỹ thuật, sự cố vận hành gói bảo trì SLA: Dự kiến xử lý trong 01–24 giờ.",
          "Đối soát thanh toán, hóa đơn điện tử, hoàn phí: Dự kiến giải quyết trong 01–03 ngày làm việc.",
          "Khiếu nại liên quan đến chất lượng bàn giao dự án, tiến độ hợp đồng hoặc bảo mật dữ liệu: Dự kiến giải quyết trong 03–07 ngày làm việc (tối đa không quá 15 ngày làm việc đối với vụ việc phức tạp có thông báo tiến độ rõ ràng).",
        ],
      },
      {
        heading: "4. Biện pháp, công cụ hỗ trợ giải quyết",
        paragraphs: [
          "KIYOVN sử dụng hệ thống trò chuyện trực tuyến có lưu lịch sử trao đổi tại https://chat.kiyo.vn, hệ thống mã đơn hàng tự động, nhật ký triển khai Git/CI-CD, biên bản nghiệm thu điện tử và sao kê đối soát ngân hàng để bảo đảm xử lý minh bạch, khách quan và kịp thời.",
        ],
      },
    ],
  },
  {
    slug: "pricing",
    href: "/policies/pricing",
    shortTitle: "Chính sách giá",
    title: "CHÍNH SÁCH VỀ GIÁ",
    legalBasis:
      "Căn cứ Luật Thương mại điện tử số 122/2025/QH15 và Điều 8 Nghị định số 248/2026/NĐ-CP ngày 30/06/2026 của Chính phủ quy định chi tiết một số điều của Luật Thương mại điện tử.",
    summary:
      "Niêm yết giá dịch vụ phần mềm và thiết kế website bằng VND, công khai thuế GTGT, chi phí phát sinh và quy tắc thông báo trước ít nhất 20 ngày khi thay đổi giá.",
    sections: [
      {
        heading: "1. Niêm yết giá dịch vụ và thuế, chi phí liên quan",
        paragraphs: [
          "Giá các gói dịch vụ phần mềm, thiết kế website và bảo trì hệ thống trên kiyodev.com được niêm yết công khai bằng đồng Việt Nam (VND). Mỗi gói dịch vụ ghi rõ trạng thái thuế giá trị gia tăng (GTGT) và các khoản chi phí liên quan trước khi khách hàng xác nhận đặt dịch vụ:",
        ],
        bullets: [
          "Gói Thiết kế Website doanh nghiệp (KD-WEB-STD): Từ 6.500.000 ₫ trọn gói (chưa bao gồm thuế GTGT 8%–10% theo quy định hiện hành; dịch vụ sản xuất phần mềm thuộc đối tượng không chịu thuế GTGT sẽ được áp dụng đúng quy định Luật Thuế GTGT hiện hành).",
          "Gói Phát triển Phần mềm Web App & Hệ thống quản trị (KD-SYS-APP): Từ 25.000.000 ₫/dự án (chưa bao gồm thuế GTGT nếu thuộc diện chịu thuế; tổng giá trị chốt theo bảng phân tích khối lượng kỹ thuật gửi khách hàng duyệt trước khi ký hợp đồng).",
          "Gói Bảo trì kỹ thuật & Hỗ trợ vận hành (KD-OPS-SLA): 3.500.000 ₫/tháng (đã bao gồm thuế GTGT theo quy định).",
          "Chi phí phát sinh ngoài gói (nếu có): Chi phí mua tên miền, chứng chỉ SSL mở rộng, máy chủ/Cloud của bên thứ ba hoặc yêu cầu tính năng bổ sung ngoài phạm vi ban đầu luôn được thông báo và chỉ thực hiện khi có xác nhận đồng ý bằng văn bản/email của khách hàng. Không thu phí ẩn ngoài báo giá đã chốt.",
        ],
      },
      {
        heading: "2. Chính sách thay đổi biểu giá và hóa đơn điện tử",
        paragraphs: [
          "kiyodev.com là nền tảng kinh doanh trực tiếp (không có người bán bên thứ ba nên không phát sinh phí mở gian hàng hay hoa hồng sàn). Trường hợp CÔNG TY CỔ PHẦN KIYOVN điều chỉnh biểu giá dịch vụ công khai trên nền tảng, bảng giá mới sẽ được công bố công khai trên kiyodev.com ít nhất 20 ngày trước thời điểm áp dụng và không làm thay đổi đơn giá của các đơn hàng/hợp đồng đã xác nhận trước thời điểm thay đổi.",
          "CÔNG TY CỔ PHẦN KIYOVN lập và phát hành hóa đơn điện tử theo Nghị định 123/2020/NĐ-CP và Nghị định 70/2025/NĐ-CP đầy đủ cho mọi giao dịch thanh toán hợp lệ.",
        ],
      },
    ],
  },
  {
    slug: "service-conditions",
    href: "/policies/service-conditions",
    shortTitle: "Điều kiện hoặc hạn chế cung cấp dịch vụ",
    title: "CÁC ĐIỀU KIỆN HOẶC HẠN CHẾ TRONG VIỆC CUNG CẤP DỊCH VỤ",
    legalBasis:
      "Căn cứ Luật Thương mại điện tử số 122/2025/QH15 và Điều 9 Nghị định số 248/2026/NĐ-CP ngày 30/06/2026 của Chính phủ quy định chi tiết một số điều của Luật Thương mại điện tử.",
    summary:
      "Quy định thời gian cung cấp, phạm vi địa lý, đối tượng khách hàng, giới hạn tiếp nhận dự án và điều kiện tính khả dụng/bảo trì của dịch vụ tại kiyodev.com.",
    sections: [
      {
        heading: "1. Giới hạn về thời gian cung cấp",
        paragraphs: [
          "Hệ thống đặt dịch vụ trực tuyến tại https://kiyodev.com/connect và kênh hỗ trợ https://chat.kiyo.vn tiếp nhận yêu cầu 24 giờ mỗi ngày, 7 ngày mỗi tuần. Thời gian làm việc của đội ngũ kỹ thuật triển khai dự án và tư vấn chuyên sâu từ 08:00 đến 17:30, Thứ Hai đến Thứ Bảy (trừ ngày lễ, Tết theo quy định của Nhà nước); sự cố khẩn cấp thuộc gói bảo trì SLA được xử lý 24/7.",
        ],
      },
      {
        heading: "2. Giới hạn về phạm vi địa lý",
        paragraphs: [
          "Dịch vụ thiết kế website, phát triển phần mềm, tích hợp hệ thống và bảo trì từ xa của kiyodev.com được cung cấp trên toàn lãnh thổ Việt Nam và cho khách hàng tại các quốc gia/vùng lãnh thổ được pháp luật cho phép. Các buổi khảo sát trực tiếp tại doanh nghiệp được thực hiện theo thỏa thuận phạm vi địa lý trong hợp đồng.",
        ],
      },
      {
        heading: "3. Hạn chế về đối tượng khách hàng",
        paragraphs: [
          "Khách hàng đặt dịch vụ phải là cá nhân từ đủ 18 tuổi trở lên có đầy đủ năng lực hành vi dân sự hoặc tổ chức, doanh nghiệp, hộ kinh doanh được thành lập hợp pháp. KIYOVN từ chối cung cấp dịch vụ cho các dự án có nội dung cờ bạc, lừa đảo, xâm phạm quyền sở hữu trí tuệ, phát tán mã độc hoặc kinh doanh hàng hóa/dịch vụ cấm theo pháp luật Việt Nam.",
        ],
      },
      {
        heading: "4. Giới hạn về số lượng và năng lực triển khai",
        paragraphs: [
          "Mỗi khách hàng không bị giới hạn số lượng đơn đặt dịch vụ, tuy nhiên thời điểm khởi công và tiến độ bàn giao phụ thuộc vào năng lực nhân sự kỹ thuật thực tế tại thời điểm xác nhận đơn hàng. Thời gian dự kiến luôn được thông báo rõ trước khi khách hàng đặt cọc.",
        ],
      },
      {
        heading: "5. Điều kiện về tính khả dụng, bảo trì và bất khả kháng",
        paragraphs: [
          "Dịch vụ vận hành trực tuyến hoặc hỗ trợ có thể tạm gián đoạn khi nâng cấp hạ tầng định kỳ, mất điện diện rộng, sự cố đường truyền cáp quang quốc tế hoặc sự kiện bất khả kháng (thiên tai, dịch bệnh, yêu cầu của cơ quan có thẩm quyền). Với lịch bảo trì chủ động có ảnh hưởng đến dịch vụ duy trì định kỳ, KIYOVN thông báo cho khách hàng chậm nhất 03 ngày làm việc trước thời điểm bảo trì.",
        ],
      },
    ],
  },
  {
    slug: "payment",
    href: "/policies/payment",
    shortTitle: "Chính sách về thanh toán",
    title: "CHÍNH SÁCH VỀ THANH TOÁN",
    legalBasis:
      "Căn cứ Luật Thương mại điện tử số 122/2025/QH15 và Điều 10 Nghị định số 248/2026/NĐ-CP ngày 30/06/2026 của Chính phủ quy định chi tiết một số điều của Luật Thương mại điện tử.",
    summary:
      "Quy định phương thức thanh toán chuyển khoản ngân hàng qua VietQR về tài khoản CÔNG TY CỔ PHẦN KIYOVN, tiến độ thanh toán và phương thức hoàn tiền.",
    sections: [
      {
        heading: "1. Phương thức thanh toán áp dụng",
        paragraphs: [
          "Khách hàng đặt dịch vụ trên kiyodev.com thanh toán bằng đồng Việt Nam (VND) theo một trong các phương thức rõ ràng sau:",
        ],
        bullets: [
          "Chuyển khoản ngân hàng (VietQR / NAPAS 247): Chuyển trực tiếp vào tài khoản doanh nghiệp đứng tên CÔNG TY CỔ PHẦN KIYOVN được ghi trên đơn xác nhận dịch vụ/hợp đồng, kèm mã đơn hàng trong nội dung chuyển khoản để tự động đối soát.",
          "Thanh toán theo giai đoạn nghiệm thu (đối với dự án phát triển phần mềm/website): Đặt cọc 40%–50% khi ký kết/xác nhận triển khai và thanh toán phần còn lại sau khi nghiệm thu bàn giao mã nguồn/hệ thống.",
          "Thanh toán theo chu kỳ (đối với gói Bảo trì kỹ thuật & SLA): Thanh toán trước theo chu kỳ tháng hoặc quý qua chuyển khoản ngân hàng.",
        ],
      },
      {
        heading: "2. Bảo đảm an toàn giao dịch và hóa đơn",
        paragraphs: [
          "KIYOVN không yêu cầu khách hàng cung cấp mật khẩu ngân hàng, mã OTP hay thông tin thẻ tín dụng qua chat hoặc email. Sau khi nhận đủ khoản thanh toán, KIYOVN gửi xác nhận đối soát và phát hành hóa đơn điện tử hợp lệ gửi tới email đăng ký của khách hàng.",
        ],
      },
      {
        heading: "3. Phương thức hoàn tiền",
        paragraphs: [
          "Trong trường hợp phát sinh nghĩa vụ hoàn tiền do hủy dịch vụ trước khi triển khai, chấm dứt hợp đồng hợp lệ hoặc thanh toán thừa/trùng, CÔNG TY CỔ PHẦN KIYOVN hoàn trả 100% số tiền đủ điều kiện hoàn bằng hình thức chuyển khoản ngân hàng trực tiếp về đúng số tài khoản ngân hàng của khách hàng đã thanh toán trong vòng 05–07 ngày làm việc kể từ ngày ký xác nhận biên bản đối soát hoàn tiền (miễn phí chuyển khoản phía KIYOVN).",
        ],
      },
      {
        heading: "4. Chính sách ưu đãi và tích điểm",
        paragraphs: [
          "Hiện tại kiyodev.com không vận hành cơ chế tích điểm quy đổi hay hoàn điểm rút tiền mặt. Mọi chương trình giảm giá theo gói hoặc ưu đãi khách hàng doanh nghiệp (nếu có) đều được công bố công khai điều kiện áp dụng và trừ trực tiếp vào giá trị đơn hàng trước khi khách hàng xác nhận.",
        ],
      },
    ],
  },
  {
    slug: "refund",
    href: "/policies/refund",
    shortTitle: "Phương thức cung cấp, chấm dứt dịch vụ & hoàn tiền",
    title: "PHƯƠNG THỨC CUNG CẤP DỊCH VỤ, CHÍNH SÁCH CHẤM DỨT DỊCH VỤ VÀ HOÀN TIỀN",
    legalBasis:
      "Căn cứ Luật Thương mại điện tử số 122/2025/QH15 và Điều 15, Điều 16 Nghị định số 248/2026/NĐ-CP ngày 30/06/2026 của Chính phủ quy định chi tiết một số điều của Luật Thương mại điện tử.",
    summary:
      "Quy định phương thức cung cấp dịch vụ phần mềm/website/SLA, điều kiện chấm dứt hợp đồng, thời điểm hiệu lực và chính sách hoàn tiền minh bạch.",
    sections: [
      {
        heading: "1. Phương thức cung cấp dịch vụ (Điều 15 NĐ 248/2026/NĐ-CP)",
        bullets: [
          "Hình thức cung cấp & sử dụng trực tuyến: Khách hàng gửi yêu cầu chọn gói tại https://kiyodev.com/connect. Sau khi xác nhận phạm vi kỹ thuật và thanh toán, KIYOVN cấp tài khoản theo dõi tiến độ/kho mã nguồn và môi trường thử nghiệm trực tuyến (tương thích mọi trình duyệt web chuẩn trên máy tính và thiết bị di động, không giới hạn thiết bị truy cập đồng thời của nhân sự phía khách hàng).",
          "Tính năng chính & nghiệm thu bàn giao: Bao gồm phân tích kiến trúc, thiết kế giao diện, lập trình, kiểm thử bảo mật, triển khai vận hành lên hạ tầng của khách hàng và bàn giao mã nguồn kèm tài liệu hướng dẫn sử dụng.",
          "Dịch vụ đặt hàng trước – triển khai theo lịch: Thời hạn triển khai từ 07–45 ngày làm việc tùy gói; dịch vụ bảo trì SLA có hiệu lực theo chu kỳ 01 tháng (30 ngày) hoặc theo hợp đồng. Điều kiện thay đổi phạm vi hoặc dời lịch được thống nhất bằng văn bản trước mỗi mốc sprint mà không phát sinh phí nếu chưa bắt đầu công đoạn liên quan.",
          "Hạn chế sử dụng: Sản phẩm bàn giao phải được sử dụng đúng giấy phép mã nguồn và mục đích hợp pháp đã cam kết.",
        ],
      },
      {
        heading: "2. Các trường hợp chấm dứt dịch vụ và giải quyết hậu quả (Điều 16a)",
        bullets: [
          "Hoàn thành đầy đủ nghĩa vụ bàn giao, nghiệm thu và thanh toán theo đơn hàng/hợp đồng.",
          "Hai bên thống nhất chấm dứt trước thời hạn bằng văn bản hoặc qua kênh hỗ trợ chính thức.",
          "Một bên đơn phương chấm dứt do bên kia vi phạm nghiêm trọng nghĩa vụ (chậm bàn giao quá thời hạn gia hạn hoặc không thanh toán/cung cấp thông tin đúng cam kết) sau khi đã thông báo khắc phục trước ít nhất 07 ngày.",
          "Hậu quả chấm dứt: Hai bên đối chiếu khối lượng công việc đã hoàn thành thực tế; KIYOVN bàn giao phần mã nguồn/tài liệu tương ứng phần đã thanh toán (nếu có) và quyết toán số tiền còn thừa hoặc chưa thanh toán trong vòng 07 ngày làm việc.",
        ],
      },
      {
        heading: "3. Thời điểm chấm dứt hiệu lực khi khách hàng chủ động chấm dứt (Điều 16b)",
        paragraphs: [
          "Khi khách hàng là bên gửi yêu cầu chấm dứt dịch vụ (hủy gói bảo trì định kỳ hoặc dừng dự án trước hạn), thời điểm hợp đồng chấm dứt hiệu lực là thời điểm CÔNG TY CỔ PHẦN KIYOVN nhận được thông báo chấm dứt hợp lệ qua https://chat.kiyo.vn hoặc email contact@kiyovn.com. Khách hàng chỉ phải thanh toán phần phí tương ứng với khối lượng công việc/thời gian dịch vụ đã thực hiện đến thời điểm chấm dứt.",
        ],
      },
      {
        heading: "4. Quy trình và thời hạn phản hồi thông báo chấm dứt (Điều 16c)",
        paragraphs: [
          "Khách hàng gửi thông báo chấm dứt kèm mã đơn hàng/hợp đồng qua https://chat.kiyo.vn hoặc email contact@kiyovn.com. KIYOVN xác nhận đã tiếp nhận trong tối đa 01 giờ qua chat (hoặc tối đa 24 giờ qua email) và gửi biên bản đối soát quyết toán chậm nhất trong vòng 02 ngày làm việc.",
        ],
      },
      {
        heading: "5. Cách thức hoàn tiền khi chấm dứt dịch vụ (Điều 16d)",
        bullets: [
          "Hoàn 100% tiền cọc nếu khách hàng hủy trước khi KIYOVN bắt đầu thực hiện công việc hoặc nếu KIYOVN không thể triển khai đúng cam kết do lỗi từ phía công ty.",
          "Hoàn phần chi phí chênh lệch chưa thực hiện khi chấm dứt giữa kỳ (đối với gói dự án theo mốc hoặc gói bảo trì trả trước theo quý/năm) dựa trên biên bản đối soát minh bạch.",
          "Tiền hoàn được chuyển khoản ngân hàng trực tiếp về tài khoản chính chủ của khách hàng trong vòng 05–07 ngày làm việc kể từ ngày xác nhận biên bản quyết toán, không khấu trừ phí phạt ẩn.",
        ],
      },
    ],
  },
  {
    slug: "online-support",
    href: "/policies/online-support",
    shortTitle: "Hình thức hỗ trợ trực tuyến",
    title: "HÌNH THỨC HỖ TRỢ TRỰC TUYẾN",
    legalBasis:
      "Căn cứ Luật Thương mại điện tử số 122/2025/QH15 và Điều 4, Điều 7 Nghị định số 248/2026/NĐ-CP ngày 30/06/2026 của Chính phủ quy định chi tiết một số điều của Luật Thương mại điện tử.",
    summary:
      "Thông tin đầu mối hỗ trợ trực tuyến 24/7 tại https://chat.kiyo.vn, biểu mẫu trực tuyến, email và hotline chính thức của CÔNG TY CỔ PHẦN KIYOVN.",
    sections: [
      {
        heading: "1. Kênh hỗ trợ trực tuyến chính thức 24/7",
        bullets: [
          "Chat trực tuyến 24/7: https://chat.kiyo.vn (tiếp nhận liên tục, phản hồi lần đầu tối đa 01 giờ).",
          "Cổng đặt dịch vụ & gửi yêu cầu trực tuyến: https://kiyodev.com/connect.",
          "Email hỗ trợ & pháp lý: contact@kiyovn.com (phản hồi trong tối đa 04 giờ làm việc).",
          "Hotline doanh nghiệp: 0369575506.",
          "Trụ sở tiếp nhận trực tiếp: CÔNG TY CỔ PHẦN KIYOVN – Thôn 1, Phường Pleiku, Tỉnh Gia Lai, Việt Nam.",
        ],
      },
      {
        heading: "2. Phạm vi hỗ trợ khách hàng",
        bullets: [
          "Tư vấn lựa chọn gói thiết kế website, phát triển phần mềm, tích hợp API và báo giá kỹ thuật.",
          "Hỗ trợ theo dõi tiến độ đơn đặt dịch vụ, kiểm tra thanh toán và xuất hóa đơn điện tử.",
          "Hỗ trợ khắc phục sự cố kỹ thuật, bảo hành sản phẩm và vận hành gói SLA 24/7.",
          "Tiếp nhận yêu cầu bảo vệ dữ liệu cá nhân, chấm dứt dịch vụ, hoàn tiền và giải quyết khiếu nại.",
        ],
      },
      {
        heading: "3. Lưu ý bảo mật khi liên hệ hỗ trợ",
        paragraphs: [
          "Khi gửi yêu cầu hỗ trợ, khách hàng chỉ cung cấp mã đơn hàng, email đăng ký và mô tả sự cố; không gửi mật khẩu ngân hàng, mã OTP hoặc khóa bí mật sản xuất qua kênh công khai.",
        ],
      },
    ],
  },
];

export function findPolicyBySlug(slug: string): PolicyDocument | null {
  const clean = slug.trim().toLowerCase();
  if (clean === "privacy") {
    return KIYODEV_POLICIES.find((p) => p.slug === "privacy") ?? null;
  }
  if (clean === "terms" || clean === "operating-conditions") {
    return KIYODEV_POLICIES.find((p) => p.slug === "operating-conditions") ?? null;
  }
  return KIYODEV_POLICIES.find((p) => p.slug === clean) ?? null;
}
