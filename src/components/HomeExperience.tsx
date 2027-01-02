"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ECOSYSTEM_PRODUCTS } from "@/data/ecosystem";
import { EngineeringWorkbench } from "@/components/EngineeringWorkbench";
import { ProductCatalogGrid } from "@/components/ProductCatalogGrid";

const CAROUSEL_SLUGS = ["kishop", "kiyomc", "kiyo-erp", "kiyo-identity"];

const STATS = [
  { value: "7", label: "Hệ thống lõi" },
  { value: "4", label: "Tầng làm chủ" },
  { value: "78", label: "Ngân hàng kết nối" },
  { value: "100%", label: "Tự vận hành" },
];

export function HomeExperience() {
  const heroRef = useRef<HTMLElement>(null);
  const amdriveRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroScale = useTransform(heroProgress, [0, 1], [1, 1.09]);
  const heroImageY = useTransform(heroProgress, [0, 1], ["0%", "8%"]);
  const heroTextOpacity = useTransform(heroProgress, [0, 0.7], [1, 0.15]);

  const { scrollYProgress: amdriveProgress } = useScroll({
    target: amdriveRef,
    offset: ["start end", "end start"],
  });
  const amdriveScale = useTransform(amdriveProgress, [0, 0.5, 1], [1.06, 1, 1.03]);

  const carouselItems = CAROUSEL_SLUGS.map((slug) =>
    ECOSYSTEM_PRODUCTS.find((p) => p.slug === slug)
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));

  const scrollCarousel = (dir: -1 | 1) => {
    const el = carouselRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 680, behavior: "smooth" });
  };

  return (
    <div className="bg-black">
      {/* ================================================================
          CHAPTER 1: 100VH FULL-BLEED CINEMATIC HERO (APPLE / POLESTAR)
      ================================================================ */}
      <section
        ref={heroRef}
        className="relative flex h-[100svh] min-h-[700px] max-h-[980px] w-full flex-col items-center justify-start overflow-hidden bg-[#040507] px-5 pt-28 text-center sm:pt-32 lg:pt-36"
      >
        <motion.div
          style={{ scale: heroScale, y: heroImageY }}
          className="pointer-events-none absolute inset-0"
        >
          <img
            src="/showcase/hero-monolith.jpg"
            alt="KIYODEV Sovereign Systems Computing Monolith"
            className="h-full w-full object-cover object-bottom"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#040507]/70 via-[#040507]/20 to-black/50"
          />
        </motion.div>

        <motion.div
          style={{ opacity: heroTextOpacity }}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mx-auto max-w-4xl"
        >
          <p className="text-xs font-medium tracking-[0.26em] text-[#a1a1a6]">KIYODEV</p>

          <h1 className="mt-4 text-[34px] font-semibold leading-[1.06] tracking-[-0.04em] text-[#f5f5f7] sm:text-[64px] lg:text-[84px] lg:leading-[1.03]">
            Kiến tạo hệ thống lõi.
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base font-normal leading-relaxed text-[#a1a1a6] sm:text-xl">
            Khối kỹ thuật phần mềm đứng sau toàn bộ hệ sinh thái KIYO.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/services"
              className="rounded-full bg-[#0066cc] px-7 py-3 text-sm font-medium text-white transition hover:bg-[#0077ed]"
            >
              Sản phẩm &amp; Đặt hàng trực tuyến
            </Link>
            <Link
              href="/ecosystem"
              className="rounded-full bg-[#f5f5f7] px-7 py-3 text-sm font-medium text-[#1d1d1f] transition hover:bg-white"
            >
              Khám phá hệ sinh thái
            </Link>
            <a
              href="#workbench"
              className="rounded-full border border-white/25 bg-white/[0.06] px-7 py-3 text-sm font-medium text-[#f5f5f7] backdrop-blur-md transition hover:border-white/50 hover:bg-white/[0.12]"
            >
              Trải nghiệm Phòng Lab
            </a>
          </div>
        </motion.div>
      </section>

      {/* ================================================================
          CHAPTER 2: DIRECT E-COMMERCE PRODUCTS & SERVICES CATALOG (#F5F5F7)
      ================================================================ */}
      <section id="san-pham" className="bg-[#f5f5f7] py-20 sm:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#0066cc]">
                CÔNG TY CỔ PHẦN KIYOVN · ĐẶT HÀNG TRỰC TUYẾN
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#1d1d1f] sm:text-5xl">
                Sản phẩm &amp; Dịch vụ phần mềm
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#515154] sm:text-base">
                Mọi sản phẩm website, phần mềm quản trị, tích hợp VietQR và gói vận hành SLA đều
                niêm yết giá minh bạch bằng VND, đặt mua trực tuyến và xuất hóa đơn điện tử đầy đủ.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex shrink-0 items-center text-sm font-semibold text-[#0066cc] hover:underline"
            >
              Xem toàn bộ bảng giá ›
            </Link>
          </div>

          <ProductCatalogGrid compact showFilters />

          <div className="mx-auto mt-16 grid max-w-3xl grid-cols-2 gap-y-10 border-t border-black/[0.08] pt-14 text-center sm:grid-cols-4">
            {STATS.map((item) => (
              <div key={item.label}>
                <div className="text-4xl font-semibold tracking-[-0.04em] text-[#1d1d1f] sm:text-5xl">
                  {item.value}
                </div>
                <div className="mt-2 text-xs font-medium text-[#6e6e73] sm:text-sm">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          CHAPTER 3: FULL-WIDTH HARDWARE SHOWCASE: AMDRIVE (#FFFFFF)
      ================================================================ */}
      <section className="bg-white pt-24 pb-16 sm:pt-32 sm:pb-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-4xl font-semibold tracking-[-0.035em] text-[#1d1d1f] sm:text-6xl">
              amdrive.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#6e6e73] sm:text-xl">
              Driver GPU AMD Polaris viết bằng Rust thuần và trình biên dịch PTX bản địa.
            </p>
            <div className="mt-5 flex items-center justify-center gap-7 text-sm font-medium text-[#0066cc] sm:text-base">
              <Link href="/ecosystem/amdrive" className="hover:underline">
                Tìm hiểu thêm ›
              </Link>
              <Link href="/lab#amdrive-compiler" className="hover:underline">
                Hồ sơ R&amp;D ›
              </Link>
            </div>
          </div>

          <div
            ref={amdriveRef}
            className="mt-12 overflow-hidden rounded-[28px] bg-[#f1f0eb] sm:mt-16"
          >
            <motion.div style={{ scale: amdriveScale }} className="aspect-[16/9] w-full">
              <img
                src="/showcase/amdrive-silicon.jpg"
                alt="Bảng mạch GPU AMD Polaris cho dự án driver Rust amdrive"
                className="h-full w-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================================================================
          CHAPTER 4: TWIN CINEMATIC FEATURE TILES: EDGECLOUD & KIPAY
      ================================================================ */}
      <section className="bg-white pb-24 sm:pb-32">
        <div className="mx-auto grid max-w-[1360px] gap-5 px-4 sm:px-6 lg:grid-cols-2">
          {/* Tile 1: EdgeCloud */}
          <Link
            href="/ecosystem/edgecloud"
            className="group relative flex h-[520px] flex-col justify-between overflow-hidden rounded-[28px] bg-[#e9e8e3] p-8 sm:h-[620px] sm:p-11"
          >
            <img
              src="/showcase/edgecloud-hardware.jpg"
              alt="Cụm máy chủ bảo mật tầng biên EdgeCloud"
              className="absolute inset-0 h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/15 to-black/60"
            />

            <div className="relative z-10 max-w-md">
              <h3 className="text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
                EdgeCloud.
              </h3>
              <p className="mt-2.5 text-base leading-relaxed text-white/85">
                Tường lửa tầng biên viết bằng Rust, lọc L7 flood và xác thực ALTCHA PoW.
              </p>
            </div>

            <div className="relative z-10 text-sm font-medium text-[#2997ff] group-hover:underline">
              Xem kiến trúc ›
            </div>
          </Link>

          {/* Tile 2: KiPay */}
          <Link
            href="/ecosystem/kipay"
            className="group relative flex h-[520px] flex-col justify-between overflow-hidden rounded-[28px] bg-[#efede7] p-8 sm:h-[620px] sm:p-11"
          >
            <img
              src="/showcase/kipay-studio.jpg"
              alt="Thiết bị thanh toán VietQR tối giản KiPay"
              className="absolute inset-0 h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-[#f5f3ee]/90 via-transparent to-black/55"
            />

            <div className="relative z-10 max-w-md">
              <h3 className="text-3xl font-semibold tracking-[-0.03em] text-[#1d1d1f] sm:text-4xl">
                KiPay.
              </h3>
              <p className="mt-2.5 text-base leading-relaxed text-[#1d1d1f]/80">
                Thanh toán VietQR về thẳng tài khoản, kết nối 78 ngân hàng Việt Nam.
              </p>
            </div>

            <div className="relative z-10 flex items-center gap-6 text-sm font-medium text-white">
              <span className="group-hover:underline">Tìm hiểu thêm ›</span>
              <span className="text-white/80">kipay.vn</span>
            </div>
          </Link>
        </div>
      </section>

      {/* ================================================================
          CHAPTER 5: DARK STUDIO HORIZONTAL PRODUCT CAROUSEL (#000000)
      ================================================================ */}
      <section className="bg-black py-28 text-white sm:py-36">
        <div className="mx-auto flex max-w-[1280px] items-end justify-between gap-6 px-5 sm:px-8">
          <div>
            <h2 className="text-3xl font-semibold tracking-[-0.035em] text-[#f5f5f7] sm:text-5xl">
              Toàn cảnh hệ sinh thái.
            </h2>
            <p className="mt-3 text-base text-[#86868b] sm:text-lg">
              Thương mại số, Game Cloud, ERP cô lập và hạ tầng định danh tự chủ.
            </p>
          </div>

          <div className="hidden items-center gap-2.5 sm:flex">
            <button
              type="button"
              onClick={() => scrollCarousel(-1)}
              aria-label="Trượt sang trái"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollCarousel(1)}
              aria-label="Trượt sang phải"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div
          ref={carouselRef}
          className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-4 sm:mt-14 sm:px-8 lg:px-[max(2rem,calc((100vw-1280px)/2+2rem))]"
        >
          {carouselItems.map((product) => (
            <Link
              key={product.slug}
              href={`/ecosystem/${product.slug}`}
              className="group relative flex h-[440px] w-[86vw] shrink-0 snap-center flex-col justify-end overflow-hidden rounded-[28px] bg-[#111216] p-8 sm:h-[520px] sm:w-[640px] sm:p-11 lg:w-[760px]"
            >
              <img
                src={product.image}
                alt={product.imageAlt}
                className="absolute inset-0 h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent"
              />

              <div className="relative z-10 max-w-lg">
                {product.domain && (
                  <div className="mb-2 text-xs font-medium tracking-wide text-[#a1a1a6]">
                    {product.domain}
                  </div>
                )}
                <h3 className="text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
                  {product.name}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#d2d2d7] sm:text-base">
                  {product.shortPitch}
                </p>
                <div className="mt-5 text-sm font-medium text-[#2997ff] group-hover:underline">
                  Khám phá kiến trúc ›
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mx-auto mt-10 max-w-[1280px] px-5 sm:px-8">
          <Link
            href="/ecosystem"
            className="text-sm font-medium text-[#2997ff] hover:underline sm:text-base"
          >
            Xem toàn bộ 7 hệ thống của KIYO ›
          </Link>
        </div>
      </section>

      {/* ================================================================
          CHAPTER 6: LIVE ENGINEERING CONSOLE (APPLE PEARL #F5F5F7)
      ================================================================ */}
      <section className="bg-[#f5f5f7] py-28 sm:py-36">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-semibold tracking-[-0.035em] text-[#1d1d1f] sm:text-5xl">
              Kiểm chứng trực tiếp.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#6e6e73] sm:text-lg">
              Chạy thật WebCrypto E2EE, tạo chuỗi VietQR EMVCo, giải SHA-256 PoW và xem đường ống
              amdrive ngay trên trình duyệt.
            </p>
          </div>

          <div className="mt-12">
            <EngineeringWorkbench />
          </div>
        </div>
      </section>

      {/* ================================================================
          CHAPTER 7: MONUMENTAL POLESTAR CLOSING HORIZON (#000000)
      ================================================================ */}
      <section className="bg-black py-32 text-center sm:py-40">
        <div className="mx-auto max-w-3xl px-6">
          <img
            src="/brand/kiyodev-mark.png"
            alt="KIYODEV"
            width={44}
            height={44}
            className="mx-auto h-11 w-11 object-contain"
          />
          <h2 className="mt-7 text-4xl font-semibold leading-[1.06] tracking-[-0.04em] text-[#f5f5f7] sm:text-6xl">
            Tận tâm trong từng dòng code.
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-[#86868b] sm:text-lg">
            Đồng hành cùng KIYODEV trong hợp tác công nghệ chiến lược, nghiên cứu R&amp;D hoặc gia
            nhập đội ngũ lõi.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/connect"
              className="rounded-full bg-[#f5f5f7] px-7 py-3 text-sm font-medium text-[#1d1d1f] transition hover:bg-white"
            >
              Kết nối với KIYODEV
            </Link>
            <Link
              href="/manifesto"
              className="rounded-full border border-white/20 px-7 py-3 text-sm font-medium text-[#f5f5f7] transition hover:border-white/45"
            >
              Đọc tuyên ngôn
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
