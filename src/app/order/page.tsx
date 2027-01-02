import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";
import { OrderCheckoutClient } from "@/components/OrderCheckoutClient";

export const metadata: Metadata = {
  title: "Giỏ hàng & Đặt hàng trực tuyến",
  description:
    "Kiểm tra giỏ hàng và đặt mua trực tuyến các gói thiết kế website, phần mềm, tích hợp VietQR và bảo trì hệ thống từ CÔNG TY CỔ PHẦN KIYOVN tại kiyodev.com.",
};

export default function OrderPage() {
  return (
    <SiteShell>
      <div className="bg-[#f5f5f7] py-12 sm:py-16">
        <div className="mx-auto max-w-[1200px] space-y-8 px-5 sm:px-8">
          <header className="space-y-2">
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#0066cc]">
              Đặt hàng trực tuyến · kiyodev.com
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-[#1d1d1f] sm:text-4xl">
              Giỏ hàng &amp; Xác nhận đặt hàng
            </h1>
          </header>

          <OrderCheckoutClient />
        </div>
      </div>
    </SiteShell>
  );
}
