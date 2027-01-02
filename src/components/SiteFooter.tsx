import Link from "next/link";
import { Mail, MessageSquareText, Phone } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { FOOTER_POLICY_LINKS, KIYOVN_COMPANY_INFO } from "@/lib/legal-policies";

const LIVE_SYSTEMS = [
  { name: "KiPay", href: "https://kipay.vn" },
  { name: "Kishop", href: "https://shop.kiyo.vn" },
  { name: "KiyoMC", href: "https://kiyomc.com" },
  { name: "KiyoCloud", href: "https://cloud.kiyo.vn" },
  { name: "KiyoTech", href: "https://tech.kiyo.vn" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#000000] text-[#98989d]">
      <div className="mx-auto max-w-[1280px] px-5 py-14 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Column 1: Brand + Full Legal Company Info (Điều 4 NĐ 248/2026/NĐ-CP) */}
          <div className="space-y-4 lg:col-span-5">
            <BrandMark tone="dark" />

            <div className="space-y-1.5 text-[13px] leading-relaxed">
              <div className="font-semibold uppercase tracking-wide text-[#f5f5f7]">
                {KIYOVN_COMPANY_INFO.name}
              </div>
              <div>
                <span className="font-medium text-[#d2d2d7]">MST / GCN ĐKKD:</span>{" "}
                <span className="font-mono text-[#f5f5f7]">{KIYOVN_COMPANY_INFO.taxCode}</span>
                <span>
                  {" "}
                  (đăng ký lần đầu {KIYOVN_COMPANY_INFO.firstIssuedDate}, thay đổi lần 1{" "}
                  {KIYOVN_COMPANY_INFO.firstAmendmentDate})
                </span>
              </div>
              <div>
                <span className="font-medium text-[#d2d2d7]">Nơi cấp:</span>{" "}
                {KIYOVN_COMPANY_INFO.issuer}
              </div>
              <div>
                <span className="font-medium text-[#d2d2d7]">Người đại diện theo pháp luật:</span>{" "}
                {KIYOVN_COMPANY_INFO.legalRep}
              </div>
              <div>
                <span className="font-medium text-[#d2d2d7]">Trụ sở chính:</span>{" "}
                {KIYOVN_COMPANY_INFO.address}
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1">
                <a
                  href={`tel:${KIYOVN_COMPANY_INFO.phone}`}
                  className="inline-flex items-center gap-1.5 text-[#f5f5f7] transition hover:text-[#409cff]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#409cff]" />
                  <span>{KIYOVN_COMPANY_INFO.phone}</span>
                </a>
                <a
                  href={`mailto:${KIYOVN_COMPANY_INFO.email}`}
                  className="inline-flex items-center gap-1.5 text-[#f5f5f7] transition hover:text-[#409cff]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#409cff]" />
                  <span>{KIYOVN_COMPANY_INFO.email}</span>
                </a>
              </div>
            </div>

            <div className="pt-1">
              <a
                href={KIYOVN_COMPANY_INFO.chatUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/[0.08] px-3.5 py-2 text-xs font-medium text-white transition hover:bg-white/[0.15]"
              >
                <MessageSquareText className="h-3.5 w-3.5 text-[#409cff]" />
                <span>Chat hỗ trợ trực tuyến 24/7</span>
              </a>
            </div>
          </div>

          {/* Columns 2-4: Navigation + Legal Policies + Connect */}
          <div className="grid grid-cols-1 gap-8 text-[13px] sm:grid-cols-3 lg:col-span-7">
            <div>
              <div className="font-medium text-[#f5f5f7]">Khám phá &amp; Dịch vụ</div>
              <ul className="mt-3.5 space-y-2.5">
                <li>
                  <Link href="/services" className="font-medium text-white transition hover:text-[#409cff]">
                    Sản phẩm &amp; Dịch vụ
                  </Link>
                </li>
                <li>
                  <Link href="/order" className="font-medium text-white transition hover:text-[#409cff]">
                    Giỏ hàng &amp; Đặt hàng
                  </Link>
                </li>
                <li>
                  <Link href="/ecosystem" className="transition hover:text-white">
                    Hệ sinh thái
                  </Link>
                </li>
                <li>
                  <Link href="/lab" className="transition hover:text-white">
                    Phòng Lab
                  </Link>
                </li>
                <li>
                  <Link href="/stack" className="transition hover:text-white">
                    Kiến trúc
                  </Link>
                </li>
                <li>
                  <Link href="/manifesto" className="transition hover:text-white">
                    Tuyên ngôn
                  </Link>
                </li>
                <li>
                  <Link href="/connect" className="transition hover:text-white">
                    Đặt dịch vụ trực tuyến
                  </Link>
                </li>
                {LIVE_SYSTEMS.map((sys) => (
                  <li key={sys.href}>
                    <a
                      href={sys.href}
                      target="_blank"
                      rel="noreferrer"
                      className="transition hover:text-white"
                    >
                      {sys.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="font-medium text-[#f5f5f7]">Chính sách</div>
              <ul className="mt-3.5 space-y-2.5">
                {FOOTER_POLICY_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="transition hover:text-white">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="font-medium text-[#f5f5f7]">Hỗ trợ &amp; Kết nối</div>
              <ul className="mt-3.5 space-y-2.5">
                <li>
                  <a
                    href={KIYOVN_COMPANY_INFO.chatUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#409cff] transition hover:underline"
                  >
                    Chat trực tuyến 24/7
                  </a>
                </li>
                <li>
                  <Link href="/connect" className="transition hover:text-white">
                    Gửi yêu cầu đặt dịch vụ
                  </Link>
                </li>
                <li>
                  <Link href="/policies" className="transition hover:text-white">
                    Trung tâm pháp lý
                  </Link>
                </li>
                <li>
                  <a
                    href={`mailto:${KIYOVN_COMPANY_INFO.email}`}
                    className="transition hover:text-white"
                  >
                    {KIYOVN_COMPANY_INFO.email}
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/kiyogo"
                    target="_blank"
                    rel="noreferrer"
                    className="transition hover:text-white"
                  >
                    GitHub
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-white/[0.08] pt-6 text-[12px] text-[#86868b] sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <span>
              © {new Date().getFullYear()} {KIYOVN_COMPANY_INFO.name} · MST{" "}
              {KIYOVN_COMPANY_INFO.taxCode}
            </span>
            <Link href="/policies" className="transition hover:text-white">
              Pháp lý
            </Link>
            <Link href="/sitemap.xml" className="transition hover:text-white">
              Sơ đồ trang web
            </Link>
          </div>
          <p>Pleiku, Tỉnh Gia Lai, Việt Nam</p>
        </div>
      </div>
    </footer>
  );
}
