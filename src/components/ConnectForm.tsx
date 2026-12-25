"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";

const TRACKS = [
  "Hợp tác chiến lược & tích hợp Hệ sinh thái KIYO",
  "Nghiên cứu R&D chung (Systems / Rust / AI / Security)",
  "Đối tác hạ tầng Cloud, Fintech & Doanh nghiệp",
  "Gia nhập đội ngũ kỹ sư lõi KIYODEV",
];

export function ConnectForm() {
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [email, setEmail] = useState("");
  const [track, setTrack] = useState(TRACKS[0]);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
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
        setFeedback(data?.message || "Không thể gửi thông điệp. Vui lòng thử lại.");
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
      setFeedback("Lỗi kết nối mạng. Vui lòng thử lại hoặc gửi email trực tiếp.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-white/[0.1] bg-[#080d18]/95 p-6 sm:p-8"
    >
      <div>
        <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-cyan-400">
          DIRECT DISPATCH · ENCRYPTED HTTPS
        </div>
        <h2 className="mt-1.5 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-white">
          Gửi đề xuất trao đổi kỹ thuật
        </h2>
        <p className="mt-1.5 text-sm text-slate-400">
          Mô tả ngắn gọn bài toán, định hướng hợp tác hoặc hồ sơ kỹ thuật của bạn.
        </p>
      </div>

      {/* Honeypot field hidden from human users */}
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
          <label
            htmlFor="connect-name"
            className="block font-mono text-[11px] uppercase tracking-wider text-slate-400"
          >
            Họ tên / Người đại diện *
          </label>
          <input
            id="connect-name"
            required
            maxLength={120}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nguyễn Minh Tuấn"
            className="mt-2 w-full rounded-xl border border-white/10 bg-[#04070f] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-cyan-400/60 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="connect-org"
            className="block font-mono text-[11px] uppercase tracking-wider text-slate-400"
          >
            Tổ chức / Dự án
          </label>
          <input
            id="connect-org"
            maxLength={120}
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            placeholder="Tên công ty, phòng lab hoặc GitHub handle"
            className="mt-2 w-full rounded-xl border border-white/10 bg-[#04070f] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-cyan-400/60 focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="connect-email"
            className="block font-mono text-[11px] uppercase tracking-wider text-slate-400"
          >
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
            className="mt-2 w-full rounded-xl border border-white/10 bg-[#04070f] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-cyan-400/60 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="connect-track"
            className="block font-mono text-[11px] uppercase tracking-wider text-slate-400"
          >
            Chủ đề trao đổi *
          </label>
          <select
            id="connect-track"
            value={track}
            onChange={(e) => setTrack(e.target.value)}
            className="mt-2 w-full rounded-xl border border-white/10 bg-[#04070f] px-3.5 py-2.5 text-sm text-white focus:border-cyan-400/60 focus:outline-none"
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
        <label
          htmlFor="connect-message"
          className="block font-mono text-[11px] uppercase tracking-wider text-slate-400"
        >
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
          placeholder="Chia sẻ bối cảnh kỹ thuật, mục tiêu hợp tác hoặc đường dẫn dự án / GitHub của bạn..."
          className="mt-2 w-full rounded-xl border border-white/10 bg-[#04070f] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-cyan-400/60 focus:outline-none"
        />
      </div>

      {status === "success" && (
        <div className="flex items-start gap-2.5 rounded-xl border border-emerald-400/30 bg-emerald-400/10 p-3.5 text-sm text-emerald-200">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      {status === "error" && (
        <div className="rounded-xl border border-rose-400/30 bg-rose-400/10 p-3.5 text-sm text-rose-200">
          {feedback}
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="btn-kd-primary inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white transition disabled:opacity-60 sm:w-auto"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Đang truyền thông điệp...</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            <span>Gửi đến KIYODEV Core</span>
          </>
        )}
      </button>
    </form>
  );
}
