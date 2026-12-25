import type { Metadata } from "next";
import { Check, Layers } from "lucide-react";
import { STACK_LAYERS } from "@/data/stack";
import { SiteShell } from "@/components/SiteShell";
import { SpotlightCard } from "@/components/SpotlightCard";
import { StackExplorer } from "@/components/StackExplorer";

export const metadata: Metadata = {
  title: "Kiến trúc công nghệ toàn tầng",
  description:
    "Năng lực kỹ thuật toàn tầng của KIYODEV từ tầng Silicon/Rust, phân tán dữ liệu, bảo mật Zero-Trust đến giao diện Next.js 16 và ứng dụng Android Native.",
};

export default function StackPage() {
  return (
    <SiteShell>
      <div className="relative bg-arch-grid py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-blue-400">
              <Layers className="h-3.5 w-3.5" />
              <span>FULL-STACK SOVEREIGNTY · SILICON TO PIXEL</span>
            </div>
            <h1 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Kiến trúc công nghệ{" "}
              <span className="text-kd-gradient">làm chủ từ tầng lõi.</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Thay vì lắp ghép công cụ có sẵn mà không hiểu bên dưới, KIYODEV duy trì năng lực kỹ
              thuật xuyên suốt cả 4 tầng — đảm bảo hệ thống vận hành bền bỉ, an toàn và tối ưu hiệu
              năng tuyệt đối.
            </p>
          </div>

          <div className="mt-12">
            <StackExplorer />
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {STACK_LAYERS.map((layer) => (
              <SpotlightCard key={layer.id} accent="blue" crosshairs className="p-6 sm:p-7">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span style={{ color: layer.accent }}>{layer.code}</span>
                  <span className="text-slate-500">{layer.subtitle}</span>
                </div>
                <h2 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-white">
                  {layer.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                  {layer.description}
                </p>

                <div className="mt-5 space-y-2.5 border-t border-white/[0.07] pt-4">
                  {layer.capabilities.map((cap) => (
                    <div key={cap} className="flex items-start gap-2.5 text-sm text-slate-200">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                      <span>{cap}</span>
                    </div>
                  ))}
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
