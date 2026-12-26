import type { Metadata } from "next";
import { EcosystemExplorer } from "@/components/EcosystemExplorer";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Hệ sinh thái KIYO",
  description:
    "Bảy nền tảng và hệ thống lõi do KIYODEV kiến tạo và trực tiếp vận hành trong hệ sinh thái KIYO.",
};

export default function EcosystemPage() {
  return (
    <SiteShell>
      <div className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-semibold tracking-[-0.04em] text-[#1d1d1f] sm:text-6xl">
              Hệ sinh thái KIYO.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#6e6e73] sm:text-xl">
              Bảy hệ thống phần mềm và hạ tầng được xây dựng từ tầng lõi.
            </p>
          </div>

          <div className="mt-12">
            <EcosystemExplorer />
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
