import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";

const LIVE_SYSTEMS = [
  { name: "KiPay (kipay.vn)", href: "https://kipay.vn" },
  { name: "Kishop (shop.kiyo.vn)", href: "https://shop.kiyo.vn" },
  { name: "KiyoMC Cloud (kiyomc.com)", href: "https://kiyomc.com" },
  { name: "KIYO ERP Demo (demo.kiyo.vn)", href: "https://demo.kiyo.vn" },
];

export function SiteFooter() {
  return (
    <footer className="bg-[#0e1116] text-neutral-300">
      <div className="mx-auto max-w-[1360px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <BrandMark tone="dark" showTagline />
            <p className="mt-6 max-w-md text-sm leading-relaxed text-neutral-400">
              Khối Kỹ thuật Phần mềm và Phòng Nghiên cứu Hệ thống lõi của Hệ sinh thái KIYO. Chúng
              tôi kiến tạo, làm chủ và vận hành hạ tầng phần mềm từ tầng phần cứng đến sản phẩm
              cuối.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="text-xs font-semibold text-white">Chuyên mục</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-neutral-400">
                <li>
                  <Link href="/ecosystem" className="transition hover:text-white">
                    Hệ sinh thái
                  </Link>
                </li>
                <li>
                  <Link href="/lab" className="transition hover:text-white">
                    Phòng Lab R&amp;D
                  </Link>
                </li>
                <li>
                  <Link href="/stack" className="transition hover:text-white">
                    Kiến trúc công nghệ
                  </Link>
                </li>
                <li>
                  <Link href="/manifesto" className="transition hover:text-white">
                    Tuyên ngôn kỹ thuật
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
              <h3 className="text-xs font-semibold text-white">Đang vận hành</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-neutral-400">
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

            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-xs font-semibold text-white">Liên hệ</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-neutral-400">
                <li>
                  <a href="mailto:contact@kiyodev.com" className="transition hover:text-white">
                    contact@kiyodev.com
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/kiyogo"
                    target="_blank"
                    rel="noreferrer"
                    className="transition hover:text-white"
                  >
                    github.com/kiyogo
                  </a>
                </li>
                <li className="text-neutral-500">TP. Hồ Chí Minh, Việt Nam</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-[#232833] pt-6 text-xs text-neutral-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} KIYODEV. Engineering Division of KIYO.</p>
          <p>Xây dựng và vận hành nội bộ trên hạ tầng KIYO.</p>
        </div>
      </div>
    </footer>
  );
}
