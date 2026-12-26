import type { Metadata } from "next";
import Link from "next/link";
import { LAB_TRACKS } from "@/data/lab";
import { EngineeringWorkbench } from "@/components/EngineeringWorkbench";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Phòng Lab R&D",
  description:
    "Nghiên cứu hệ thống lõi tại KIYODEV: driver GPU Rust amdrive, tường lửa tầng biên EdgeCloud, WebCrypto E2EE và điều phối máy chủ theo tải.",
};

export default function LabPage() {
  return (
    <SiteShell>
      {/* Dark Opening Stage */}
      <section className="bg-black pb-24 pt-32 text-center text-white sm:pb-32 sm:pt-40">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <p className="text-xs font-medium tracking-[0.22em] text-[#86868b]">KIYODEV LAB</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-[#f5f5f7] sm:text-6xl">
            Nghiên cứu từ tầng lõi.
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#a1a1a6] sm:text-xl">
            Biên dịch GPU bằng Rust, phòng thủ L7 dưới 1ms và mật mã học phía trình duyệt.
          </p>
        </div>

        <div className="mx-auto mt-14 max-w-[1120px] px-5 text-left sm:px-8">
          <EngineeringWorkbench />
        </div>
      </section>

      {/* Clean Research Tracks on Apple Pearl */}
      <section className="bg-[#f5f5f7] py-24 sm:py-32">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {LAB_TRACKS.map((track) => (
              <div
                key={track.id}
                id={track.id}
                className="flex scroll-mt-20 flex-col justify-between rounded-[28px] bg-white p-8 sm:p-10"
              >
                <div>
                  <div className="text-xs font-medium text-[#0066cc]">{track.domain}</div>
                  <h2 className="mt-2.5 text-2xl font-semibold leading-snug tracking-[-0.025em] text-[#1d1d1f]">
                    {track.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#6e6e73]">{track.summary}</p>
                </div>

                <div className="mt-8 border-t border-[#e5e5ea] pt-5">
                  <div className="space-y-2">
                    {track.artifacts.map((art) => (
                      <div key={art.label} className="flex justify-between gap-4 text-xs">
                        <span className="text-[#86868b]">{art.label}</span>
                        <span className="font-mono text-right text-[#1d1d1f]">{art.value}</span>
                      </div>
                    ))}
                  </div>
                  {track.relatedProductSlug && (
                    <Link
                      href={`/ecosystem/${track.relatedProductSlug}`}
                      className="mt-5 inline-block text-sm font-medium text-[#0066cc] hover:underline"
                    >
                      Xem hệ thống liên quan ›
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
