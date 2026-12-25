import Link from "next/link";
import { ArrowUpRight, Github } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";

const LIVE_SYSTEMS = [
  { name: "KiPay — VietQR & NAPAS 247", href: "https://kipay.vn" },
  { name: "Kishop — Sàn Giao Dịch Số", href: "https://shop.kiyo.vn" },
  { name: "KiyoMC — NVMe Game Cloud", href: "https://kiyomc.com" },
  { name: "KIYO ERP — Demo Sandbox", href: "https://demo.kiyo.vn" },
];

export function SiteFooter() {
  return (
    <footer className="hairline-top relative border-t border-white/[0.07] bg-[#03050a]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <BrandMark showTagline size="md" />
            <p className="mt-5 max-w-md text-sm leading-relaxed text-slate-400">
              Khối Kỹ thuật Phần mềm &amp; Phòng Nghiên cứu Hệ thống lõi của Hệ sinh thái{" "}
              <span className="text-slate-200">KIYO</span>. Chúng tôi không bán website mẫu gia
              công — chúng tôi kiến tạo, làm chủ và vận hành hạ tầng công nghệ từ tầng Silicon
              đến Giao diện.
            </p>
            <div className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-3.5 py-1.5 font-mono text-[11px] text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
              <span>KIYO CORE INFRASTRUCTURE · OPERATIONAL</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-slate-300">
                Điều hướng
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
                <li>
                  <Link href="/ecosystem" className="transition hover:text-white">
                    Hệ sinh thái sản phẩm
                  </Link>
                </li>
                <li>
                  <Link href="/lab" className="transition hover:text-white">
                    KiyoDev R&amp;D Lab
                  </Link>
                </li>
                <li>
                  <Link href="/stack" className="transition hover:text-white">
                    Kiến trúc toàn tầng
                  </Link>
                </li>
                <li>
                  <Link href="/manifesto" className="transition hover:text-white">
                    Triết lý kỹ thuật
                  </Link>
                </li>
                <li>
                  <Link href="/connect" className="transition hover:text-white">
                    Kết nối chiến lược
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-slate-300">
                Hệ thống vận hành
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
                {LIVE_SYSTEMS.map((sys) => (
                  <li key={sys.href}>
                    <a
                      href={sys.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 transition hover:text-cyan-300"
                    >
                      <span>{sys.name}</span>
                      <ArrowUpRight className="h-3 w-3 opacity-60" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-slate-300">
                Kênh chính thức
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
                <li>
                  <a
                    href="mailto:contact@kiyodev.com"
                    className="transition hover:text-white"
                  >
                    contact@kiyodev.com
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/kiyogo"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 transition hover:text-white"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>github.com/kiyogo</span>
                  </a>
                </li>
                <li className="font-mono text-xs text-slate-500">
                  TP. Hồ Chí Minh · Việt Nam
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] pt-6 font-mono text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} KIYODEV · Engineering Division of KIYO Ecosystem.</p>
          <p className="text-slate-600">NEXT.JS 16 · REACT 19 · TAILWIND V4 · BUILT IN-HOUSE</p>
        </div>
      </div>
    </footer>
  );
}
