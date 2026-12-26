import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";

const LIVE_SYSTEMS = [
  { name: "KiPay", href: "https://kipay.vn" },
  { name: "Kishop", href: "https://shop.kiyo.vn" },
  { name: "KiyoMC Cloud", href: "https://kiyomc.com" },
  { name: "KIYO ERP", href: "https://demo.kiyo.vn" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#000000] text-[#86868b]">
      <div className="mx-auto max-w-[1280px] px-5 py-14 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <BrandMark tone="dark" />
            <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-[#86868b]">
              Tận tâm trong từng dòng code. Khối kỹ thuật phần mềm và R&amp;D hệ thống lõi của hệ
              sinh thái KIYO.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-6 text-[13px] lg:col-span-7">
            <div>
              <div className="font-medium text-[#f5f5f7]">Khám phá</div>
              <ul className="mt-3.5 space-y-2.5">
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
              </ul>
            </div>

            <div>
              <div className="font-medium text-[#f5f5f7]">Vận hành</div>
              <ul className="mt-3.5 space-y-2.5">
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
              <div className="font-medium text-[#f5f5f7]">Kết nối</div>
              <ul className="mt-3.5 space-y-2.5">
                <li>
                  <Link href="/connect" className="transition hover:text-white">
                    Hợp tác R&amp;D
                  </Link>
                </li>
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
                    GitHub
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-2 border-t border-white/[0.08] pt-6 text-[12px] text-[#6e6e73] sm:flex-row">
          <p>© {new Date().getFullYear()} KIYODEV. Engineering Division of KIYO.</p>
          <p>TP. Hồ Chí Minh, Việt Nam</p>
        </div>
      </div>
    </footer>
  );
}
