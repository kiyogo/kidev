import type { Metadata } from "next";
import { STACK_LAYERS } from "@/data/stack";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Kiến trúc công nghệ toàn tầng",
  description:
    "Bốn tầng công nghệ làm chủ hoàn toàn tại KIYODEV: từ phần cứng và Rust tầng biên đến dữ liệu phân tán, bảo mật Zero-Trust và sản phẩm web/di động.",
};

export default function StackPage() {
  return (
    <SiteShell>
      <div className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold leading-[1.08] tracking-[-0.035em] text-[#0e1116] sm:text-5xl">
              Kiến trúc công nghệ làm chủ từ tầng lõi
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#4b5563] sm:text-lg">
              Thay vì lắp ghép công cụ có sẵn mà không hiểu bên dưới, KIYODEV duy trì năng lực kỹ
              thuật xuyên suốt bốn tầng từ Silicon đến giao diện người dùng.
            </p>
          </div>

          <div className="mt-14 divide-y divide-[#e4e4df] border-y border-[#e4e4df]">
            {STACK_LAYERS.map((layer) => (
              <section key={layer.id} className="grid gap-10 py-14 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <div className="text-xs font-medium text-[#1d4ed8]">{layer.label}</div>
                  <h2 className="mt-2 text-2xl font-bold tracking-[-0.025em] text-[#0e1116]">
                    {layer.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#4b5563]">{layer.description}</p>
                </div>

                <div className="lg:col-span-4">
                  <h3 className="text-xs font-semibold text-[#0e1116]">Năng lực triển khai</h3>
                  <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#374151]">
                    {layer.capabilities.map((cap) => (
                      <li key={cap} className="border-l-2 border-[#e4e4df] pl-3.5">
                        {cap}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-6 lg:col-span-4">
                  <div>
                    <h3 className="text-xs font-semibold text-[#0e1116]">Công cụ &amp; Runtime</h3>
                    <div className="mt-3 divide-y divide-[#ecece7] border-t border-[#ecece7]">
                      {layer.technologies.map((t) => (
                        <div key={t.name} className="py-2.5">
                          <div className="font-mono text-xs font-semibold text-[#0e1116]">
                            {t.name}
                          </div>
                          <div className="mt-0.5 text-xs text-[#6b7280]">{t.role}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-[#f4f3ee] p-4">
                    <div className="text-xs font-semibold text-[#0e1116]">Chuẩn mực bất biến</div>
                    <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-[#4b5563]">
                      {layer.invariants.map((inv) => (
                        <li key={inv}>{inv}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
