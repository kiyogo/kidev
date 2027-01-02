"use client";

import { useState } from "react";
import Link from "next/link";
import { KIYODEV_SERVICE_PACKAGES, KIYOVN_COMPANY_INFO } from "@/lib/legal-policies";

const TRACKS = [
  "Đặt gói Thiết kế Website doanh nghiệp (KD-WEB-STD — từ 6.500.000 ₫)",
  "Đặt gói Phát triển Web App & Hệ thống quản trị (KD-SYS-APP — từ 25.000.000 ₫)",
  "Đặt gói Bảo trì kỹ thuật & Vận hành SLA (KD-OPS-SLA — 3.500.000 ₫/tháng)",
  "Hợp tác chiến lược và tích hợp Hệ sinh thái KIYO",
  "Nghiên cứu R&D chung (Systems, Rust, AI, Security)",
  "Gia nhập đội ngũ kỹ sư lõi KIYODEV",
];

export function ConnectForm() {
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [email, setEmail] = useState("");
  const [track, setTrack] = useState(TRACKS[0]);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [orderId, setOrderId] = useState<string | null>(null);

  const selectPackage = (idx: number) => {
    setTrack(TRACKS[idx] ?? TRACKS[0]);
    const el = document.getElementById("order-form");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!acceptedTerms) {
      setStatus("error");
      setFeedback("Vui lòng xác nhận đã đọc và đồng ý với Điều kiện giao dịch và Chính sách bảo mật.");
      return;
    }
    setStatus("submitting");
    setFeedback("");
    setOrderId(null);

    try {
      const res = await fetch("/api/connect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, organization, email, track, message, website }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(data?.message || "Không thể gửi yêu cầu. Vui lòng kiểm tra lại thông tin.");
        return;
      }

      setStatus("success");
      setOrderId(typeof data?.id === "string" ? data.id : null);
      setFeedback(
        data?.message || "Đã tiếp nhận đơn đặt dịch vụ. Đội ngũ kỹ thuật KIYODEV sẽ phản hồi sớm."
      );
      setName("");
      setOrganization("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback(`Lỗi kết nối mạng. Vui lòng thử lại hoặc gửi email tới ${KIYOVN_COMPANY_INFO.email}.`);
    }
  };

  return (
    <div className="space-y-8">
      <div className="grid gap-4 md:grid-cols-3">
        {KIYODEV_SERVICE_PACKAGES.map((pkg, idx) => {
          const active = track === TRACKS[idx];
          return (
            <div
              key={pkg.code}
              className={`flex flex-col justify-between rounded-md border bg-white p-5 transition ${
                active ? "border-[#0066cc] ring-1 ring-[#0066cc]" : "border-black/[0.08]"
              }`}
            >
              <div>
                <div className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#0066cc]">
                  {pkg.code}
                </div>
                <h2 className="mt-1.5 text-base font-semibold text-[#1d1d1f]">{pkg.name}</h2>
                <div className="mt-3 flex items-baseline gap-1.5">
                  <span className="text-xl font-bold text-[#1d1d1f]">{pkg.priceVnd}</span>
                  <span className="text-xs text-[#6e6e73]">{pkg.unit}</span>
                </div>
                <p className="mt-1 text-[11.5px] text-[#6e6e73]">{pkg.vatNote}</p>
                <p className="mt-3 text-[13px] leading-relaxed text-[#424245]">{pkg.summary}</p>
                <p className="mt-2 text-xs font-medium text-[#1d1d1f]">
                  Thời gian triển khai: {pkg.deliveryTime}
                </p>
              </div>
              <button
                type="button"
                onClick={() => selectPackage(idx)}
                className={`mt-5 w-full rounded-md px-4 py-2 text-xs font-semibold transition ${
                  active
                    ? "bg-[#0066cc] text-white"
                    : "bg-[#1d1d1f] text-white hover:bg-[#0066cc]"
                }`}
              >
                {active ? "Đang chọn gói này" : "Chọn gói & Đặt dịch vụ"}
              </button>
            </div>
          );
        })}
      </div>

      <form
        id="order-form"
        onSubmit={handleSubmit}
        className="space-y-5 rounded-md border border-black/[0.08] bg-white p-7 shadow-sm sm:p-10"
      >
        <div>
          <h2 className="text-xl font-semibold text-[#1d1d1f]">
            Biểu mẫu đặt dịch vụ &amp; kết nối trực tuyến
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-[#6e6e73]">
            Đơn đặt dịch vụ được CÔNG TY CỔ PHẦN KIYOVN tiếp nhận trực tuyến 24/7 và phản hồi xác
            nhận phạm vi, đơn giá và lịch bàn giao trước khi thanh toán.
          </p>
        </div>

        <div className="hidden" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input
            id="website"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="connect-name" className="block text-xs font-medium text-[#424245]">
              Họ tên / Người liên hệ *
            </label>
            <input
              id="connect-name"
              required
              maxLength={120}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nguyễn Minh Tuấn"
              className="mt-1.5 w-full rounded-md border border-[#d2d2d7] bg-[#fbfbfd] px-4 py-3 text-sm text-[#1d1d1f] focus:border-[#0066cc] focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="connect-org" className="block text-xs font-medium text-[#424245]">
              Doanh nghiệp / Tổ chức / SĐT liên hệ
            </label>
            <input
              id="connect-org"
              maxLength={120}
              value={organization}
              onChange={(e) => setOrganization(e.target.value)}
              placeholder="Tên doanh nghiệp và số điện thoại"
              className="mt-1.5 w-full rounded-md border border-[#d2d2d7] bg-[#fbfbfd] px-4 py-3 text-sm text-[#1d1d1f] focus:border-[#0066cc] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="connect-email" className="block text-xs font-medium text-[#424245]">
              Email nhận xác nhận đơn hàng *
            </label>
            <input
              id="connect-email"
              type="email"
              required
              maxLength={160}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              className="mt-1.5 w-full rounded-md border border-[#d2d2d7] bg-[#fbfbfd] px-4 py-3 text-sm text-[#1d1d1f] focus:border-[#0066cc] focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="connect-track" className="block text-xs font-medium text-[#424245]">
              Gói dịch vụ / Chủ đề *
            </label>
            <select
              id="connect-track"
              value={track}
              onChange={(e) => setTrack(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-[#d2d2d7] bg-[#fbfbfd] px-4 py-3 text-sm text-[#1d1d1f] focus:border-[#0066cc] focus:bg-white focus:outline-none"
            >
              {TRACKS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="connect-message" className="block text-xs font-medium text-[#424245]">
            Yêu cầu kỹ thuật / Phạm vi đơn đặt dịch vụ *
          </label>
          <textarea
            id="connect-message"
            required
            rows={5}
            minLength={12}
            maxLength={3000}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Mô tả ngắn gọn mục tiêu, tính năng cần triển khai, thời gian dự kiến hoặc yêu cầu xuất hóa đơn..."
            className="mt-1.5 w-full rounded-md border border-[#d2d2d7] bg-[#fbfbfd] px-4 py-3 text-sm text-[#1d1d1f] focus:border-[#0066cc] focus:bg-white focus:outline-none"
          />
        </div>

        <label className="flex items-start gap-2.5 text-xs leading-relaxed text-[#424245]">
          <input
            type="checkbox"
            checked={acceptedTerms}
            onChange={(e) => setAcceptedTerms(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-[#d2d2d7] text-[#0066cc]"
          />
          <span>
            Tôi đã đọc và đồng ý với{" "}
            <Link href="/terms" className="font-medium text-[#0066cc] underline">
              Điều kiện hoạt động
            </Link>
            ,{" "}
            <Link href="/policies/pricing" className="font-medium text-[#0066cc] underline">
              Chính sách giá
            </Link>
            ,{" "}
            <Link href="/policies/payment" className="font-medium text-[#0066cc] underline">
              Chính sách thanh toán
            </Link>
            ,{" "}
            <Link href="/policies/refund" className="font-medium text-[#0066cc] underline">
              Chính sách cung cấp &amp; hoàn tiền
            </Link>{" "}
            và{" "}
            <Link href="/privacy" className="font-medium text-[#0066cc] underline">
              Chính sách bảo mật
            </Link>{" "}
            của {KIYOVN_COMPANY_INFO.name}.
          </span>
        </label>

        {status === "success" && (
          <div className="rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
            <div>{feedback}</div>
            {orderId && (
              <div className="mt-1 font-mono text-xs">
                Mã yêu cầu / đơn đặt dịch vụ: <strong>{orderId}</strong>
              </div>
            )}
          </div>
        )}
        {status === "error" && (
          <div className="rounded-md border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
            {feedback}
          </div>
        )}

        <button
          type="submit"
          disabled={status === "submitting"}
          className="w-full rounded-md bg-[#1d1d1f] px-7 py-3.5 text-sm font-medium text-white transition hover:bg-[#0066cc] disabled:opacity-60 sm:w-auto"
        >
          {status === "submitting" ? "Đang gửi đơn..." : "Xác nhận đặt dịch vụ"}
        </button>
      </form>
    </div>
  );
}
