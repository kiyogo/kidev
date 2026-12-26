"use client";

import { useState } from "react";

const TRACKS = [
  "Hợp tác chiến lược và tích hợp Hệ sinh thái KIYO",
  "Nghiên cứu R&D chung (Systems, Rust, AI, Security)",
  "Đối tác hạ tầng Cloud, Fintech và Doanh nghiệp",
  "Gia nhập đội ngũ kỹ sư lõi KIYODEV",
];

export function ConnectForm() {
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [email, setEmail] = useState("");
  const [track, setTrack] = useState(TRACKS[0]);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/connect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, organization, email, track, message, website }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(data?.message || "Không thể gửi thông điệp. Vui lòng kiểm tra lại thông tin.");
        return;
      }

      setStatus("success");
      setFeedback(
        data?.message || "Đã tiếp nhận thông điệp. Đội ngũ kỹ thuật KIYODEV sẽ phản hồi sớm."
      );
      setName("");
      setOrganization("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("Lỗi kết nối mạng. Vui lòng thử lại hoặc gửi email tới contact@kiyodev.com.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-[28px] bg-white p-7 shadow-[0_24px_70px_-30px_rgba(0,0,0,0.08)] sm:p-10"
    >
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
          <label htmlFor="connect-name" className="block text-xs font-medium text-[#6e6e73]">
            Họ tên *
          </label>
          <input
            id="connect-name"
            required
            maxLength={120}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nguyễn Minh Tuấn"
            className="mt-1.5 w-full rounded-xl border border-[#d2d2d7] bg-[#fbfbfd] px-4 py-3 text-sm text-[#1d1d1f] focus:border-[#0066cc] focus:bg-white focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="connect-org" className="block text-xs font-medium text-[#6e6e73]">
            Tổ chức / GitHub
          </label>
          <input
            id="connect-org"
            maxLength={120}
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            placeholder="Tên doanh nghiệp hoặc dự án"
            className="mt-1.5 w-full rounded-xl border border-[#d2d2d7] bg-[#fbfbfd] px-4 py-3 text-sm text-[#1d1d1f] focus:border-[#0066cc] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="connect-email" className="block text-xs font-medium text-[#6e6e73]">
            Email *
          </label>
          <input
            id="connect-email"
            type="email"
            required
            maxLength={160}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className="mt-1.5 w-full rounded-xl border border-[#d2d2d7] bg-[#fbfbfd] px-4 py-3 text-sm text-[#1d1d1f] focus:border-[#0066cc] focus:bg-white focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="connect-track" className="block text-xs font-medium text-[#6e6e73]">
            Chủ đề *
          </label>
          <select
            id="connect-track"
            value={track}
            onChange={(e) => setTrack(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[#d2d2d7] bg-[#fbfbfd] px-4 py-3 text-sm text-[#1d1d1f] focus:border-[#0066cc] focus:bg-white focus:outline-none"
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
        <label htmlFor="connect-message" className="block text-xs font-medium text-[#6e6e73]">
          Nội dung *
        </label>
        <textarea
          id="connect-message"
          required
          rows={5}
          minLength={12}
          maxLength={3000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Chia sẻ ngắn gọn bài toán hoặc đề xuất hợp tác của bạn..."
          className="mt-1.5 w-full rounded-xl border border-[#d2d2d7] bg-[#fbfbfd] px-4 py-3 text-sm text-[#1d1d1f] focus:border-[#0066cc] focus:bg-white focus:outline-none"
        />
      </div>

      {status === "success" && (
        <div className="rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800">{feedback}</div>
      )}
      {status === "error" && (
        <div className="rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-800">{feedback}</div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full rounded-full bg-[#1d1d1f] px-7 py-3.5 text-sm font-medium text-white transition hover:bg-[#0066cc] disabled:opacity-60 sm:w-auto"
      >
        {status === "submitting" ? "Đang gửi..." : "Gửi đến KIYODEV"}
      </button>
    </form>
  );
}
