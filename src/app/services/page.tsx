import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { ProductCatalogGrid } from "@/components/ProductCatalogGrid";
import { KIYOVN_COMPANY_INFO } from "@/lib/legal-policies";

export const metadata: Metadata = {
  title: "Sản phẩm & Dịch vụ phần mềm đặt trực tuyến",
  description:
    "Bảng giá công khai và đặt mua trực tuyến website doanh nghiệp, nền tảng thương mại điện tử, phần mềm Web App, tích hợp VietQR/hóa đơn điện tử và gói bảo trì SLA từ CÔNG TY CỔ PHẦN KIYOVN.",
};

export default function ServicesPage() {
  return (
    <SiteShell>
      <div className="bg-[#f5f5f7] py-14 sm:py-20">
        <div className="mx-auto max-w-[1280px] space-y-10 px-5 sm:px-8">
          <header className="max-w-3xl space-y-3">
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#0066cc]">
              Danh mục thương mại điện tử trực tiếp · {KIYOVN_COMPANY_INFO.name}
            </p>
            <h1 className="text-3xl font-bold tracking-[-0.03em] text-[#1d1d1f] sm:text-5xl">
              Sản phẩm &amp; Dịch vụ phần mềm đặt trực tuyến
            </h1>
            <p className="text-sm leading-relaxed text-[#515154] sm:text-base">
              Chọn gói thiết kế website, phát triển hệ thống phần mềm, tích hợp VietQR/hóa đơn điện
              tử hoặc bảo trì SLA. Toàn bộ đơn giá công khai bằng VND, xuất hóa đơn điện tử và hỗ
              trợ trực tuyến 24/7.
            </p>
          </header>

          <ProductCatalogGrid showFilters />

          <div className="rounded-md border border-black/[0.08] bg-white p-6 text-sm text-[#424245] sm:flex sm:items-center sm:justify-between">
            <div>
              <div className="font-semibold text-[#1d1d1f]">
                Cần tư vấn cấu hình dự án riêng hoặc tích hợp theo yêu cầu?
              </div>
              <p className="mt-1 text-xs text-[#6e6e73]">
                Liên hệ trực tiếp đội ngũ kỹ sư của {KIYOVN_COMPANY_INFO.name} qua{" "}
                <a
                  href={KIYOVN_COMPANY_INFO.chatUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#0066cc] underline"
                >
                  {KIYOVN_COMPANY_INFO.chatUrl}
                </a>{" "}
                hoặc hotline {KIYOVN_COMPANY_INFO.phone}.
              </p>
            </div>
            <Link
              href="/connect"
              className="mt-4 inline-flex shrink-0 rounded-md bg-[#1d1d1f] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#0066cc] sm:mt-0"
            >
              Gửi yêu cầu tùy chỉnh
            </Link>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
