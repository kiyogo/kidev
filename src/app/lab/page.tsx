import type { Metadata } from "next";
import Link from "next/link";
import { LAB_TRACKS } from "@/data/lab";
import { EngineeringWorkbench } from "@/components/EngineeringWorkbench";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Phòng Lab R&D",
  description:
    "Các hướng nghiên cứu hệ thống lõi tại KIYODEV Lab: driver GPU Rust (amdrive), phòng thủ tầng biên EdgeCloud, mật mã học WebCrypto E2EE và điều phối máy chủ theo tải.",
};

export default function LabPage() {
  return (
    <SiteShell>
      <div className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold leading-[1.08] tracking-[-0.035em] text-[#0e1116] sm:text-5xl">
              Phòng Lab nghiên cứu hệ thống lõi
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#4b5563] sm:text-lg">
              Nơi đội ngũ KIYODEV theo đuổi các bài toán kỹ thuật tầng thấp: biên dịch GPU, mật mã
              học trên trình duyệt, lọc lưu lượng L7 dưới một mili-giây và tối ưu tài nguyên vật
              lý.
            </p>
          </div>

          <div className="mt-14 divide-y divide-[#e4e4df] border-y border-[#e4e4df]">
            {LAB_TRACKS.map((track) => (
              <section
                key={track.id}
                id={track.id}
                className="grid scroll-mt-24 gap-8 py-12 lg:grid-cols-12 lg:gap-12"
              >
                <div className="lg:col-span-8">
                  <div className="flex flex-wrap items-center gap-3 text-xs text-[#6b7280]">
                    <span className="font-medium text-[#1d4ed8]">{track.domain}</span>
                    <span>·</span>
                    <span>{track.status}</span>
                  </div>

                  <h2 className="mt-3 text-2xl font-bold tracking-[-0.025em] text-[#0e1116] sm:text-3xl">
                    {track.title}
                  </h2>

                  <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#374151]">
                    {track.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[#4b5563]">
                    {track.highlights.map((h) => (
                      <li key={h} className="border-l-2 border-[#e4e4df] pl-4">
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col justify-between bg-[#f4f3ee] p-6 lg:col-span-4">
                  <div>
                    <div className="text-xs font-semibold text-[#0e1116]">Thông số thực nghiệm</div>
                    <div className="mt-4 divide-y divide-[#dcdad2]">
                      {track.artifacts.map((art) => (
                        <div key={art.label} className="py-3">
                          <div className="text-xs text-[#6b7280]">{art.label}</div>
                          <div className="mt-0.5 font-mono text-xs font-medium text-[#0e1116]">
                            {art.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {track.relatedProductSlug && (
                    <Link
                      href={`/ecosystem/${track.relatedProductSlug}`}
                      className="mt-6 inline-block border-b border-[#0e1116] pb-0.5 text-sm font-medium text-[#0e1116] transition hover:border-[#1d4ed8] hover:text-[#1d4ed8]"
                    >
                      Đọc hồ sơ hệ thống liên quan
                    </Link>
                  )}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>

      <section className="bg-[#0e1116] py-20 text-white">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-[-0.025em] text-white sm:text-3xl">
              Thử nghiệm trực tiếp các mô-đun kỹ thuật
            </h2>
            <p className="mt-2.5 text-sm text-neutral-400">
              Chạy thật WebCrypto AES-256-GCM, tính checksum EMVCo VietQR và giải SHA-256 PoW ngay
              trên trình duyệt.
            </p>
          </div>
          <div className="mt-8">
            <EngineeringWorkbench />
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
