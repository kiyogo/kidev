"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ECOSYSTEM_CATEGORIES,
  ECOSYSTEM_PRODUCTS,
  type EcosystemCategory,
} from "@/data/ecosystem";

export function EcosystemExplorer() {
  const [category, setCategory] = useState<"Tất cả" | EcosystemCategory>("Tất cả");

  const filtered = useMemo(() => {
    if (category === "Tất cả") return ECOSYSTEM_PRODUCTS;
    return ECOSYSTEM_PRODUCTS.filter((p) => p.category === category);
  }, [category]);

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2">
        {ECOSYSTEM_CATEGORIES.map((cat) => {
          const active = cat === category;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full px-4 py-2 text-xs font-medium transition sm:text-sm ${
                active
                  ? "bg-[#1d1d1f] text-white"
                  : "bg-[#f5f5f7] text-[#6e6e73] hover:bg-[#e8e8ed] hover:text-[#1d1d1f]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {filtered.map((product, idx) => (
          <Link
            key={product.slug}
            href={`/ecosystem/${product.slug}`}
            className={`group relative flex flex-col justify-end overflow-hidden rounded-[28px] bg-[#111216] p-8 sm:p-10 ${
              idx === 0 && category === "Tất cả"
                ? "h-[480px] sm:h-[580px] md:col-span-2"
                : "h-[440px] sm:h-[520px]"
            }`}
          >
            <img
              src={product.image}
              alt={product.imageAlt}
              className="absolute inset-0 h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/30 to-transparent"
            />

            <div className="relative z-10 max-w-xl">
              <div className="text-xs font-medium text-white/70">
                {product.domain ?? product.category}
              </div>
              <h2 className="mt-1.5 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
                {product.name}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#d2d2d7] sm:text-base">
                {product.shortPitch}
              </p>
              <div className="mt-4 text-sm font-medium text-[#2997ff] group-hover:underline">
                Xem chi tiết ›
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
