"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, X } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { cn } from "@/lib/cn";

const NAV_LINKS = [
  { href: "/ecosystem", label: "Hệ sinh thái" },
  { href: "/lab", label: "Phòng Lab" },
  { href: "/stack", label: "Kiến trúc" },
  { href: "/manifesto", label: "Tuyên ngôn" },
  { href: "/connect", label: "Kết nối" },
];

interface SiteHeaderProps {
  onOpenCommand: () => void;
}

export function SiteHeader({ onOpenCommand }: SiteHeaderProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 h-[52px] border-b border-white/[0.08] bg-[#161617]/82 backdrop-blur-2xl">
      <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between px-5 sm:px-8">
        <BrandMark tone="dark" />

        <nav className="hidden items-center gap-8 md:flex" aria-label="Điều hướng chính">
          {NAV_LINKS.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-[13px] tracking-[-0.01em] transition-colors",
                  active
                    ? "font-medium text-white"
                    : "font-normal text-[#f5f5f7]/72 hover:text-white"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenCommand}
            className="inline-flex items-center gap-2 rounded-full px-2.5 py-1 text-[#f5f5f7]/75 transition hover:bg-white/10 hover:text-white"
            aria-label="Tìm kiếm nhanh (⌘K)"
          >
            <Search className="h-4 w-4" />
            <span className="hidden font-mono text-[11px] text-[#f5f5f7]/50 sm:inline">
              ⌘K
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#f5f5f7]/80 transition hover:bg-white/10 md:hidden"
            aria-label={mobileOpen ? "Đóng menu" : "Mở menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#161617]/98 px-6 py-6 backdrop-blur-2xl md:hidden">
          <div className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "py-2.5 text-lg font-medium tracking-[-0.02em]",
                    active ? "text-white" : "text-[#f5f5f7]/70 hover:text-white"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
