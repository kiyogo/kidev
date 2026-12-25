import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import { CONTRAST_MATRIX, ENGINEERING_PRINCIPLES } from "@/data/manifesto";
import { SiteShell } from "@/components/SiteShell";
import { SpotlightCard } from "@/components/SpotlightCard";

export const metadata: Metadata = {
  title: "Triết lý kỹ thuật & Chuẩn mực KIYODEV",
  description:
    "Tận tâm trong từng dòng code. Vì sao KIYODEV chọn con đường Sovereign Software Engineering thay vì mô hình code thuê đại trà.",
};

export default function ManifestoPage() {
  return (
    <SiteShell>
      <div className="relative bg-arch-grid py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-fuchsia-400">
              <Sparkles className="h-3.5 w-3.5" />
              <span>KIYODEV // ENGINEERING MANIFESTO</span>
            </div>
            <h1 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
              Tận tâm trong từng dòng code.{" "}
              <span className="text-kd-gradient">Xây hệ thống để trường tồn.</span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              KIYODEV ra đời với một lập trường dứt khoát: công nghệ không phải là món hàng cắt ghép
              theo gói giá rẻ. Chúng tôi là đội ngũ kỹ thuật đứng sau hệ sinh thái KIYO — tự kiến
              trúc, tự kiểm chứng và tự chịu trách nhiệm với mọi dòng mã đưa lên production.
            </p>
          </div>

          {/* Manifesto Statement Card */}
          <div className="mt-12 rounded-3xl border border-white/[0.1] bg-gradient-to-br from-[#0a1224] via-[#080d18] to-[#110a21] p-7 sm:p-10">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-cyan-300">
              <ShieldCheck className="h-4 w-4" />
              <span>TUYÊN NGÔN CHẤT LƯỢNG</span>
            </div>
            <blockquote className="mt-4 font-[family-name:var(--font-space-grotesk)] text-xl font-medium leading-relaxed text-white sm:text-2xl">
              &ldquo;Một hệ thống đẳng cấp không cần quảng cáo ồn ào. Nó thể hiện ở cách bộ nhớ được
              quản lý an toàn trong Rust, cách gói tin độc hại bị chặn trước khi chạm backend, cách
              dữ liệu người dùng không bao giờ lộ plaintext, và cảm giác tức thì khi bạn bấm vào bất
              kỳ nút nào trên màn hình.&rdquo;
            </blockquote>
          </div>

          {/* 6 Core Principles */}
          <section className="mt-16">
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-white sm:text-3xl">
              6 nguyên tắc bất biến tại KIYODEV
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {ENGINEERING_PRINCIPLES.map((p) => (
                <SpotlightCard key={p.number} accent="violet" crosshairs className="p-6">
                  <div className="font-mono text-xs text-cyan-400">{p.number}</div>
                  <h3 className="mt-2.5 text-lg font-bold text-white">{p.title}</h3>
                  <div className="mt-0.5 font-mono text-[11px] text-slate-500">
                    {p.english}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {p.description}
                  </p>
                </SpotlightCard>
              ))}
            </div>
          </section>

          {/* Sovereign Engineering vs Outsourcing */}
          <section className="mt-16">
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-white sm:text-3xl">
              Sovereign Engineering vs. Code thuê
            </h2>
            <div className="mt-6 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#080d18]">
              <div className="grid border-b border-white/[0.08] bg-white/[0.02] px-6 py-3.5 font-mono text-xs uppercase tracking-[0.14em] md:grid-cols-12">
                <div className="text-slate-400 md:col-span-3">Khía cạnh</div>
                <div className="hidden text-slate-500 md:col-span-4 md:block">
                  Mô hình gia công / Code thuê
                </div>
                <div className="hidden text-cyan-300 md:col-span-5 md:block">
                  KIYODEV Engineering
                </div>
              </div>
              <div className="divide-y divide-white/[0.06]">
                {CONTRAST_MATRIX.map((row) => (
                  <div
                    key={row.dimension}
                    className="grid gap-3 px-6 py-5 text-sm md:grid-cols-12 md:items-center md:gap-6"
                  >
                    <div className="font-semibold text-white md:col-span-3">
                      {row.dimension}
                    </div>
                    <div className="text-slate-500 md:col-span-4">{row.outsourcing}</div>
                    <div className="font-medium text-slate-200 md:col-span-5">
                      {row.kiyodev}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#080d18] p-6">
            <div>
              <div className="text-base font-semibold text-white">
                Muốn xem bằng chứng kỹ thuật thực tế?
              </div>
              <p className="mt-1 text-sm text-slate-400">
                Khám phá 7 hệ thống đang chạy thật trong hệ sinh thái KIYO hoặc trải nghiệm R&amp;D
                Lab.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/ecosystem"
                className="btn-kd-primary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white"
              >
                <span>Xem Hệ sinh thái</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/connect"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-slate-200 hover:text-white"
              >
                <span>Kết nối chiến lược</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
