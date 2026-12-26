import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";

export default function NotFound() {
  return (
    <SiteShell>
      <div className="flex min-h-[68vh] items-center justify-center bg-white px-5 py-20">
        <div className="max-w-lg text-center">
          <div className="font-mono text-sm text-[#1d4ed8]">404</div>
          <h1 className="mt-3 text-4xl font-bold tracking-[-0.03em] text-[#0e1116]">
            Đường dẫn không tồn tại
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#4b5563]">
            Tài nguyên bạn tìm kiếm đã được di chuyển hoặc không có trong cấu trúc hiện tại của
            kiyodev.com.
          </p>
          <div className="mt-8">
            <Link
              href="/"
              className="inline-block rounded-md bg-[#0e1116] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#1d4ed8]"
            >
              Quay về trang chủ KIYODEV
            </Link>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
