import Link from "next/link";
import { ArrowLeft, Terminal } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";

export default function NotFound() {
  return (
    <SiteShell>
      <div className="flex min-h-[70vh] items-center justify-center bg-arch-grid px-4 py-20">
        <div className="max-w-lg rounded-3xl border border-white/[0.1] bg-[#080d18]/95 p-8 text-center sm:p-12">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-1 font-mono text-xs text-cyan-300">
            <Terminal className="h-3.5 w-3.5" />
            <span>HTTP 404 · ROUTE NOT FOUND</span>
          </div>
          <h1 className="mt-5 font-[family-name:var(--font-space-grotesk)] text-4xl font-bold text-white">
            Đường dẫn không tồn tại
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            Tài nguyên bạn tìm kiếm đã được di chuyển hoặc không có trong kiến trúc mới của{" "}
            <strong className="text-slate-200">kiyodev.com</strong>.
          </p>
          <div className="mt-8 flex justify-center">
            <Link
              href="/"
              className="btn-kd-primary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Quay về Trang chủ KIYODEV</span>
            </Link>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
