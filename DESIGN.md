# DESIGN.md — Hệ Thống Thiết Kế KIYODEV (`kiyodev.com`)

Tài liệu thiết kế biên soạn dựa trên các nguyên tắc chuẩn mực từ `anthropics/skills` (`frontend-design`), `miqdadbadjuber/anti-slop`, `Leonxlnx/taste-skill`, và `vercel-labs/web-interface-guidelines`.

## Design Read & Dials

- **Reading this as:** Flagship engineering house & R&D monograph for founders, CTOs, enterprise partners, and senior engineers, in a **Warm Architectural Daylight + Deep Carbon Ink** editorial language.
- **Dial:** `ENERGY 3 / RHYTHM 3 / MOTION 2`

## Identity & Material Palette

- **Primary Canvas (Gallery White):** `#FFFFFF`
- **Recessed Surface (Warm Architectural Stone):** `#F4F3EE`
- **Contrast Band (Deep Carbon Ink):** `#0E1116` (chỉ dùng cho 1 vùng kỹ thuật tương phản cao: Interactive Engineering Workbench và Footer)
- **Primary Ink:** `#0E1116`
- **Secondary Ink:** `#4B5563` (WCAG AA+ > 7:1 trên nền sáng)
- **Muted Metadata:** `#6B7280`
- **Hairline Divider (Light):** `#E4E4DF`
- **Hairline Divider (Dark):** `#232833`
- **Single Deliberate Accent (KIYO Cobalt):** `#1D4ED8` (hover `#1E3A8A`), trích từ trục xanh chính của logo KD.

## Typography

- **Primary Sans & Vietnamese Display:** `Be Vietnam Pro` (tối ưu tuyệt đối dấu tiếng Việt, tight tracking cho tiêu đề cỡ lớn)
- **Technical Monospace (chỉ dùng cho dữ liệu thật: mã lệnh, hash, BIN, CRC, phím tắt):** `JetBrains Mono`
- **Line length:** Tối đa 68–76 ký tự cho đoạn văn biên tập.

## Anti-Slop Hard Constraints

1. **Không gradient chữ (rainbow/cyan/purple/magenta)** và không tô màu nhấn riêng lẻ 1 cụm từ trong tiêu đề.
2. **Không dark-mode mặc định toàn trang**, không đốm sáng mờ (`blur`), không lưới ô ly nền, không canvas hạt phát sáng.
3. **Không eyebrow pill badge** kèm chấm phát sáng đặt phía trên `h1`.
4. **Không Bento grid thẻ đồng dạng**, không lồng card trong card, không khung vuông icon màu nền pastel.
5. **Không thanh cửa sổ 3 chấm macOS giả lập** (`red/yellow/green dots`) trong khối kỹ thuật.
6. **Không ký tự gạch dài (`—`)** trong văn bản giao diện; dùng dấu phẩy, chấm, hai chấm hoặc ngoặc đơn tự nhiên.
7. **Không gắn mũi tên (`→` / `↗`) đại trà** lên mọi nút bấm; chỉ dùng khi mang ý nghĩa điều hướng ngoài rõ ràng.
8. **Không ảnh giả lập hay minh họa AI cliché**: sử dụng ảnh chụp thật của sản phẩm đang vận hành (`kipay.vn`, `shop.kiyo.vn`, `kiyomc.com`, `demo.kiyo.vn`) và ảnh studio vật lý ánh sáng tự nhiên cho các dự án phần cứng/hạ tầng.
9. **Thay đổi nhịp điệu bố cục rõ rệt giữa từng section** (Hero biên tập tràn khung → Tuyên ngôn 2 cột trên đá ấm → Mục lục tương tác gắn sân khấu ảnh thật → Bảng đặc tả ngang 4 tầng → Khối Workbench nền mực đen → Kết luận tối giản).
