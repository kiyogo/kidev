"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Search } from "lucide-react";
import {
  ECOSYSTEM_CATEGORIES,
  ECOSYSTEM_PRODUCTS,
  type EcosystemCategory,
  type EcosystemProduct,
} from "@/data/ecosystem";
import { SpotlightCard } from "@/components/SpotlightCard";

const STATUS_STYLE: Record<EcosystemProduct["status"], string> = {
  Production: "border-emerald-400/25 bg-emerald-400/10 text-emerald-300",
  "Active R&D": "border-cyan-400/30 bg-cyan-400/10 text-cyan-300",
  "Core Infrastructure": "border-violet-400/30 bg-violet-400/10 text-violet-300",
};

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
      {/* Filter & Search Bar */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#080d18] p-4 lg:flex-row lg:items-center">
        <div className="flex flex-wrap gap-1.5">
          {ECOSYSTEM_CATEGORIES.map((cat) => {
            const active = cat === category;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition ${
                  active
                    ? "border-cyan-400/50 bg-cyan-400/15 text-cyan-200"
                    : "border-white/[0.08] bg-white/[0.02] text-slate-400 hover:border-white/20 hover:text-white"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Lọc theo tên, Rust, E2EE, VietQR..."
            className="w-full rounded-xl border border-white/10 bg-[#04070f] py-2 pl-9 pr-3 text-xs text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none"
          />
        </div>
      </div>

      {/* Filtered Grid */}
      {filtered.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-white/[0.08] bg-[#080d18] py-16 text-center font-mono text-sm text-slate-400">
          Không có hệ thống nào khớp với bộ lọc hiện tại.
        </div>
      ) : (
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {filtered.map((product) => (
            <SpotlightCard key={product.slug} accent={product.accent} crosshairs>
              <div className="flex h-full flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-slate-400">
                      <span className="text-cyan-400">{product.index}</span> ·{" "}
                      {product.codename}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${STATUS_STYLE[product.status]}`}
                    >
                      {product.status}
                    </span>
                  </div>

                  <div className="mt-4 flex items-baseline justify-between gap-3">
                    <h2 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-white">
                      {product.name}
                    </h2>
                    {product.domain && (
                      <span className="font-mono text-xs text-cyan-300/80">
                        {product.domain}
                      </span>
                    )}
                  </div>

                  <p className="mt-2 text-sm font-medium text-slate-200">
                    {product.tagline}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {product.summary}
                  </p>

                  <div className="mt-5 grid gap-2 sm:grid-cols-3">
                    {product.specs.map((s) => (
                      <div
                        key={s.label}
                        className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2"
                      >
                        <div className="font-mono text-[10px] uppercase text-slate-500">
                          {s.label}
                        </div>
                        <div className="mt-0.5 truncate font-mono text-xs text-slate-200">
                          {s.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {product.techStack.slice(0, 4).map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-slate-400"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4">
                    {product.liveUrl && (
                      <a
                        href={product.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs text-slate-400 transition hover:text-white"
                      >
                        <span>Truy cập</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    <Link
                      href={`/ecosystem/${product.slug}`}
                      className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-cyan-300 transition hover:text-white"
                    >
                      <span>Hồ sơ kiến trúc</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      )}
    </div>
  );
}
