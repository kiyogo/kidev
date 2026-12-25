# AGENTS.md — Quy Tắc Làm Việc & Triển Khai (`kiyodev.com` / `kiyogo/kidev`)

Tài liệu này định nghĩa các nguyên tắc bắt buộc dành cho mọi AI Coding Assistant và lập trình viên khi làm việc trên dự án **kidev** — website **`https://kiyodev.com/`** ([GitHub Repository: `kiyogo/kidev`](https://github.com/kiyogo/kidev)).

---

## 1. Định Vị Thương Hiệu KIYODEV (Không Phải Web Code Thuê)

- **KIYODEV** là khối kỹ thuật phần mềm & phòng R&D hệ thống lõi (**Sovereign Software Engineering & Systems R&D House**) đứng sau hệ sinh thái **KIYO**.
- Slogan chính thức: **"Tận tâm trong từng dòng code."**
- **Tuyệt đối không** đưa nội dung kiểu "làm web thuê giá rẻ", "gói 1tr/2tr", "kho mẫu giao diện", hay nhận xét khách hàng giả lập vào website. Mọi thứ trưng bày trên `kiyodev.com` phải phản ánh đúng đẳng cấp kỹ thuật và hệ sinh thái sản phẩm đang vận hành thực tế (`amdrive`, `EdgeCloud & KiyoShield`, `KiPay`, `Kishop`, `KiyoMC Cloud`, `KIYO Identity SSO & Mail`, `KIYO ERP Sandbox & Postline`).

---

## 2. Quy Tắc Git & Đẩy Code Ngay Lên GitHub (Immediate & Incremental Push)

> [!IMPORTANT]
> **CODE XONG LÀ ĐẨY NGAY LÊN GITHUB — CHIA NHỎ PUSH NHIỀU LẦN TRONG CÙNG 1 PROMPT, TUYỆT ĐỐI KHÔNG GOM 1 CỤC RỒI MỚI ĐẨY.**

- **Repository chính**: `https://github.com/kiyogo/kidev` (nhánh chính: `main`, chế độ **public**).
- **Đẩy ngay sau mỗi phần hoàn chỉnh**: Cứ làm xong một phần/bước logic (tính năng, sửa lỗi, refactor, cấu hình, tài liệu) là **commit và `git push origin main` ngay lập tức**, không chờ người dùng nhắc lại.
- **Đẩy nhiều lần trong cùng 1 prompt**: Một prompt có nhiều bước/module phải được chia nhỏ để commit và push nhiều lần ngay khi từng phần hoàn tất — tuyệt đối không ôm toàn bộ thay đổi thành 1 commit lớn ở cuối prompt.
- **Xử lý khi push bị từ chối**: Nếu remote có commit mới, chạy `git pull --rebase origin main` rồi `git push origin main` (không dùng `--force` lên `main`).
- **Tài khoản đẩy Git cục bộ**: Repo này đã cấu hình local Git author `ngson1` (`ngson@kiyovn.com`) và credential helper cục bộ dùng `gh auth token --user ngson1` (không lưu token plaintext).

```bash
# Quy trình chuẩn cho mỗi lần đẩy code
git status
git add <files-or-paths>
git commit -m "<type>(<scope>): <mô tả ngắn gọn, rõ ràng>"
git push origin main
```

---

## 3. Nghiên Cứu Mã Nguồn Mở Trên GitHub Trước Khi Code (Open-Source Research First)

> [!IMPORTANT]
> **ĐỐI VỚI NHỮNG CHỨC NĂNG CHƯA QUEN THUỘC, ĐỪNG VIẾT TỪ CON SỐ 0 — HÃY TÌM KIẾM CÁC DỰ ÁN MÃ NGUỒN MỞ TRÊN GITHUB ĐỂ SO SÁNH Ý TƯỞNG TRƯỚC KHI BẮT TAY VÀO LÀM.**

- Khi triển khai chức năng mới, phức tạp hoặc chưa quen thuộc, **không tự viết từ con số 0**.
- Quy trình bắt buộc trước khi code:
  1. **Tìm kiếm trên GitHub**: Tìm ít nhất 2–3 dự án mã nguồn mở uy tín, được duy trì tốt giải quyết bài toán tương tự.
  2. **So sánh ý tưởng & kiến trúc**: Đối chiếu cách thiết kế, thư viện phù hợp, luồng xử lý edge-case, hiệu năng và bảo mật.
  3. **Chọn lọc & áp dụng**: Đúc kết phương án gọn sạch, phù hợp với kiến trúc Next.js 16 của `kiyodev.com` rồi mới bắt tay vào code.

---

## 4. Luồng Phát Triển & Triển Khai Bắt Buộc (Local → GitHub → Server → Web)

> [!IMPORTANT]
> **CHỈ CODE TRÊN MÁY LOCAL NÀY → UPDATE LÊN GITHUB TRƯỚC → SAU ĐÓ MỚI UPDATE LÊN SERVER ĐỂ LÊN WEB `https://kiyodev.com/`.**

- **Không sửa code trực tiếp trên server** để tránh lệch mã nguồn với GitHub và làm hỏng bản live.
- **Thứ tự bắt buộc cho mọi thay đổi**:
  1. Nếu chức năng chưa quen thuộc → nghiên cứu và so sánh dự án mã nguồn mở trên GitHub trước.
  2. Code từng phần nhỏ trên máy local (`/run/media/ngson/New Volume/source/kidev`) và kiểm tra cục bộ (`npm run typecheck`, `npm run build`).
  3. **Commit và `git push origin main` ngay lên GitHub** (`https://github.com/kiyogo/kidev`).
  4. **Sau khi GitHub đã có bản mới nhất**, mới kết nối SSH lên server để **pull từ GitHub** vào `/www/wwwroot/kiyodev.com`, build lại Next.js và khởi động lại `kiyodev-next.service`.
  5. Kiểm tra lại thực tế trên `https://kiyodev.com/` (HTTP 200, không lỗi Nginx/Node, các route và tính năng hoạt động đúng).

---

## 5. Thông Tin Server, Kiến Trúc & Triển Khai (`kiyodev.com` — Next.js 16 + aaPanel)

- **Website**: `https://kiyodev.com/` (alias `www.kiyodev.com`)
- **Công nghệ**: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Framer Motion, Lucide, Zod.
- **Kết nối SSH**: `ssh -p 8536 kiyovn@192.168.1.224`
  - Máy local đã đăng nhập được qua SSH key.
  - **Bảo mật tuyệt đối**: Vì `https://github.com/kiyogo/kidev` là repository **public**, **KHÔNG BAO GIỜ** ghi mật khẩu SSH/sudo, API key, token, hay nội dung `.env` vào `AGENTS.md`, mã nguồn, commit message hay log đầu ra.
- **Cấu trúc vận hành trên server**:
  - Thư mục mã nguồn dự án: `/www/wwwroot/kiyodev.com`
  - Dịch vụ systemd production: `kiyodev-next.service` (chạy `next start -H 127.0.0.1 -p 3020`, user `kiyovn`)
  - Nginx vhost aaPanel: `/www/server/panel/vhost/nginx/kiyodev.com.conf` (reverse proxy `/` → `http://127.0.0.1:3020`, giữ nguyên chứng chỉ SSL Let's Encrypt và `/.well-known/`)

### Quy trình cập nhật từ GitHub lên Server:

```bash
# 1. Kéo bản mới nhất từ GitHub (nhánh main)
ssh -p 8536 kiyovn@192.168.1.224 'git -C /www/wwwroot/kiyodev.com pull --ff-only origin main'

# 2. Cài dependency (khi có thay đổi package.json / package-lock.json) và build production
ssh -p 8536 kiyovn@192.168.1.224 'cd /www/wwwroot/kiyodev.com && npm ci && npm run build'

# 3. Khởi động lại dịch vụ Next.js
ssh -p 8536 kiyovn@192.168.1.224 'sudo systemctl restart kiyodev-next.service && sudo systemctl is-active kiyodev-next.service'

# 4. Kiểm tra web live
curl -sSI https://kiyodev.com/ | head -n 10
```

### Bảo toàn dữ liệu & cấu hình Production trên Server:

- **Tuyệt đối không commit lên GitHub và không ghi đè/xóa trên server**:
  - `.env` / `.env.local` (biến môi trường và bí mật production nếu có)
  - `runtime-data/` (dữ liệu form kết nối chiến lược `/api/connect`)
  - `public/.user.ini` (nếu tồn tại từ aaPanel)
  - `public/.well-known/` (thư mục xác thực SSL Let's Encrypt)
  - `public/uploads/` (nếu cần giữ tương thích tài sản cũ)
- **Chỉ thao tác trong `/www/wwwroot/kiyodev.com`**: Không chạm vào các website khác trong `/www/wwwroot/` và giữ nguyên SSL do aaPanel quản lý.
