"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
  FlaskConical,
  Layers,
  ShieldCheck,
  Sparkles,
  Terminal,
} from "lucide-react";
import { ECOSYSTEM_PRODUCTS, type EcosystemProduct } from "@/data/ecosystem";
import { CONTRAST_MATRIX, ENGINEERING_PRINCIPLES } from "@/data/manifesto";
import { EngineeringWorkbench } from "@/components/EngineeringWorkbench";
import { SignalCanvas } from "@/components/SignalCanvas";
import { SpotlightCard } from "@/components/SpotlightCard";
import { StackExplorer } from "@/components/StackExplorer";
import { SystemTopology } from "@/components/SystemTopology";

const STATUS_STYLE: Record<EcosystemProduct["status"], string> = {
  Production: "border-emerald-400/25 bg-emerald-400/10 text-emerald-300",
  "Active R&D": "border-cyan-400/30 bg-cyan-400/10 text-cyan-300",
  "Core Infrastructure": "border-violet-400/30 bg-violet-400/10 text-violet-300",
};

const PROOF_STRIPS = [
  {
    code: "01",
    metric: "7 Hệ thống lõi",
    detail: "Từ driver GPU Rust, Edge WAF đến Fintech & Multi-Portal",
  },
  {
    code: "02",
    metric: "Full-Stack Ownership",
    detail: "Tự làm chủ từ Silicon/Linux Kernel đến Next.js 16 & Native Mobile",
  },
  {
    code: "03",
    metric: "Zero-Plaintext & PoW",
    detail: "WebCrypto E2EE, Dual-Layer SSO & Rust ALTCHA Shield",
  },
  {
    code: "04",
    metric: "Evidence-First",
    detail: "Kiểm chứng vi sai SHA-256 & ULP, không tuyên bố suông",
  },
];

