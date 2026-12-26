import type { Metadata } from "next";
import { EcosystemExplorer } from "@/components/EcosystemExplorer";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Hệ sinh thái sản phẩm KIYO",
  description:
    "Toàn cảnh 7 nền tảng và hệ thống lõi do KIYODEV thiết kế kiến trúc, xây dựng và trực tiếp vận hành trong hệ sinh thái KIYO.",
};

export default function EcosystemPage() {
  return (
    <SiteShell>
      <div className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold leading-[1.08] tracking-[-0.035em] text-[#0e1116] sm:text-5xl">
              Hệ sinh thái sản phẩm do KIYODEV kiến tạo
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#4b5563] sm:text-lg">
              Bảy hệ thống phần mềm và hạ tầng đang vận hành hoặc nghiên cứu lõi: từ driver GPU
              Rust và tường lửa tầng biên đến thanh toán VietQR, sàn thương mại số và nền tảng đám
              mây.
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
