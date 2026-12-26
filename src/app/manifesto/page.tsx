import type { Metadata } from "next";
import Link from "next/link";
import { ENGINEERING_PRINCIPLES } from "@/data/manifesto";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Tuyên ngôn KIYODEV",
  description:
    "Tận tâm trong từng dòng code. Lập trường kỹ thuật của KIYODEV khi kiến tạo hệ sinh thái sản phẩm dài hạn.",
};

export default function ManifestoPage() {
  return (
    <SiteShell>
      <section className="bg-black pb-28 pt-36 text-center text-white sm:pb-36 sm:pt-44">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <h1 className="text-4xl font-semibold leading-[1.06] tracking-[-0.04em] text-[#f5f5f7] sm:text-6xl lg:text-7xl">
            Tận tâm trong từng dòng code.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-[#a1a1a6] sm:text-2xl">
            Chúng tôi không làm web thuê. Chúng tôi xây dựng những hệ thống lõi để tự sở hữu và vận
            hành dài hạn.
          </p>
        </div>
      </section>

      <section className="bg-[#f5f5f7] py-24 sm:py-32">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {ENGINEERING_PRINCIPLES.map((p) => (
              <div key={p.title} className="rounded-[24px] bg-white p-8">
                <h2 className="text-lg font-semibold text-[#1d1d1f]">{p.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-[#6e6e73]">{p.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Link
              href="/ecosystem"
              className="inline-block rounded-full bg-[#1d1d1f] px-8 py-3.5 text-sm font-medium text-white transition hover:bg-[#0066cc]"
            >
              Khám phá hệ sinh thái KIYO
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