export function HomeExperience() {
  return (
    <div className="relative overflow-hidden">
      {/* ================================================================
          SECTION 1: CINEMATIC OBSIDIAN HERO + LIVE SYSTEM TOPOLOGY
      ================================================================ */}
      <section className="relative border-b border-white/[0.07] bg-arch-grid">
        <SignalCanvas />

        {/* Atmospheric KD Optical Ambient Blooms */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 left-1/4 h-[520px] w-[520px] rounded-full bg-cyan-500/[0.11] blur-[130px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-12 h-[480px] w-[480px] rounded-full bg-fuchsia-600/[0.09] blur-[140px]"
        />

        <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 lg:px-8 lg:pb-28 lg:pt-24">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Command Headline */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <div className="inline-flex items-center gap-2.5 rounded-full border border-cyan-400/25 bg-cyan-400/[0.07] px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-[0.12em] text-cyan-200">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
                <span>SOVEREIGN ENGINEERING &amp; SYSTEMS R&amp;D</span>
              </div>

              <h1 className="mt-6 font-[family-name:var(--font-space-grotesk)] text-4xl font-bold leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl lg:text-[56px]">
                Chúng tôi không làm web thuê.{" "}
                <span className="text-kd-gradient">
                  Chúng tôi kiến tạo hệ thống lõi.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                <strong className="font-semibold text-white">KIYODEV</strong> là khối kỹ thuật
                phần mềm và phòng R&amp;D đứng sau hệ sinh thái{" "}
                <strong className="font-semibold text-white">KIYO</strong> — trực tiếp thiết kế,
                viết mã và vận hành từ driver GPU <code className="font-mono text-cyan-300">Rust</code>,
                WAF tầng biên đến nền tảng Fintech, Thương mại số và Cloud.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/ecosystem"
                  className="btn-kd-primary inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white transition"
                >
                  <span>Khám phá Hệ sinh thái</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <a
                  href="#workbench"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-medium text-slate-200 transition hover:border-cyan-400/40 hover:bg-white/[0.08] hover:text-white"
                >
                  <Terminal className="h-4 w-4 text-cyan-400" />
                  <span>Trải nghiệm Workbench thật</span>
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/[0.08] pt-6 font-mono text-xs text-slate-400">
                <span className="inline-flex items-center gap-2">
                  <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
                  Tận tâm trong từng dòng code
                </span>
                <span className="text-slate-600">·</span>
                <span>Nhấn ⌘K để điều hướng nhanh</span>
              </div>
            </motion.div>

            {/* Right Interactive System Topology */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <SystemTopology />
            </motion.div>
          </div>

          {/* Bottom Proof Strip */}
          <div className="mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {PROOF_STRIPS.map((item) => (
              <div
                key={item.code}
                className="rounded-xl border border-white/[0.07] bg-[#070b15]/80 p-4 backdrop-blur-md"
              >
                <div className="font-mono text-[10px] text-cyan-400/80">
                  SPEC // {item.code}
                </div>
                <div className="mt-1.5 font-[family-name:var(--font-space-grotesk)] text-base font-bold text-white">
                  {item.metric}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 2: FLAGSHIP ECOSYSTEM BENTO (PROOF BY REAL SYSTEMS)
      ================================================================ */}
      <section className="hairline-top relative py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-cyan-400">
                <Cpu className="h-3.5 w-3.5" />
                <span>HỆ SINH THÁI KIYO · PRODUCTION &amp; R&amp;D</span>
              </div>
              <h2 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Đẳng cấp được chứng minh bằng hệ thống đang chạy thật.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-400">
                Không có dự án giả lập hay khách hàng tưởng tượng. Mọi nền tảng dưới đây đều do
                KIYODEV kiến trúc, xây dựng từ lõi và trực tiếp vận hành.
              </p>
            </div>

            <Link
              href="/ecosystem"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-white/12 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-cyan-400/40 hover:text-white"
            >
              <span>Xem toàn bộ 7 hệ thống</span>
              <ArrowUpRight className="h-4 w-4 text-cyan-400" />
            </Link>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {ECOSYSTEM_PRODUCTS.map((product) => (
              <SpotlightCard
                key={product.slug}
                accent={product.accent}
                crosshairs
                className={
                  product.bentoSpan === "wide" ? "md:col-span-2 lg:col-span-2" : ""
                }
              >
                <div className="flex h-full flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 font-mono text-[11px] text-slate-500">
                        <span className="text-cyan-400">{product.index}</span>
                        <span>/</span>
                        <span>{product.category.toUpperCase()}</span>
                      </div>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium ${STATUS_STYLE[product.status]}`}
                      >
                        {product.status}
                      </span>
                    </div>

                    <div className="mt-4 flex items-baseline justify-between gap-3">
                      <h3 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold tracking-tight text-white">
                        {product.name}
                      </h3>
                      {product.domain && (
                        <span className="font-mono text-xs text-slate-400">
                          {product.domain}
                        </span>
                      )}
                    </div>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                      {product.tagline}
                    </p>

                    <div className="mt-5 grid gap-2 sm:grid-cols-3">
                      {product.specs.map((spec) => (
                        <div
                          key={spec.label}
                          className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2"
                        >
                          <div className="font-mono text-[10px] uppercase text-slate-500">
                            {spec.label}
                          </div>
                          <div className="mt-0.5 truncate font-mono text-xs text-slate-200">
                            {spec.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {product.techStack.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-slate-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-3">
                      {product.liveUrl && (
                        <a
                          href={product.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-xs text-slate-400 transition hover:text-white"
                        >
                          <span>Live</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                      <Link
                        href={`/ecosystem/${product.slug}`}
                        className="inline-flex items-center gap-1 font-mono text-xs font-medium text-cyan-300 transition hover:text-white"
                      >
                        <span>Kiến trúc</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 3: LIVE INTERACTIVE ENGINEERING WORKBENCH
      ================================================================ */}
      <section className="hairline-top relative bg-[#050811] py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-violet-400">
              <FlaskConical className="h-3.5 w-3.5" />
              <span>LIVE ENGINEERING SANDBOX</span>
            </div>
            <h2 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Đừng chỉ đọc lời giới thiệu. Hãy kiểm chứng trực tiếp.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-400">
              Chạy thử mã hóa đầu cuối WebCrypto AES-256-GCM, sinh payload EMVCo VietQR kèm CRC-16,
              giải bài toán SHA-256 ALTCHA PoW và xem đường ống dịch PTX → AMDGCN ngay trên trình
              duyệt này.
            </p>
          </div>

          <div className="mt-10">
            <EngineeringWorkbench />
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 4: FULL-STACK DEPTH (SILICON TO PIXEL)
      ================================================================ */}
      <section className="hairline-top relative py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-blue-400">
                <Layers className="h-3.5 w-3.5" />
                <span>SILICON → PIXEL ARCHITECTURE</span>
              </div>
              <h2 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Làm chủ trọn vẹn 4 tầng công nghệ, không hộp đen.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-400">
                Sự khác biệt của một engineering house thực thụ nằm ở chiều sâu: khi xảy ra bài toán
                hiệu năng, bảo mật hay phần cứng, chúng tôi có đủ năng lực đi xuống tận tầng thấp
                nhất để giải quyết tận gốc.
              </p>
            </div>

            <Link
              href="/stack"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-white/12 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-cyan-400/40 hover:text-white"
            >
              <span>Xem đặc tả toàn tầng</span>
              <ArrowRight className="h-4 w-4 text-cyan-400" />
            </Link>
          </div>

          <div className="mt-12">
            <StackExplorer />
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 5: SOVEREIGN ENGINEERING VS OUTSOURCING + MANIFESTO
      ================================================================ */}
      <section className="hairline-top relative bg-[#050811] py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-fuchsia-400">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>ENGINEERING MANIFESTO</span>
            </div>
            <h2 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Vì sao KIYODEV khác hoàn toàn mô hình &ldquo;code thuê&rdquo;.
            </h2>
          </div>

          {/* Crisp Side-by-Side Comparison */}
          <div className="mt-10 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#080d18]">
            <div className="grid border-b border-white/[0.08] bg-white/[0.02] px-6 py-3.5 font-mono text-xs uppercase tracking-[0.14em] md:grid-cols-12">
              <div className="text-slate-400 md:col-span-3">Tiêu chí</div>
              <div className="hidden text-slate-500 md:col-span-4 md:block">
                Mô hình gia công / Code thuê
              </div>
              <div className="hidden text-cyan-300 md:col-span-5 md:block">
                Chuẩn mực KIYODEV Engineering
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
                  <div className="text-slate-500 md:col-span-4">
                    <span className="mb-1 block font-mono text-[10px] uppercase text-slate-600 md:hidden">
                      Code thuê
                    </span>
                    {row.outsourcing}
                  </div>
                  <div className="font-medium text-slate-200 md:col-span-5">
                    <span className="mb-1 block font-mono text-[10px] uppercase text-cyan-400 md:hidden">
                      KIYODEV
                    </span>
                    {row.kiyodev}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 6 Engineering Principles */}
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {ENGINEERING_PRINCIPLES.map((p) => (
              <SpotlightCard key={p.number} accent="blue" className="p-6">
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
        </div>
      </section>

      {/* ================================================================
          SECTION 6: STRATEGIC COLLABORATION CTA (NO CHEAP AGENCY FORM)
      ================================================================ */}
      <section className="hairline-top relative py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-white/[0.12] bg-gradient-to-br from-[#0b1326] via-[#080d18] to-[#120b24] p-8 text-center sm:p-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-cyan-500/20 blur-[100px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-fuchsia-500/20 blur-[100px]"
            />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-cyan-200">
                <span>STRATEGIC PARTNERSHIP · R&amp;D · TALENT</span>
              </div>

              <h2 className="mx-auto mt-5 max-w-2xl font-[family-name:var(--font-space-grotesk)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Đồng hành cùng KIYODEV trên những bài toán kỹ thuật xứng tầm.
              </h2>

              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Chúng tôi luôn rộng mở với hợp tác chiến lược về hạ tầng, tích hợp hệ sinh thái
                KIYO, nghiên cứu R&amp;D chuyên sâu và những kỹ sư ám ảnh bởi chất lượng mã nguồn.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                <Link
                  href="/connect"
                  className="btn-kd-primary inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white transition"
                >
                  <span>Kết nối với đội ngũ lõi</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/lab"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-medium text-slate-200 transition hover:border-cyan-400/40 hover:text-white"
                >
                  <span>Đọc hồ sơ R&amp;D Lab</span>
                  <ArrowUpRight className="h-4 w-4 text-cyan-400" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
