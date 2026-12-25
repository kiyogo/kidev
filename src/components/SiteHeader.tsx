"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Command, Menu, X } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { cn } from "@/lib/cn";

const NAV_LINKS = [
  { href: "/ecosystem", label: "Hệ sinh thái" },
  { href: "/lab", label: "R&D Lab" },
  { href: "/stack", label: "Kiến trúc" },
  { href: "/manifesto", label: "Triết lý" },
  { href: "/connect", label: "Kết nối" },
];

interface SiteHeaderProps {
  onOpenCommand: () => void;
}

export function SiteHeader({ onOpenCommand }: SiteHeaderProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#04060c]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <BrandMark />

        <nav className="hidden items-center gap-1 md:flex" aria-label="Điều hướng chính">
          {NAV_LINKS.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-white/[0.08] text-white"
                    : "text-slate-400 hover:bg-white/[0.04] hover:text-white"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenCommand}
            className="hidden items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-slate-400 transition hover:border-cyan-400/40 hover:bg-white/[0.06] hover:text-white sm:inline-flex"
            aria-label="Mở bảng lệnh nhanh"
          >
            <Command className="h-3.5 w-3.5 text-cyan-400" />
            <span>Tìm nhanh</span>
            <kbd className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] text-slate-300">
              ⌘K
            </kbd>
          </button>

          <Link
            href="/connect"
            className="hidden items-center gap-1.5 rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-1.5 text-xs font-semibold text-cyan-200 transition hover:border-cyan-300/60 hover:bg-cyan-400/20 hover:text-white md:inline-flex"
          >
            <span>Hợp tác R&amp;D</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-300 md:hidden"
            aria-label="Mở menu điều hướng"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/[0.07] bg-[#060a14] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-lg px-3 py-2.5 text-sm font-medium",
                    active
                      ? "bg-white/[0.08] text-white"
                      : "text-slate-300 hover:bg-white/[0.04]"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCommand();
              }}
              className="mt-2 flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2.5 font-mono text-xs text-slate-300"
            >
              <span>Bảng lệnh nhanh</span>
              <span className="text-cyan-400">⌘K</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
