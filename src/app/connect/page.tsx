import type { Metadata } from "next";
import { ConnectForm } from "@/components/ConnectForm";
import { SiteShell } from "@/components/SiteShell";
import { KIYOVN_COMPANY_INFO } from "@/lib/legal-policies";

export const metadata: Metadata = {
  title: "Đặt dịch vụ & Kết nối KIYODEV",
  description:
    "Đặt dịch vụ thiết kế website, phát triển phần mềm, bảo trì SLA hoặc trao đổi trực tiếp với CÔNG TY CỔ PHẦN KIYOVN tại kiyodev.com.",
};

export default function ConnectPage() {
  return (
    <SiteShell>
      <div className="bg-[#f5f5f7] py-16 sm:py-24">
        <div className="mx-auto max-w-[1040px] px-5 sm:px-8">
          <div className="text-center">
            <h1 className="text-3xl font-semibold tracking-[-0.03em] text-[#1d1d1f] sm:text-5xl">
              Đặt dịch vụ &amp; Kết nối KIYODEV
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#515154]">
              Chọn gói dịch vụ phần mềm, thiết kế website, bảo trì vận hành hoặc gửi yêu cầu phát
              triển hệ thống trực tuyến cùng đội ngũ kỹ thuật của {KIYOVN_COMPANY_INFO.name}.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-6 text-sm text-[#0066cc]">
              <a href={`tel:${KIYOVN_COMPANY_INFO.phone}`} className="hover:underline">
                Hotline: {KIYOVN_COMPANY_INFO.phone}
              </a>
              <a href={`mailto:${KIYOVN_COMPANY_INFO.email}`} className="hover:underline">
                {KIYOVN_COMPANY_INFO.email}
              </a>
              <a
                href={KIYOVN_COMPANY_INFO.chatUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                Chat hỗ trợ 24/7
              </a>
            </div>
          </div>

          <div className="mt-12">
            <ConnectForm />
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
