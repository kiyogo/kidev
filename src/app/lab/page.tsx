import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FlaskConical, Terminal } from "lucide-react";
import { LAB_TRACKS } from "@/data/lab";
import { EngineeringWorkbench } from "@/components/EngineeringWorkbench";
import { SiteShell } from "@/components/SiteShell";
import { SpotlightCard } from "@/components/SpotlightCard";

export const metadata: Metadata = {
  title: "KiyoDev R&D Lab",
  description:
    "Phòng nghiên cứu hệ thống lõi của KIYODEV: Native Rust GPU Driver (amdrive), EdgeCloud Rust WAF + ALTCHA PoW, WebCrypto E2EE & On-Demand Cloud Orchestration.",
};

export default function LabPage() {
  return (
    <SiteShell>
      <div className="relative bg-arch-grid py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-violet-400">
              <FlaskConical className="h-3.5 w-3.5" />
              <span>KIYODEV // R&amp;D LABORATORY</span>
            </div>
            <h1 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Nghiên cứu tầng lõi để{" "}
              <span className="text-kd-gradient">làm chủ giới hạn công nghệ.</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              KiyoDev Lab là nơi chúng tôi theo đuổi các bài toán kỹ thuật khó thực sự: biên dịch
              GPU, mật mã học phía trình duyệt, phòng thủ L7 tốc độ dưới 1ms và tối ưu mật độ tài
              nguyên bare-metal.
            </p>
          </div>

          <div className="mt-14 space-y-6">
            {LAB_TRACKS.map((track) => (
              <SpotlightCard
                key={track.id}
                id={track.id}
                accent="violet"
                crosshairs
                className="scroll-mt-24 p-6 sm:p-8"
              >
                <div className="grid gap-6 lg:grid-cols-12">
                  <div className="lg:col-span-8">
                    <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                      <span className="text-cyan-400">{track.code}</span>
                      <span className="text-slate-600">·</span>
                      <span className="text-slate-400">{track.domain}</span>
                      <span className="rounded-full border border-violet-400/30 bg-violet-400/10 px-2.5 py-0.5 text-[10px] text-violet-200">
                        {track.status}
                      </span>
                    </div>

                    <h2 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-white">
                      {track.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                      {track.summary}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {track.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-400"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#04070f] p-5 lg:col-span-4">
                    <div className="space-y-3.5">
                      <div className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400">
                        <Terminal className="h-3.5 w-3.5 text-cyan-400" />
                        <span>Verified Specs</span>
                      </div>
                      {track.artifacts.map((art) => (
                        <div
                          key={art.label}
                          className="border-t border-white/[0.06] pt-2.5"
                        >
                          <div className="font-mono text-[10px] uppercase text-slate-500">
                            {art.label}
                          </div>
                          <div className="mt-0.5 font-mono text-xs text-slate-200">
                            {art.value}
                          </div>
                        </div>
                      ))}
                    </div>

                    {track.relatedProductSlug && (
                      <Link
                        href={`/ecosystem/${track.relatedProductSlug}`}
                        className="mt-6 inline-flex items-center justify-between rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-2 font-mono text-xs font-medium text-cyan-200 transition hover:bg-cyan-400/20 hover:text-white"
                      >
                        <span>Xem hồ sơ hệ thống</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    )}
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>

          <div className="mt-20">
            <div className="mb-6">
              <div className="font-mono text-xs uppercase tracking-[0.16em] text-cyan-400">
                INTERACTIVE SANDBOX
              </div>
              <h2 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-white sm:text-3xl">
                Kiểm chứng trực tiếp các nguyên lý trên trình duyệt
              </h2>
            </div>
            <EngineeringWorkbench />
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
