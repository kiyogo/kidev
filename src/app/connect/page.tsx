import type { Metadata } from "next";
import { ConnectForm } from "@/components/ConnectForm";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Kết nối chiến lược",
  description:
    "Trao đổi trực tiếp với đội ngũ kỹ thuật KIYODEV về hợp tác chiến lược, nghiên cứu R&D, tích hợp hệ sinh thái KIYO và tuyển dụng kỹ sư.",
};

export default function ConnectPage() {
  return (
    <SiteShell>
      <div className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold leading-[1.08] tracking-[-0.035em] text-[#0e1116] sm:text-5xl">
              Kết nối với đội ngũ kỹ thuật lõi
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#4b5563] sm:text-lg">
              KIYODEV không nhận gia công website giá rẻ theo mẫu. Kênh này dành cho hợp tác công
              nghệ chiến lược, đồng nghiên cứu R&amp;D, tích hợp hệ sinh thái KIYO và các kỹ sư
              muốn xây dựng hệ thống thực thụ.
            </p>
          </div>

          <div className="mt-14 grid gap-12 lg:grid-cols-12">
            <div className="space-y-10 lg:col-span-5">
              <div className="divide-y divide-[#e4e4df] border-y border-[#e4e4df]">
                <div className="py-4">
                  <div className="text-xs text-[#6b7280]">Email kỹ thuật</div>
                  <a
                    href="mailto:contact@kiyodev.com"
                    className="mt-1 block text-base font-semibold text-[#0e1116] transition hover:text-[#1d4ed8]"
                  >
                    contact@kiyodev.com
                  </a>
                </div>
                <div className="py-4">
                  <div className="text-xs text-[#6b7280]">GitHub Organization</div>
                  <a
                    href="https://github.com/kiyogo"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 block text-base font-semibold text-[#0e1116] transition hover:text-[#1d4ed8]"
                  >
                    github.com/kiyogo
                  </a>
                </div>
                <div className="py-4">
                  <div className="text-xs text-[#6b7280]">Địa điểm</div>
                  <div className="mt-1 text-base font-semibold text-[#0e1116]">
                    TP. Hồ Chí Minh, Việt Nam
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-sm font-semibold text-[#0e1116]">Phạm vi trao đổi phù hợp</h2>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#4b5563]">
                  <li className="border-l-2 border-[#e4e4df] pl-3.5">
                    Hợp tác tích hợp KiPay, Kishop, KIYO SSO hoặc hạ tầng Cloud.
                  </li>
                  <li className="border-l-2 border-[#e4e4df] pl-3.5">
                    Nghiên cứu chung về Rust systems, bảo mật tầng biên, GPU và AI.
                  </li>
                  <li className="border-l-2 border-[#e4e4df] pl-3.5">
                    Ứng tuyển kỹ sư Systems, Backend, Security và Design Engineer.
                  </li>
                </ul>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ConnectForm />
            </div>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
