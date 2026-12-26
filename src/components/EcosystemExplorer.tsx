"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import {
  ECOSYSTEM_CATEGORIES,
  ECOSYSTEM_PRODUCTS,
  type EcosystemCategory,
} from "@/data/ecosystem";

export function EcosystemExplorer() {
  const [category, setCategory] = useState<"Tất cả" | EcosystemCategory>("Tất cả");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ECOSYSTEM_PRODUCTS.filter((p) => {
      const catMatch = category === "Tất cả" || p.category === category;
      const queryMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.techStack.some((t) => t.toLowerCase().includes(q));
      return catMatch && queryMatch;
    });
  }, [category, query]);

  return (
    <div>
      {/* Clean Filter Bar */}
      <div className="flex flex-col justify-between gap-4 border-y border-[#e4e4df] py-4 lg:flex-row lg:items-center">
        <div className="flex flex-wrap gap-2">
          {ECOSYSTEM_CATEGORIES.map((cat) => {
            const active = cat === category;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${
                  active
                    ? "bg-[#0e1116] text-white"
                    : "bg-[#f4f3ee] text-[#4b5563] hover:text-[#0e1116]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6b7280]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Lọc theo tên, Rust, E2EE, VietQR..."
            className="w-full rounded-md border border-[#dcdad2] bg-white py-2 pl-9 pr-3 text-xs text-[#0e1116] placeholder:text-[#9ca3af] focus:border-[#1d4ed8] focus:outline-none"
          />
        </div>
      </div>

      {/* Asymmetric Editorial Portfolio Rows */}
      {filtered.length === 0 ? (
        <div className="py-20 text-center text-sm text-[#6b7280]">
          Không có hệ thống nào khớp với bộ lọc hiện tại.
        </div>
      ) : (
        <div className="divide-y divide-[#e4e4df]">
          {filtered.map((product) => (
            <article
              key={product.slug}
              className="grid gap-8 py-12 lg:grid-cols-12 lg:items-start lg:gap-12"
            >
              <Link
                href={`/ecosystem/${product.slug}`}
                className="group block overflow-hidden border border-[#e4e4df] bg-[#f4f3ee] lg:col-span-6"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.imageAlt}
                    className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.015]"
                  />
                </div>
              </Link>

              <div className="flex flex-col justify-between lg:col-span-6">
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-[#6b7280]">
                    <span className="font-medium text-[#1d4ed8]">{product.category}</span>
                    <span>·</span>
                    <span>{product.status}</span>
                    {product.domain && (
                      <>
                        <span>·</span>
                        <span className="font-mono text-[#0e1116]">{product.domain}</span>
                      </>
                    )}
                  </div>

                  <h2 className="mt-3 text-2xl font-bold tracking-[-0.025em] text-[#0e1116] sm:text-3xl">
                    <Link
                      href={`/ecosystem/${product.slug}`}
                      className="transition hover:text-[#1d4ed8]"
                    >
                      {product.name}
                    </Link>
                  </h2>

                  <p className="mt-3 text-base leading-relaxed text-[#374151]">
                    {product.tagline}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#4b5563]">
                    {product.summary}
                  </p>

                  <div className="mt-6 grid gap-4 border-y border-[#e4e4df] py-4 sm:grid-cols-3">
                    {product.specs.map((spec) => (
                      <div key={spec.label}>
                        <div className="text-xs text-[#6b7280]">{spec.label}</div>
                        <div className="mt-0.5 text-xs font-semibold text-[#0e1116]">
                          {spec.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <div className="font-mono text-xs text-[#6b7280]">
                    {product.techStack.slice(0, 4).join(" · ")}
                  </div>

                  <div className="flex items-center gap-5 text-sm font-medium">
                    <Link
                      href={`/ecosystem/${product.slug}`}
                      className="border-b border-[#0e1116] pb-0.5 text-[#0e1116] transition hover:border-[#1d4ed8] hover:text-[#1d4ed8]"
                    >
                      Hồ sơ kiến trúc
                    </Link>
                    {product.liveUrl && (
                      <a
                        href={product.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[#4b5563] transition hover:text-[#1d4ed8]"
                      >
                        Mở trang vận hành
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
