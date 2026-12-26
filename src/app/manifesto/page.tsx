import type { Metadata } from "next";
import Link from "next/link";
import { CONTRAST_MATRIX, ENGINEERING_PRINCIPLES } from "@/data/manifesto";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Tuyên ngôn kỹ thuật KIYODEV",
  description:
    "Tận tâm trong từng dòng code. Lập trường kỹ thuật của KIYODEV khi xây dựng hệ sinh thái sản phẩm dài hạn thay vì gia công đại trà.",
};

export default function ManifestoPage() {
  return (
    <SiteShell>
      <div className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold leading-[1.08] tracking-[-0.035em] text-[#0e1116] sm:text-5xl">
              Tận tâm trong từng dòng code. Xây hệ thống để vận hành lâu dài.
            </h1>
            <p className="mt-6 text-base leading-relaxed text-[#4b5563] sm:text-lg">
              KIYODEV giữ một lập trường nhất quán: phần mềm không phải món hàng cắt ghép theo gói
              giá rẻ. Chúng tôi là khối kỹ thuật đứng sau hệ sinh thái KIYO, tự thiết kế kiến trúc,
              tự kiểm chứng và tự chịu trách nhiệm với từng dòng mã đang chạy trên production.
            </p>
          </div>

          <blockquote className="mt-14 border-l-2 border-[#1d4ed8] bg-[#f4f3ee] p-7 text-xl font-medium leading-relaxed text-[#0e1116] sm:p-10 sm:text-2xl">
            &ldquo;Một hệ thống đẳng cấp không cần quảng cáo ồn ào. Nó thể hiện ở cách bộ nhớ được
            kiểm soát an toàn trong Rust, cách lưu lượng độc hại bị loại bỏ ở tầng biên, cách dữ
            liệu người dùng không bao giờ lộ văn bản gốc, và sự mạch lạc ngay khoảnh khắc bạn mở
            trang.&rdquo;
          </blockquote>

          <section className="mt-16">
            <h2 className="text-2xl font-bold tracking-[-0.025em] text-[#0e1116] sm:text-3xl">
              Sáu nguyên tắc kỹ thuật bất biến
            </h2>
            <div className="mt-8 grid gap-x-10 gap-y-10 border-t border-[#e4e4df] pt-10 md:grid-cols-2 lg:grid-cols-3">
              {ENGINEERING_PRINCIPLES.map((p) => (
                <div key={p.title}>
                  <h3 className="text-base font-bold text-[#0e1116]">{p.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4b5563]">{p.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-20">
            <h2 className="text-2xl font-bold tracking-[-0.025em] text-[#0e1116] sm:text-3xl">
              Kỹ thuật làm chủ so với mô hình code thuê
            </h2>
            <div className="mt-8 border-y border-[#e4e4df]">
              <div className="grid grid-cols-12 border-b border-[#d4d2ca] py-3 text-xs font-semibold text-[#6b7280]">
                <div className="col-span-12 sm:col-span-3">Khía cạnh</div>
                <div className="hidden sm:col-span-4 sm:block">Mô hình gia công</div>
                <div className="hidden text-[#0e1116] sm:col-span-5 sm:block">
                  KIYODEV Engineering
                </div>
              </div>
              <div className="divide-y divide-[#ecece7]">
                {CONTRAST_MATRIX.map((row) => (
                  <div
                    key={row.dimension}
                    className="grid grid-cols-12 gap-y-2 py-5 text-sm sm:gap-x-6"
                  >
                    <div className="col-span-12 font-semibold text-[#0e1116] sm:col-span-3">
                      {row.dimension}
                    </div>
                    <div className="col-span-12 text-[#6b7280] sm:col-span-4">{row.outsourcing}</div>
                    <div className="col-span-12 font-medium text-[#0e1116] sm:col-span-5">
                      {row.kiyodev}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-[#e4e4df] pt-10">
            <div className="max-w-xl">
              <div className="text-lg font-bold text-[#0e1116]">
                Xem bằng chứng qua các sản phẩm thực tế
              </div>
              <p className="mt-1 text-sm text-[#4b5563]">
                Khám phá 7 hệ thống đang chạy thật của KIYO hoặc trao đổi trực tiếp với đội ngũ.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/ecosystem"
                className="rounded-md bg-[#0e1116] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#1d4ed8]"
              >
                Xem hệ sinh thái
              </Link>
              <Link
                href="/connect"
                className="rounded-md border border-[#d6d5ce] px-5 py-2.5 text-sm font-medium text-[#0e1116] transition hover:border-[#0e1116]"
              >
                Kết nối chiến lược
              </Link>
            </div>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
