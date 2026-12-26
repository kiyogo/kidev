"use client";

import { useState } from "react";
import Link from "next/link";
import { ECOSYSTEM_PRODUCTS } from "@/data/ecosystem";
import { CONTRAST_MATRIX, ENGINEERING_PRINCIPLES } from "@/data/manifesto";
import { STACK_LAYERS } from "@/data/stack";
import { EngineeringWorkbench } from "@/components/EngineeringWorkbench";

export function HomeExperience() {
  const [activeSlug, setActiveSlug] = useState("kishop");
  const activeProduct =
    ECOSYSTEM_PRODUCTS.find((p) => p.slug === activeSlug) ?? ECOSYSTEM_PRODUCTS[0];

  return (
    <div>
      {/* ================================================================
          1. OPENING EDITORIAL HERO (GALLERY WHITE #FFFFFF)
          No eyebrow pill, no gradient headline, no blurred neon orbs.
          Pure typographic scale + real studio hardware & live product stage.
      ================================================================ */}
      <section className="bg-white pb-20 pt-14 sm:pt-20 lg:pb-28 lg:pt-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h1 className="text-[34px] font-bold leading-[1.09] tracking-[-0.035em] text-[#0e1116] sm:text-[54px] lg:text-[68px] lg:leading-[1.05]">
                Kiến tạo hệ thống lõi.
                <br />
                Vận hành ở quy mô thật.
              </h1>
            </div>

            <div className="lg:col-span-4 lg:pb-2">
              <p className="text-base leading-relaxed text-[#4b5563]">
                KIYODEV là khối kỹ thuật phần mềm và phòng R&amp;D đứng sau hệ sinh thái KIYO.
                Chúng tôi tự thiết kế kiến trúc, tự viết mã nguồn và trực tiếp vận hành từ tầng
                phần cứng Rust đến các nền tảng tài chính, thương mại và đám mây.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/ecosystem"
                  className="rounded-md bg-[#0e1116] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#1d4ed8]"
                >
                  Xem hệ sinh thái
                </Link>
                <a
                  href="#workbench"
                  className="rounded-md border border-[#d6d5ce] px-5 py-2.5 text-sm font-medium text-[#0e1116] transition hover:border-[#0e1116]"
                >
                  Thử nghiệm trực tiếp
                </a>
              </div>
            </div>
          </div>

          {/* Asymmetric Real Visual Triptych: Hardware Studio + Live Production Systems */}
          <div className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-12 lg:items-stretch">
            <Link
              href="/ecosystem/amdrive"
              className="group flex flex-col overflow-hidden lg:col-span-7"
            >
              <div className="aspect-[16/10] w-full flex-1 overflow-hidden bg-[#f4f3ee] lg:aspect-auto lg:min-h-[420px]">
                <img
                  src="/showcase/amdrive-silicon.jpg"
                  alt="Bảng mạch GPU AMD Polaris cho dự án driver Rust amdrive"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.015]"
                />
              </div>
              <div className="mt-3 flex items-baseline justify-between gap-4 border-t border-[#e4e4df] pt-2.5 text-sm">
                <span className="font-semibold text-[#0e1116] group-hover:text-[#1d4ed8]">
                  amdrive
                </span>
                <span className="text-right text-xs text-[#6b7280] sm:text-sm">
                  Driver GPU AMD Polaris (gfx803) viết bằng #![no_std] Rust
                </span>
              </div>
            </Link>

            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              <Link href="/ecosystem/edgecloud" className="group flex flex-col">
                <div className="aspect-[16/9] overflow-hidden bg-[#f4f3ee] lg:aspect-[21/10]">
                  <img
                    src="/showcase/edgecloud-hardware.jpg"
                    alt="Cụm máy chủ tầng biên EdgeCloud của hệ sinh thái KIYO"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.015]"
                  />
                </div>
                <div className="mt-3 flex items-baseline justify-between gap-4 border-t border-[#e4e4df] pt-2.5 text-sm">
                  <span className="font-semibold text-[#0e1116] group-hover:text-[#1d4ed8]">
                    EdgeCloud &amp; KiyoShield
                  </span>
                  <span className="text-xs text-[#6b7280]">Rust WAF &amp; ALTCHA PoW</span>
                </div>
              </Link>

              <Link href="/ecosystem/kipay" className="group flex flex-col">
                <div className="aspect-[16/9] overflow-hidden border border-[#e4e4df] bg-white lg:aspect-[21/10]">
                  <img
                    src="/showcase/kipay.png"
                    alt="Giao diện thực tế nền tảng thanh toán KiPay tại kipay.vn"
                    className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.015]"
                  />
                </div>
                <div className="mt-3 flex items-baseline justify-between gap-4 border-t border-[#e4e4df] pt-2.5 text-sm">
                  <span className="font-semibold text-[#0e1116] group-hover:text-[#1d4ed8]">
                    KiPay
                  </span>
                  <span className="text-xs text-[#6b7280]">
                    VietQR &amp; NAPAS 247 đang chạy tại kipay.vn
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          2. EDITORIAL THESIS & CONTRAST LEDGER (WARM STONE #F4F3EE)
          Zero rounded cards: pure Swiss hairline broadsheet typography.
      ================================================================ */}
      <section className="border-y border-[#e4e4df] bg-[#f4f3ee] py-20 lg:py-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="text-3xl font-bold leading-tight tracking-[-0.03em] text-[#0e1116] sm:text-4xl">
                KIYODEV không làm web thuê.
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-[#4b5563]">
                Chúng tôi không bán gói website đại trà hay cắt ghép giao diện sẵn. Mỗi nền tảng
                trong hệ sinh thái KIYO đều được kiến trúc để sở hữu trọn vẹn công nghệ lõi và chịu
                trách nhiệm vận hành thực tế lâu dài.
              </p>
              <div className="mt-7">
                <Link
                  href="/manifesto"
                  className="inline-block border-b border-[#0e1116] pb-1 text-sm font-medium text-[#0e1116] transition hover:border-[#1d4ed8] hover:text-[#1d4ed8]"
                >
                  Đọc tuyên ngôn kỹ thuật
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-12 border-b border-[#cfcdc4] pb-3 text-xs font-semibold text-[#6b7280]">
                <div className="col-span-12 sm:col-span-3">Khía cạnh</div>
                <div className="hidden sm:col-span-4 sm:block">Mô hình gia công</div>
                <div className="hidden text-[#0e1116] sm:col-span-5 sm:block">
                  Chuẩn mực KIYODEV
                </div>
              </div>

              <div className="divide-y divide-[#dcdad2]">
                {CONTRAST_MATRIX.map((row) => (
                  <div
                    key={row.dimension}
                    className="grid grid-cols-12 gap-y-2 py-5 text-sm sm:gap-x-6"
                  >
                    <div className="col-span-12 font-semibold text-[#0e1116] sm:col-span-3">
                      {row.dimension}
                    </div>
                    <div className="col-span-12 text-[#6b7280] sm:col-span-4">
                      {row.outsourcing}
                    </div>
                    <div className="col-span-12 font-medium text-[#0e1116] sm:col-span-5">
                      {row.kiyodev}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          3. INTERACTIVE EDITORIAL INDEX + STICKY VISUAL STAGE (#FFFFFF)
          Replaces repetitive AI Bento grid with an authentic studio index.
      ================================================================ */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-4 border-b border-[#e4e4df] pb-8 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#0e1116] sm:text-4xl">
                Hệ sinh thái sản phẩm đang vận hành
              </h2>
              <p className="mt-3 text-base text-[#4b5563]">
                Chọn từng hệ thống bên trái để xem hình ảnh vận hành thực tế và thông số kiến trúc.
              </p>
            </div>
            <Link
              href="/ecosystem"
              className="shrink-0 border-b border-[#0e1116] pb-1 text-sm font-medium text-[#0e1116] transition hover:border-[#1d4ed8] hover:text-[#1d4ed8]"
            >
              Xem toàn bộ 7 hệ thống
            </Link>
          </div>

          <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:items-start">
            {/* Left Typographic Index */}
            <div className="divide-y divide-[#e4e4df] border-b border-[#e4e4df] lg:col-span-5">
              {ECOSYSTEM_PRODUCTS.map((product) => {
                const isActive = product.slug === activeProduct.slug;
                return (
                  <button
                    key={product.slug}
                    type="button"
                    onClick={() => setActiveSlug(product.slug)}
                    onMouseEnter={() => setActiveSlug(product.slug)}
                    className={`group relative block w-full py-5 text-left transition ${
                      isActive ? "pl-4" : "pl-0 hover:pl-2"
                    }`}
                  >
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-y-4 left-0 w-[2px] bg-[#1d4ed8]"
                      />
                    )}
                    <div className="flex items-baseline justify-between gap-3">
                      <span
                        className={`text-xl font-semibold tracking-[-0.02em] transition ${
                          isActive
                            ? "text-[#1d4ed8]"
                            : "text-[#0e1116] group-hover:text-[#1d4ed8]"
                        }`}
                      >
                        {product.name}
                      </span>
                      <span className="text-xs text-[#6b7280]">
                        {product.domain ?? product.category}
                      </span>
                    </div>
                    <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[#4b5563]">
                      {product.tagline}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Right Sticky Visual Stage */}
            <div className="lg:sticky lg:top-24 lg:col-span-7">
              <div className="overflow-hidden border border-[#e4e4df] bg-[#f4f3ee]">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    key={activeProduct.slug}
                    src={activeProduct.image}
                    alt={activeProduct.imageAlt}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-baseline justify-between gap-2 text-xs text-[#6b7280]">
                <span>{activeProduct.imageCaption}</span>
                <span className="font-medium text-[#0e1116]">{activeProduct.status}</span>
              </div>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#374151]">
                {activeProduct.summary}
              </p>

              {/* Plain 3-column hairline spec strip */}
              <div className="mt-6 grid gap-4 border-y border-[#e4e4df] py-4 sm:grid-cols-3">
                {activeProduct.specs.map((spec) => (
                  <div key={spec.label}>
                    <div className="text-xs text-[#6b7280]">{spec.label}</div>
                    <div className="mt-1 text-sm font-semibold text-[#0e1116]">
                      {spec.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-6 text-sm font-medium">
                <Link
                  href={`/ecosystem/${activeProduct.slug}`}
                  className="rounded-md bg-[#0e1116] px-4 py-2.5 text-white transition hover:bg-[#1d4ed8]"
                >
                  Đọc hồ sơ kiến trúc
                </Link>
                {activeProduct.liveUrl && (
                  <a
                    href={activeProduct.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="border-b border-[#0e1116] pb-0.5 text-[#0e1116] transition hover:border-[#1d4ed8] hover:text-[#1d4ed8]"
                  >
                    Mở {activeProduct.domain}
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          4. SWISS INDUSTRIAL 4-LAYER SPEC SHEET (WARM STONE #F4F3EE)
      ================================================================ */}
      <section className="border-t border-[#e4e4df] bg-[#f4f3ee] py-20 lg:py-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-4 pb-10 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#0e1116] sm:text-4xl">
                Làm chủ trọn vẹn từ tầng Silicon đến Giao diện
              </h2>
              <p className="mt-3 text-base text-[#4b5563]">
                Bốn tầng kỹ thuật vận hành xuyên suốt trong các hệ thống của KIYO, không phụ thuộc
                hộp đen.
              </p>
            </div>
            <Link
              href="/stack"
              className="shrink-0 border-b border-[#0e1116] pb-1 text-sm font-medium text-[#0e1116] transition hover:border-[#1d4ed8] hover:text-[#1d4ed8]"
            >
              Xem đặc tả chi tiết
            </Link>
          </div>

          <div className="divide-y divide-[#d4d2ca] border-y border-[#d4d2ca]">
            {STACK_LAYERS.map((layer) => (
              <div key={layer.id} className="grid gap-6 py-9 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-4">
                  <div className="text-xs font-medium text-[#1d4ed8]">{layer.label}</div>
                  <h3 className="mt-2 text-xl font-bold tracking-[-0.02em] text-[#0e1116]">
                    {layer.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4b5563]">
                    {layer.description}
                  </p>
                </div>

                <div className="grid gap-3.5 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
                  {layer.technologies.map((tech) => (
                    <div key={tech.name}>
                      <div className="font-mono text-xs font-semibold text-[#0e1116]">
                        {tech.name}
                      </div>
                      <div className="mt-0.5 text-xs text-[#6b7280]">{tech.role}</div>
                    </div>
                  ))}
                </div>

                <div className="lg:col-span-4">
                  <div className="text-xs font-semibold text-[#0e1116]">
                    Nguyên tắc bắt buộc
                  </div>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#4b5563]">
                    {layer.invariants.map((inv) => (
                      <li key={inv}>{inv}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          5. SINGLE HIGH-CONTRAST CARBON BAND (#0E1116)
          Live Engineering Workbench: proof by real browser execution.
      ================================================================ */}
      <section className="bg-[#0e1116] py-20 text-white lg:py-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
              Kiểm chứng kỹ thuật ngay trên trình duyệt
            </h2>
            <p className="mt-3 text-base leading-relaxed text-neutral-400">
              Thay vì mô tả lý thuyết, bạn có thể trực tiếp chạy mã hóa WebCrypto AES-256-GCM, tạo
              chuỗi VietQR EMVCo kèm CRC-16, giải bài toán SHA-256 ALTCHA PoW và xem đường ống
              biên dịch PTX sang AMDGCN ngay tại đây.
            </p>
          </div>

          <div className="mt-10">
            <EngineeringWorkbench />
          </div>
        </div>
      </section>

      {/* ================================================================
          6. QUIET EDITORIAL CLOSING & STRATEGIC INVITATION (#FFFFFF)
      ================================================================ */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-bold leading-tight tracking-[-0.03em] text-[#0e1116] sm:text-5xl">
              Tận tâm trong từng dòng code.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#4b5563] sm:text-lg">
              Đẳng cấp của một đội ngũ kỹ thuật nằm ở độ tin cậy khi vận hành thực tế, sự minh bạch
              của bằng chứng kiểm thử và chiều sâu kiến trúc phía sau mỗi sản phẩm.
            </p>
          </div>

          <div className="mt-14 grid gap-10 border-t border-[#e4e4df] pt-10 md:grid-cols-3">
            {ENGINEERING_PRINCIPLES.slice(0, 3).map((item) => (
              <div key={item.title}>
                <h3 className="text-base font-bold text-[#0e1116]">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4b5563]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-[#e4e4df] pt-10 md:flex-row md:items-center">
            <div className="max-w-xl">
              <h3 className="text-xl font-bold text-[#0e1116]">
                Hợp tác chiến lược, nghiên cứu R&amp;D hoặc gia nhập đội ngũ lõi
              </h3>
              <p className="mt-1.5 text-sm text-[#4b5563]">
                Trao đổi trực tiếp với đội ngũ kỹ thuật KIYODEV về tích hợp hệ sinh thái KIYO, bài
                toán hạ tầng chuyên sâu hoặc cơ hội đồng hành kỹ sư.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/connect"
                className="rounded-md bg-[#0e1116] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#1d4ed8]"
              >
                Kết nối với KIYODEV
              </Link>
              <Link
                href="/lab"
                className="rounded-md border border-[#d6d5ce] px-6 py-3 text-sm font-medium text-[#0e1116] transition hover:border-[#0e1116]"
              >
                Xem Phòng Lab
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
