import type { Metadata } from "next";
import { Cpu } from "lucide-react";
import { EcosystemExplorer } from "@/components/EcosystemExplorer";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Hệ sinh thái sản phẩm KIYO",
  description:
    "Toàn cảnh 7 nền tảng và hệ thống lõi do KIYODEV kiến trúc, xây dựng và vận hành — từ driver GPU Rust amdrive, EdgeCloud WAF đến KiPay, Kishop, KiyoMC và KIYO Enterprise.",
};

export default function EcosystemPage() {
  return (
    <SiteShell>
      <div className="relative bg-arch-grid py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-cyan-400">
              <Cpu className="h-3.5 w-3.5" />
              <span>KIYO ECOSYSTEM · ARCHITECTURE PORTFOLIO</span>
            </div>
            <h1 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Hệ sinh thái sản phẩm do{" "}
              <span className="text-kd-gradient">KIYODEV</span> kiến tạo.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Mỗi hệ thống dưới đây là minh chứng thực tế cho năng lực làm chủ công nghệ từ tầng
              phần cứng, phòng vệ biên đến nền tảng tài chính, thương mại và hạ tầng đám mây.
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
