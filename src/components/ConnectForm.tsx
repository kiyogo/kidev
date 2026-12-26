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
        body: JSON.stringify({
          name,
          organization,
          email,
          track,
          message,
          website,
        }),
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
      setFeedback("Lỗi kết nối mạng. Vui lòng thử lại hoặc gửi email trực tiếp tới contact@kiyodev.com.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 border border-[#e4e4df] bg-[#fafaf8] p-6 sm:p-9"
    >
      <div>
        <h2 className="text-2xl font-bold tracking-[-0.025em] text-[#0e1116]">
          Gửi đề xuất trao đổi kỹ thuật
        </h2>
        <p className="mt-1.5 text-sm text-[#4b5563]">
          Mô tả ngắn gọn bối cảnh bài toán, định hướng hợp tác hoặc liên kết dự án của bạn.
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

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="connect-name" className="block text-xs font-semibold text-[#0e1116]">
            Họ tên người đại diện *
          </label>
          <input
            id="connect-name"
            required
            maxLength={120}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nguyễn Minh Tuấn"
            className="mt-2 w-full rounded-md border border-[#d6d5ce] bg-white px-3.5 py-2.5 text-sm text-[#0e1116] placeholder:text-[#9ca3af] focus:border-[#1d4ed8] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="connect-org" className="block text-xs font-semibold text-[#0e1116]">
            Tổ chức hoặc dự án
          </label>
          <input
            id="connect-org"
            maxLength={120}
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            placeholder="Tên doanh nghiệp, phòng lab hoặc tài khoản GitHub"
            className="mt-2 w-full rounded-md border border-[#d6d5ce] bg-white px-3.5 py-2.5 text-sm text-[#0e1116] placeholder:text-[#9ca3af] focus:border-[#1d4ed8] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="connect-email" className="block text-xs font-semibold text-[#0e1116]">
            Email liên hệ *
          </label>
          <input
            id="connect-email"
            type="email"
            required
            maxLength={160}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className="mt-2 w-full rounded-md border border-[#d6d5ce] bg-white px-3.5 py-2.5 text-sm text-[#0e1116] placeholder:text-[#9ca3af] focus:border-[#1d4ed8] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="connect-track" className="block text-xs font-semibold text-[#0e1116]">
            Chủ đề trao đổi *
          </label>
          <select
            id="connect-track"
            value={track}
            onChange={(e) => setTrack(e.target.value)}
            className="mt-2 w-full rounded-md border border-[#d6d5ce] bg-white px-3.5 py-2.5 text-sm text-[#0e1116] focus:border-[#1d4ed8] focus:outline-none"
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
        <label htmlFor="connect-message" className="block text-xs font-semibold text-[#0e1116]">
          Nội dung chi tiết *
        </label>
        <textarea
          id="connect-message"
          required
          rows={5}
          minLength={12}
          maxLength={3000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Chia sẻ bài toán kỹ thuật, kế hoạch hợp tác hoặc hồ sơ công việc của bạn..."
          className="mt-2 w-full rounded-md border border-[#d6d5ce] bg-white px-3.5 py-2.5 text-sm text-[#0e1116] placeholder:text-[#9ca3af] focus:border-[#1d4ed8] focus:outline-none"
        />
      </div>

      {status === "success" && (
        <div className="border-l-2 border-emerald-600 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
          {feedback}
        </div>
      )}

      {status === "error" && (
        <div className="border-l-2 border-rose-600 bg-rose-50 px-4 py-3 text-sm text-rose-900">
          {feedback}
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="rounded-md bg-[#0e1116] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#1d4ed8] disabled:opacity-60"
      >
        {status === "submitting" ? "Đang gửi thông điệp..." : "Gửi đến đội ngũ KIYODEV"}
      </button>
    </form>
  );
}
