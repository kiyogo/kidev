import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ECOSYSTEM_PRODUCTS, getProductBySlug } from "@/data/ecosystem";
import { SiteShell } from "@/components/SiteShell";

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
    title: product.name,
    description: product.shortPitch,
  };
}

export default async function EcosystemDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const others = ECOSYSTEM_PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 2);

  return (
    <SiteShell>
      <article className="bg-white">
        {/* Centered Cinematic Product Header */}
        <header className="mx-auto max-w-[1040px] px-5 pb-12 pt-16 text-center sm:px-8 sm:pt-24">
          <p className="text-xs font-medium tracking-[0.14em] text-[#6e6e73]">
            {product.category} · {product.status}
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-[-0.04em] text-[#1d1d1f] sm:text-6xl">
            {product.name}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-[#6e6e73] sm:text-xl">
            {product.shortPitch}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/services"
              className="rounded-full bg-[#0066cc] px-6 py-2.5 text-sm font-medium text-white transition hover:bg-[#004c99]"
            >
              Đặt triển khai / Mua gói giải pháp
            </Link>
            {product.liveUrl && (
              <a
                href={product.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-[#1d1d1f] px-6 py-2.5 text-sm font-medium text-white transition hover:bg-[#0066cc]"
              >
                Mở {product.domain}
              </a>
            )}
            <Link
              href="/ecosystem"
              className="rounded-full bg-[#f5f5f7] px-6 py-2.5 text-sm font-medium text-[#1d1d1f] transition hover:bg-[#e8e8ed]"
            >
              Tất cả hệ thống
            </Link>
          </div>
        </header>

        {/* Full-Width Studio Visual */}
        <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
          <div className="overflow-hidden rounded-[28px] bg-[#f5f5f7]">
            <div className="aspect-[16/9] w-full">
              <img
                src={product.image}
                alt={product.imageAlt}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Clean 3-Spec Strip */}
        <section className="mx-auto max-w-[1040px] px-5 py-16 sm:px-8">
          <div className="grid gap-8 border-b border-[#e5e5ea] pb-14 text-center sm:grid-cols-3">
            {product.specs.map((spec) => (
              <div key={spec.label}>
                <div className="text-xs font-medium text-[#6e6e73]">{spec.label}</div>
                <div className="mt-1.5 text-lg font-semibold tracking-[-0.02em] text-[#1d1d1f]">
                  {spec.value}
                </div>
              </div>
            ))}
          </div>

          <div className="mx-auto mt-14 max-w-3xl space-y-5 text-base leading-relaxed text-[#424245] sm:text-lg">
            <p className="font-medium text-[#1d1d1f]">{product.summary}</p>
            <p>{product.architectureOverview}</p>
          </div>
        </section>

        {/* Subsystems on Apple Pearl */}
        <section className="bg-[#f5f5f7] py-20 sm:py-24">
          <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
            <h2 className="text-center text-3xl font-semibold tracking-[-0.03em] text-[#1d1d1f] sm:text-4xl">
              Cấu trúc phân hệ.
            </h2>

            <div className="mt-12 grid gap-5 md:grid-cols-2">
              {product.subsystems.map((sub) => (
                <div key={sub.name} className="rounded-[24px] bg-white p-8">
                  <div className="text-xs font-medium text-[#0066cc]">{sub.layer}</div>
                  <h3 className="mt-2 text-xl font-semibold text-[#1d1d1f]">{sub.name}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#6e6e73]">{sub.detail}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-2">
              {product.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-white px-4 py-1.5 font-mono text-xs text-[#1d1d1f]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Next Systems */}
        <section className="bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <h2 className="text-2xl font-semibold tracking-[-0.03em] text-[#1d1d1f] sm:text-3xl">
              Khám phá tiếp.
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {others.map((item) => (
                <Link
                  key={item.slug}
                  href={`/ecosystem/${item.slug}`}
                  className="group relative flex h-[360px] flex-col justify-end overflow-hidden rounded-[28px] bg-[#111216] p-8"
                >
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"
                  />
                  <div className="relative z-10">
                    <h3 className="text-2xl font-semibold text-white">{item.name}</h3>
                    <p className="mt-1.5 text-sm text-[#d2d2d7]">{item.shortPitch}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </article>
    </SiteShell>
  );
}
