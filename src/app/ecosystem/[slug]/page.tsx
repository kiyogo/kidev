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
    title: `${product.name}: Hồ sơ Kiến trúc`,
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
      <article className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-12">
          <Link
            href="/ecosystem"
            className="text-sm text-[#4b5563] transition hover:text-[#1d4ed8]"
          >
            Quay lại Hệ sinh thái KIYO
          </Link>

          <header className="mt-8 border-b border-[#e4e4df] pb-10">
            <div className="flex flex-wrap items-center gap-3 text-xs text-[#6b7280]">
              <span className="font-medium text-[#1d4ed8]">{product.category}</span>
              <span>·</span>
              <span>{product.status}</span>
              {product.domain && (
                <>
                  <span>·</span>
                  <span className="font-mono text-[#0e1116]">{product.domain}</span>
                </>
              )}
            </div>

            <div className="mt-4 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div className="max-w-3xl">
                <h1 className="text-4xl font-bold leading-tight tracking-[-0.035em] text-[#0e1116] sm:text-5xl">
                  {product.name}
                </h1>
                <p className="mt-4 text-lg leading-relaxed text-[#4b5563]">{product.tagline}</p>
              </div>

              {product.liveUrl && (
                <a
                  href={product.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="shrink-0 rounded-md bg-[#0e1116] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#1d4ed8]"
                >
                  Mở {product.domain}
                </a>
              )}
            </div>

            <div className="mt-8 grid gap-6 border-t border-[#e4e4df] pt-6 sm:grid-cols-3">
              {product.specs.map((spec) => (
                <div key={spec.label}>
                  <div className="text-xs text-[#6b7280]">{spec.label}</div>
                  <div className="mt-1 text-sm font-semibold text-[#0e1116]">{spec.value}</div>
                </div>
              ))}
            </div>
          </header>

          {/* Real Full-Bleed Visual */}
          <figure className="mt-10">
            <div className="overflow-hidden border border-[#e4e4df] bg-[#f4f3ee]">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={product.image}
                  alt={product.imageAlt}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
            <figcaption className="mt-2.5 text-xs text-[#6b7280]">
              {product.imageCaption}
            </figcaption>
          </figure>

          {/* Architectural Overview + Tech Stack */}
          <section className="mt-14 grid gap-10 border-b border-[#e4e4df] pb-14 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h2 className="text-2xl font-bold tracking-[-0.025em] text-[#0e1116]">
                Tổng quan kiến trúc
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#374151]">{product.summary}</p>
              <p className="mt-4 text-base leading-relaxed text-[#4b5563]">
                {product.architectureOverview}
              </p>
            </div>

            <div className="lg:col-span-4">
              <h3 className="text-sm font-semibold text-[#0e1116]">Công nghệ cốt lõi</h3>
              <ul className="mt-4 divide-y divide-[#e4e4df] border-y border-[#e4e4df] font-mono text-xs text-[#374151]">
                {product.techStack.map((tech) => (
                  <li key={tech} className="py-2.5">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Subsystems */}
          <section className="mt-14 border-b border-[#e4e4df] pb-14">
            <h2 className="text-2xl font-bold tracking-[-0.025em] text-[#0e1116]">
              Cấu trúc phân hệ lõi
            </h2>
            <div className="mt-8 grid gap-x-10 gap-y-8 md:grid-cols-2">
              {product.subsystems.map((sub) => (
                <div key={sub.name} className="border-t border-[#e4e4df] pt-5">
                  <div className="text-xs font-medium text-[#1d4ed8]">{sub.layer}</div>
                  <h3 className="mt-1.5 text-lg font-bold text-[#0e1116]">{sub.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4b5563]">{sub.detail}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Engineering Challenges */}
          <section className="mt-14">
            <h2 className="text-2xl font-bold tracking-[-0.025em] text-[#0e1116]">
              Bài toán kỹ thuật và hướng giải quyết
            </h2>
            <div className="mt-6 divide-y divide-[#e4e4df] border-y border-[#e4e4df]">
              {product.challenges.map((ch, idx) => (
                <div key={idx} className="grid gap-6 py-7 md:grid-cols-2 md:gap-10">
                  <div>
                    <div className="text-xs font-semibold text-[#6b7280]">Bài toán thực tế</div>
                    <p className="mt-2 text-sm leading-relaxed text-[#374151]">{ch.problem}</p>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-[#1d4ed8]">
                      Giải pháp kiến trúc KIYODEV
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#0e1116]">{ch.solution}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Related Systems */}
          <section className="mt-16 border-t border-[#e4e4df] pt-12">
            <div className="flex items-baseline justify-between">
              <h2 className="text-xl font-bold text-[#0e1116]">Các hệ thống khác trong KIYO</h2>
              <Link href="/ecosystem" className="text-sm font-medium text-[#1d4ed8]">
                Xem tất cả
              </Link>
            </div>
            <div className="mt-6 grid gap-8 md:grid-cols-3">
              {others.map((item) => (
                <Link key={item.slug} href={`/ecosystem/${item.slug}`} className="group block">
                  <div className="aspect-[16/10] overflow-hidden border border-[#e4e4df] bg-[#f4f3ee]">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="mt-3 text-base font-bold text-[#0e1116] group-hover:text-[#1d4ed8]">
                    {item.name}
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#4b5563]">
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
