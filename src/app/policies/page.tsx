import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileCheck2, Mail, MessageSquareText, Phone } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import { KIYODEV_POLICIES, KIYOVN_COMPANY_INFO } from "@/lib/legal-policies";

export const metadata: Metadata = {
  title: "Chính sách & Thông tin pháp lý",
  description:
    "Thông tin chủ quản CÔNG TY CỔ PHẦN KIYOVN (MST 5901249295) và đầy đủ 8 chính sách công bố trên kiyodev.com theo Nghị định 248/2026/NĐ-CP.",
};

export default function PoliciesIndexPage() {
  return (
    <SiteShell>
      <div className="bg-[#f5f5f7] py-12 sm:py-16">
        <div className="mx-auto max-w-[1040px] space-y-8 px-5 sm:px-8">
          <header className="space-y-2">
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#0066cc]">
              Thông tin pháp lý nền tảng kiyodev.com
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-[#1d1d1f] sm:text-4xl">
              Chính sách hoạt động &amp; Thông tin chủ quản
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-[#424245]">
              Công bố đầy đủ theo Luật Thương mại điện tử số 122/2025/QH15 và Nghị định số
              248/2026/NĐ-CP ngày 30/06/2026 của Chính phủ.
            </p>
          </header>

          <section className="rounded-md border border-black/[0.08] bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/[0.08] pb-4">
              <h2 className="text-lg font-bold uppercase tracking-tight text-[#1d1d1f]">
                {KIYOVN_COMPANY_INFO.name}
              </h2>
              <a
                href={KIYOVN_COMPANY_INFO.chatUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md bg-[#1d1d1f] px-3.5 py-2 text-xs font-medium text-white transition hover:bg-[#0066cc]"
              >
                <MessageSquareText className="h-3.5 w-3.5" />
                <span>Hỗ trợ trực tuyến 24/7</span>
              </a>
            </div>

            <div className="mt-4 grid gap-3 text-sm text-[#3a3a3c] sm:grid-cols-2">
              <div>
                <strong className="text-[#1d1d1f]">MST / GCN ĐKKD:</strong>{" "}
                <span className="font-mono">{KIYOVN_COMPANY_INFO.taxCode}</span>
              </div>
              <div>
                <strong className="text-[#1d1d1f]">Người đại diện pháp luật:</strong>{" "}
                {KIYOVN_COMPANY_INFO.legalRep}
              </div>
              <div>
                <strong className="text-[#1d1d1f]">Đăng ký lần đầu:</strong>{" "}
                {KIYOVN_COMPANY_INFO.firstIssuedDate} (thay đổi lần 1:{" "}
                {KIYOVN_COMPANY_INFO.firstAmendmentDate})
              </div>
              <div>
                <strong className="text-[#1d1d1f]">Nền tảng:</strong>{" "}
                <Link href="/" className="text-[#0066cc] underline">
                  {KIYOVN_COMPANY_INFO.websiteUrl}
                </Link>
              </div>
              <div className="sm:col-span-2">
                <strong className="text-[#1d1d1f]">Nơi cấp:</strong> {KIYOVN_COMPANY_INFO.issuer}
              </div>
              <div className="sm:col-span-2">
                <strong className="text-[#1d1d1f]">Địa chỉ trụ sở chính:</strong>{" "}
                {KIYOVN_COMPANY_INFO.address}
              </div>
              <div className="flex flex-wrap items-center gap-5 pt-1 sm:col-span-2">
                <a
                  href={`tel:${KIYOVN_COMPANY_INFO.phone}`}
                  className="inline-flex items-center gap-1.5 font-medium text-[#1d1d1f] hover:text-[#0066cc]"
                >
                  <Phone className="h-4 w-4 text-[#0066cc]" />
                  <span>{KIYOVN_COMPANY_INFO.phone}</span>
                </a>
                <a
                  href={`mailto:${KIYOVN_COMPANY_INFO.email}`}
                  className="inline-flex items-center gap-1.5 font-medium text-[#1d1d1f] hover:text-[#0066cc]"
                >
                  <Mail className="h-4 w-4 text-[#0066cc]" />
                  <span>{KIYOVN_COMPANY_INFO.email}</span>
                </a>
              </div>
            </div>
          </section>

          <section className="grid gap-4 sm:grid-cols-2">
            {KIYODEV_POLICIES.map((doc) => (
              <Link
                key={doc.slug}
                href={doc.href}
                className="group flex flex-col justify-between gap-3 rounded-md border border-black/[0.08] bg-white p-5 shadow-sm transition hover:border-[#0066cc]"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#1d1d1f] group-hover:text-[#0066cc]">
                      <FileCheck2 className="h-4 w-4 shrink-0 text-[#0066cc]" />
                      <span>{doc.shortTitle}</span>
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[#86868b] transition group-hover:translate-x-0.5 group-hover:text-[#0066cc]" />
                  </div>
                  <p className="text-xs leading-relaxed text-[#515154]">{doc.summary}</p>
                </div>
              </Link>
            ))}
          </section>
        </div>
      </div>
    </SiteShell>
  );
}
