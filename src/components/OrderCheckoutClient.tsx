"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { KIYODEV_CATALOG, formatVnd } from "@/data/catalog";
import { KIYOVN_COMPANY_INFO } from "@/lib/legal-policies";
import { useCart } from "@/components/CartProvider";

export function OrderCheckoutClient() {
  const { detailedItems, subtotalVnd, addItem, updateQty, removeItem, clearCart } = useCart();

  const [customerName, setCustomerName] = useState("");
  const [organization, setOrganization] = useState("");
  const [taxCode, setTaxCode] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"vietqr" | "contract_milestone">("vietqr");
  const [note, setNote] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [confirmed, setConfirmed] = useState<{
    orderCode: string;
    totalVnd: number;
    items: Array<{ sku: string; name: string; quantity: number; lineTotalVnd: number }>;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (detailedItems.length === 0) {
      setError("Giỏ hàng đang trống. Vui lòng chọn ít nhất 01 sản phẩm/dịch vụ bên dưới.");
      return;
    }
    if (!acceptedTerms) {
      setError("Vui lòng xác nhận đã đọc và đồng ý với Điều kiện hoạt động và Chính sách bảo mật.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          organization,
          taxCode,
          phone,
          email,
          address,
          paymentMethod,
          note,
          items: detailedItems.map((i) => ({ sku: i.sku, quantity: i.quantity })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.message || "Không thể đặt hàng. Vui lòng kiểm tra lại thông tin.");
        return;
      }
      setConfirmed({
        orderCode: data.orderCode,
        totalVnd: data.totalVnd,
        items: data.items,
      });
      clearCart();
    } catch {
      setError("Lỗi kết nối máy chủ. Vui lòng thử lại hoặc liên hệ https://chat.kiyo.vn.");
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmed) {
    return (
      <div className="rounded-md border border-emerald-200 bg-white p-8 shadow-xs">
        <div className="flex items-center gap-2.5 text-emerald-700">
          <CheckCircle2 className="h-6 w-6" />
          <h2 className="text-xl font-bold">Đặt hàng thành công</h2>
        </div>
        <p className="mt-2 text-sm text-[#424245]">
          Mã đơn đặt hàng của bạn: <strong className="font-mono text-[#1d1d1f]">{confirmed.orderCode}</strong>
        </p>

        <div className="mt-5 divide-y divide-black/[0.06] rounded-md border border-black/[0.08] bg-[#fbfbfd] px-4">
          {confirmed.items.map((it) => (
            <div key={it.sku} className="flex items-center justify-between gap-4 py-3 text-sm">
              <div>
                <span className="font-mono text-xs text-[#0066cc]">{it.sku}</span>
                <div className="font-medium text-[#1d1d1f]">
                  {it.name} × {it.quantity}
                </div>
              </div>
              <div className="font-semibold text-[#1d1d1f]">{formatVnd(it.lineTotalVnd)}</div>
            </div>
          ))}
          <div className="flex items-center justify-between py-3.5 text-base font-bold text-[#1d1d1f]">
            <span>Tổng giá trị tạm tính</span>
            <span className="text-[#0066cc]">{formatVnd(confirmed.totalVnd)}</span>
          </div>
        </div>

        <p className="mt-5 text-xs leading-relaxed text-[#515154]">
          Đội ngũ {KIYOVN_COMPANY_INFO.name} sẽ liên hệ xác nhận phạm vi bàn giao và gửi hướng dẫn
          chuyển khoản chính thức kèm hóa đơn điện tử. Cần hỗ trợ nhanh vui lòng nhắn{" "}
          <a
            href={KIYOVN_COMPANY_INFO.chatUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#0066cc] underline"
          >
            {KIYOVN_COMPANY_INFO.chatUrl}
          </a>{" "}
          hoặc gọi {KIYOVN_COMPANY_INFO.phone}.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/services"
            className="rounded-md bg-[#1d1d1f] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#0066cc]"
          >
            Tiếp tục xem sản phẩm
          </Link>
          <button
            type="button"
            onClick={() => setConfirmed(null)}
            className="rounded-md border border-black/15 px-5 py-2.5 text-xs font-semibold text-[#1d1d1f] hover:bg-[#f5f5f7]"
          >
            Tạo đơn đặt hàng mới
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Left: Cart Items + Quick Add */}
      <div className="space-y-6 lg:col-span-5">
        <div className="rounded-md border border-black/[0.08] bg-white p-6 shadow-xs">
          <div className="flex items-center justify-between border-b border-black/[0.06] pb-3.5">
            <h2 className="text-base font-bold text-[#1d1d1f]">Giỏ hàng của bạn</h2>
            <Link href="/services" className="text-xs font-medium text-[#0066cc] hover:underline">
              + Xem danh mục
            </Link>
          </div>

          {detailedItems.length === 0 ? (
            <div className="py-6 text-center">
              <p className="text-sm text-[#6e6e73]">Chưa có sản phẩm/dịch vụ nào trong giỏ hàng.</p>
              <p className="mt-1 text-xs text-[#86868b]">Chọn nhanh một gói bên dưới để đặt hàng ngay:</p>
            </div>
          ) : (
            <div className="divide-y divide-black/[0.06]">
              {detailedItems.map(({ sku, quantity, product }) => (
                <div key={sku} className="flex flex-col gap-2 py-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="font-mono text-[11px] text-[#0066cc]">{sku}</span>
                      <div className="text-sm font-semibold text-[#1d1d1f]">{product.name}</div>
                      <div className="text-xs text-[#6e6e73]">
                        {formatVnd(product.priceVnd)} {product.unit}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(sku)}
                      aria-label={`Xóa ${product.name}`}
                      className="rounded p-1 text-[#86868b] hover:bg-rose-50 hover:text-rose-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <div className="inline-flex items-center rounded-md border border-black/15">
                      <button
                        type="button"
                        onClick={() => updateQty(sku, quantity - 1)}
                        className="px-2.5 py-1 text-[#1d1d1f] hover:bg-[#f5f5f7]"
                        aria-label="Giảm số lượng"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="min-w-8 text-center font-mono text-xs font-semibold">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQty(sku, quantity + 1)}
                        className="px-2.5 py-1 text-[#1d1d1f] hover:bg-[#f5f5f7]"
                        aria-label="Tăng số lượng"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="text-sm font-bold text-[#1d1d1f]">
                      {formatVnd(product.priceVnd * quantity)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="mt-4 border-t border-black/[0.08] pt-4">
            <div className="flex items-baseline justify-between text-base font-bold text-[#1d1d1f]">
              <span>Tổng tạm tính</span>
              <span className="text-xl text-[#0066cc]">{formatVnd(subtotalVnd)}</span>
            </div>
            <p className="mt-1.5 text-[11.5px] leading-relaxed text-[#6e6e73]">
              Chưa bao gồm thuế GTGT (nếu áp dụng theo từng gói) và chi phí tên miền/máy chủ bên thứ
              ba. Không thu phí ẩn ngoài xác nhận đơn hàng.
            </p>
          </div>
        </div>

        <div className="rounded-md border border-black/[0.08] bg-white p-5 shadow-xs">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#6e6e73]">
            Thêm nhanh sản phẩm / gói dịch vụ
          </div>
          <div className="mt-3 space-y-2">
            {KIYODEV_CATALOG.map((p) => (
              <div
                key={p.sku}
                className="flex items-center justify-between gap-3 rounded-md border border-black/[0.06] px-3 py-2.5"
              >
                <div className="min-w-0">
                  <div className="truncate text-xs font-semibold text-[#1d1d1f]">{p.name}</div>
                  <div className="font-mono text-[11px] text-[#0066cc]">
                    {formatVnd(p.priceVnd)} {p.unit}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => addItem(p.sku, 1)}
                  className="shrink-0 rounded-md border border-[#0066cc] px-2.5 py-1 text-[11px] font-semibold text-[#0066cc] hover:bg-[#0066cc] hover:text-white"
                >
                  + Thêm
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right: Customer & Payment Form */}
      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-md border border-black/[0.08] bg-white p-6 shadow-xs sm:p-8 lg:col-span-7"
      >
        <div>
          <h2 className="text-lg font-bold text-[#1d1d1f]">Thông tin khách hàng &amp; thanh toán</h2>
          <p className="mt-1 text-xs text-[#6e6e73]">
            CÔNG TY CỔ PHẦN KIYOVN tiếp nhận đơn đặt hàng trực tuyến 24/7 và gửi xác nhận đơn hàng
            kèm hóa đơn điện tử.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="ord-name" className="block text-xs font-medium text-[#424245]">
              Họ tên người đặt hàng *
            </label>
            <input
              id="ord-name"
              required
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Nguyễn Văn An"
              className="mt-1.5 w-full rounded-md border border-[#d2d2d7] bg-[#fbfbfd] px-3.5 py-2.5 text-sm text-[#1d1d1f] focus:border-[#0066cc] focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="ord-phone" className="block text-xs font-medium text-[#424245]">
              Số điện thoại *
            </label>
            <input
              id="ord-phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="09xxxxxxxx"
              className="mt-1.5 w-full rounded-md border border-[#d2d2d7] bg-[#fbfbfd] px-3.5 py-2.5 text-sm text-[#1d1d1f] focus:border-[#0066cc] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="ord-email" className="block text-xs font-medium text-[#424245]">
              Email nhận đơn hàng &amp; hóa đơn *
            </label>
            <input
              id="ord-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.vn"
              className="mt-1.5 w-full rounded-md border border-[#d2d2d7] bg-[#fbfbfd] px-3.5 py-2.5 text-sm text-[#1d1d1f] focus:border-[#0066cc] focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="ord-org" className="block text-xs font-medium text-[#424245]">
              Tên công ty / Tổ chức (nếu xuất hóa đơn)
            </label>
            <input
              id="ord-org"
              value={organization}
              onChange={(e) => setOrganization(e.target.value)}
              placeholder="Công ty TNHH..."
              className="mt-1.5 w-full rounded-md border border-[#d2d2d7] bg-[#fbfbfd] px-3.5 py-2.5 text-sm text-[#1d1d1f] focus:border-[#0066cc] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="ord-tax" className="block text-xs font-medium text-[#424245]">
              Mã số thuế (tùy chọn)
            </label>
            <input
              id="ord-tax"
              value={taxCode}
              onChange={(e) => setTaxCode(e.target.value)}
              placeholder="590xxxxxxx"
              className="mt-1.5 w-full rounded-md border border-[#d2d2d7] bg-[#fbfbfd] px-3.5 py-2.5 text-sm text-[#1d1d1f] focus:border-[#0066cc] focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="ord-pay" className="block text-xs font-medium text-[#424245]">
              Phương thức thanh toán *
            </label>
            <select
              id="ord-pay"
              value={paymentMethod}
              onChange={(e) =>
                setPaymentMethod(e.target.value as "vietqr" | "contract_milestone")
              }
              className="mt-1.5 w-full rounded-md border border-[#d2d2d7] bg-[#fbfbfd] px-3.5 py-2.5 text-sm text-[#1d1d1f] focus:border-[#0066cc] focus:bg-white focus:outline-none"
            >
              <option value="vietqr">Chuyển khoản ngân hàng (VietQR / NAPAS 247)</option>
              <option value="contract_milestone">
                Thanh toán theo mốc hợp đồng nghiệm thu (40% cọc / 60% bàn giao)
              </option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="ord-addr" className="block text-xs font-medium text-[#424245]">
            Địa chỉ liên hệ / Xuất hóa đơn *
          </label>
          <input
            id="ord-addr"
            required
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Số nhà, đường, phường/xã, tỉnh/thành phố"
            className="mt-1.5 w-full rounded-md border border-[#d2d2d7] bg-[#fbfbfd] px-3.5 py-2.5 text-sm text-[#1d1d1f] focus:border-[#0066cc] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="ord-note" className="block text-xs font-medium text-[#424245]">
            Ghi chú yêu cầu kỹ thuật / Thời gian bàn giao mong muốn
          </label>
          <textarea
            id="ord-note"
            rows={4}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Mô tả ngắn gọn nhu cầu triển khai, tên miền dự kiến hoặc yêu cầu kỹ thuật..."
            className="mt-1.5 w-full rounded-md border border-[#d2d2d7] bg-[#fbfbfd] px-3.5 py-2.5 text-sm text-[#1d1d1f] focus:border-[#0066cc] focus:bg-white focus:outline-none"
          />
        </div>

        <label className="flex items-start gap-2.5 text-xs leading-relaxed text-[#424245]">
          <input
            type="checkbox"
            checked={acceptedTerms}
            onChange={(e) => setAcceptedTerms(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-[#d2d2d7]"
          />
          <span>
            Tôi đã kiểm tra kỹ đơn hàng và đồng ý với{" "}
            <Link href="/terms" className="font-medium text-[#0066cc] underline">
              Điều kiện hoạt động
            </Link>
            ,{" "}
            <Link href="/policies/pricing" className="font-medium text-[#0066cc] underline">
              Chính sách giá
            </Link>
            ,{" "}
            <Link href="/policies/payment" className="font-medium text-[#0066cc] underline">
              Chính sách thanh toán
            </Link>
            ,{" "}
            <Link href="/policies/refund" className="font-medium text-[#0066cc] underline">
              Chính sách cung cấp &amp; hoàn tiền
            </Link>{" "}
            và{" "}
            <Link href="/privacy" className="font-medium text-[#0066cc] underline">
              Chính sách bảo mật
            </Link>
            .
          </span>
        </label>

        {error && (
          <div className="rounded-md border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-800">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[#0066cc] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#004c99] disabled:opacity-60 sm:w-auto"
        >
          <ShoppingBag className="h-4 w-4" />
          <span>{submitting ? "Đang gửi đơn..." : "Xác nhận đặt hàng"}</span>
        </button>
      </form>
    </div>
  );
}
