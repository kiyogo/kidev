"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Check, ShoppingBag, ShoppingCart } from "lucide-react";
import { KIYODEV_CATALOG, formatVnd, type KiyoDevProduct } from "@/data/catalog";
import { useCart } from "@/components/CartProvider";

const CATEGORIES = [
  { id: "all", label: "Tất cả sản phẩm & dịch vụ" },
  { id: "website", label: "Website & TMĐT" },
  { id: "software", label: "Phần mềm lõi" },
  { id: "integration", label: "Tích hợp API & Bảo mật" },
  { id: "operations", label: "Vận hành SLA" },
] as const;

export function ProductCatalogGrid({
  compact = false,
  showFilters = true,
}: {
  compact?: boolean;
  showFilters?: boolean;
}) {
  const router = useRouter();
  const { addItem, totalItems } = useCart();
  const [category, setCategory] = useState<string>("all");
  const [addedSku, setAddedSku] = useState<string | null>(null);

  const visibleProducts = KIYODEV_CATALOG.filter((p) =>
    category === "all" ? true : p.category === category
  );

  const handleAdd = (p: KiyoDevProduct) => {
    addItem(p.sku, 1);
    setAddedSku(p.sku);
    window.setTimeout(() => {
      setAddedSku((cur) => (cur === p.sku ? null : cur));
    }, 1600);
  };

  const handleBuyNow = (p: KiyoDevProduct) => {
    addItem(p.sku, 1);
    router.push("/order");
  };

  return (
    <div className="space-y-8">
      {showFilters && (
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`rounded-md px-3.5 py-2 text-xs font-medium transition ${
                  category === cat.id
                    ? "bg-[#1d1d1f] text-white"
                    : "border border-black/10 bg-white text-[#424245] hover:border-black/25 hover:text-[#1d1d1f]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <Link
            href="/order"
            className="inline-flex items-center gap-2 rounded-md border border-[#0066cc] bg-white px-4 py-2 text-xs font-semibold text-[#0066cc] transition hover:bg-[#0066cc] hover:text-white"
          >
            <ShoppingCart className="h-3.5 w-3.5" />
            <span>Giỏ hàng &amp; Thanh toán ({totalItems})</span>
          </Link>
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleProducts.map((item) => {
          const isAdded = addedSku === item.sku;
          return (
            <article
              key={item.sku}
              className="flex flex-col justify-between overflow-hidden rounded-md border border-black/[0.08] bg-white shadow-xs transition hover:border-[#0066cc]/50 hover:shadow-md"
            >
              <div>
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#111216]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                  <span className="absolute top-3 left-3 rounded bg-black/75 px-2.5 py-1 font-mono text-[11px] font-medium text-white backdrop-blur-xs">
                    {item.sku}
                  </span>
                  <span className="absolute top-3 right-3 rounded bg-white/90 px-2.5 py-1 text-[11px] font-medium text-[#1d1d1f]">
                    {item.categoryLabel}
                  </span>
                </div>

                <div className="p-5">
                  <h3 className="text-lg font-semibold leading-snug text-[#1d1d1f]">
                    {item.name}
                  </h3>

                  <div className="mt-3 flex items-baseline gap-1.5">
                    <span className="text-2xl font-bold tracking-tight text-[#0066cc]">
                      {formatVnd(item.priceVnd)}
                    </span>
                    <span className="text-xs text-[#6e6e73]">{item.unit}</span>
                  </div>
                  <p className="mt-1 text-[11.5px] text-[#6e6e73]">{item.vatNote}</p>

                  <p className="mt-3 text-[13.5px] leading-relaxed text-[#424245]">
                    {item.summary}
                  </p>

                  {!compact && (
                    <ul className="mt-4 space-y-1.5 border-t border-black/[0.06] pt-3.5 text-xs text-[#424245]">
                      {item.deliverables.map((d) => (
                        <li key={d} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0066cc]" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <p className="mt-3 text-xs font-medium text-[#1d1d1f]">
                    Thời gian triển khai: <span className="text-[#515154]">{item.deliveryTime}</span>
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 border-t border-black/[0.06] bg-[#fbfbfd] p-4">
                <button
                  type="button"
                  onClick={() => handleAdd(item)}
                  className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-md border px-3 py-2.5 text-xs font-semibold transition ${
                    isAdded
                      ? "border-emerald-600 bg-emerald-50 text-emerald-700"
                      : "border-[#d2d2d7] bg-white text-[#1d1d1f] hover:border-[#1d1d1f]"
                  }`}
                >
                  {isAdded ? <Check className="h-3.5 w-3.5" /> : <ShoppingCart className="h-3.5 w-3.5" />}
                  <span>{isAdded ? "Đã thêm" : "Thêm vào giỏ"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleBuyNow(item)}
                  className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-md bg-[#0066cc] px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-[#004c99]"
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  <span>Đặt mua ngay</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
