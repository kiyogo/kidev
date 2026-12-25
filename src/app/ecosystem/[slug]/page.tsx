import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Layers,
  ShieldAlert,
} from "lucide-react";
import { ECOSYSTEM_PRODUCTS, getProductBySlug } from "@/data/ecosystem";
import { SiteShell } from "@/components/SiteShell";
import { SpotlightCard } from "@/components/SpotlightCard";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return ECOSYSTEM_PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Không tìm thấy hệ thống" };
  return {
    title: `${product.name} — Hồ sơ Kiến trúc`,
    description: product.summary,
  };
}

export default async function EcosystemDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const others = ECOSYSTEM_PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 3);

  return (
    <SiteShell>
      <article className="relative bg-arch-grid py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/ecosystem"
            className="inline-flex items-center gap-2 font-mono text-xs text-slate-400 transition hover:text-cyan-300"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Quay lại Hệ sinh thái KIYO</span>
          </Link>

          {/* Header */}
          <header className="mt-8 rounded-3xl border border-white/[0.1] bg-[#080d18]/95 p-7 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="font-mono text-xs text-cyan-400">
                {product.index} · {product.codename} · {product.category.toUpperCase()}
              </div>
              <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 font-mono text-[11px] text-cyan-200">
                {product.status}
              </span>
            </div>

            <div className="mt-5 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <h1 className="font-[family-name:var(--font-space-grotesk)] text-4xl font-bold tracking-tight text-white sm:text-5xl">
                  {product.name}
                </h1>
                <p className="mt-3 max-w-3xl text-lg leading-relaxed text-slate-300">
                  {product.tagline}
                </p>
              </div>

              {product.liveUrl && (
                <a
                  href={product.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-kd-primary inline-flex shrink-0 items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white"
                >
                  <span>Mở {product.domain}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {product.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-xl border border-white/[0.08] bg-[#04070f] p-4"
                >
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500">
                    {spec.label}
                  </div>
                  <div className="mt-1 font-mono text-sm font-semibold text-white">
                    {spec.value}
                  </div>
                </div>
              ))}
            </div>
          </header>

          {/* Architecture Overview */}
          <section className="mt-10 grid gap-6 lg:grid-cols-12">
            <div className="rounded-2xl border border-white/[0.08] bg-[#080d18]/90 p-6 sm:p-8 lg:col-span-8">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-cyan-400">
                <Cpu className="h-3.5 w-3.5" />
                <span>TỔNG QUAN KIẾN TRÚC</span>
              </div>
              <p className="mt-4 text-base leading-relaxed text-slate-200">
                {product.summary}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-400">
                {product.architectureOverview}
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#080d18]/90 p-6 sm:p-8 lg:col-span-4">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-violet-400">
                <Layers className="h-3.5 w-3.5" />
                <span>TECH STACK</span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {product.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* Subsystems */}
          <section className="mt-10">
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-white">
              Cấu trúc các phân hệ lõi
            </h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {product.subsystems.map((sub, i) => (
                <SpotlightCard key={sub.name} accent={product.accent} className="p-6">
                  <div className="flex items-center justify-between font-mono text-[11px] text-slate-500">
                    <span className="text-cyan-400">
                      SUBSYSTEM 0{i + 1}
                    </span>
                    <span>{sub.layer}</span>
                  </div>
                  <h3 className="mt-2.5 text-lg font-bold text-white">{sub.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {sub.detail}
                  </p>
                </SpotlightCard>
              ))}
            </div>
          </section>

          {/* Engineering Challenges & Solutions */}
          <section className="mt-10">
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-white">
              Bài toán kỹ thuật &amp; lời giải kiến trúc
            </h2>
            <div className="mt-5 space-y-4">
              {product.challenges.map((ch, idx) => (
                <div
                  key={idx}
                  className="grid gap-5 rounded-2xl border border-white/[0.08] bg-[#080d18] p-6 md:grid-cols-2"
                >
                  <div>
                    <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-amber-300">
                      <ShieldAlert className="h-3.5 w-3.5" />
                      <span>Thách thức #{idx + 1}</span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                      {ch.problem}
                    </p>
                  </div>
                  <div className="border-t border-white/[0.07] pt-4 md:border-l md:border-t-0 md:pl-6 md:pt-0">
                    <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-emerald-300">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>Giải pháp KIYODEV</span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-200">
                      {ch.solution}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Related Systems */}
          <section className="mt-16 border-t border-white/[0.08] pt-12">
            <div className="flex items-center justify-between">
              <h2 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-white">
                Các hệ thống khác trong KIYO
              </h2>
              <Link
                href="/ecosystem"
                className="font-mono text-xs text-cyan-300 hover:text-white"
              >
                Xem tất cả →
              </Link>
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {others.map((item) => (
                <Link
                  key={item.slug}
                  href={`/ecosystem/${item.slug}`}
                  className="group rounded-2xl border border-white/[0.08] bg-[#080d18] p-5 transition hover:border-cyan-400/40"
                >
                  <div className="font-mono text-[10px] text-slate-500">
                    {item.index} · {item.category}
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-white">
                      {item.name}
                    </span>
                    <ArrowRight className="h-4 w-4 text-slate-500 transition group-hover:translate-x-1 group-hover:text-cyan-300" />
                  </div>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-400">
                    {item.tagline}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </article>
    </SiteShell>
  );
}
