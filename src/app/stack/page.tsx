import type { Metadata } from "next";
import { STACK_LAYERS } from "@/data/stack";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Kiến trúc công nghệ",
  description:
    "Bốn tầng công nghệ làm chủ hoàn toàn tại KIYODEV từ Silicon và Rust tầng biên đến dữ liệu phân tán và giao diện.",
};

export default function StackPage() {
  return (
    <SiteShell>
      <div className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-semibold tracking-[-0.04em] text-[#1d1d1f] sm:text-6xl">
              Từ Silicon đến Giao diện.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#6e6e73] sm:text-xl">
              Bốn tầng công nghệ làm chủ trọn vẹn, không phụ thuộc hộp đen.
            </p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {STACK_LAYERS.map((layer) => (
              <section
                key={layer.id}
                className="flex flex-col justify-between rounded-[28px] bg-[#f5f5f7] p-8 sm:p-10"
              >
                <div>
                  <div className="text-xs font-medium text-[#0066cc]">{layer.label}</div>
                  <h2 className="mt-2.5 text-2xl font-semibold tracking-[-0.025em] text-[#1d1d1f]">
                    {layer.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#6e6e73]">{layer.description}</p>
                </div>

                <div className="mt-8 flex flex-wrap gap-2 border-t border-[#e5e5ea] pt-6">
                  {layer.technologies.map((tech) => (
                    <span
                      key={tech.name}
                      className="rounded-full bg-white px-3.5 py-1.5 font-mono text-xs text-[#1d1d1f]"
                    >
                      {tech.name}
                    </span>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
