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
    <header className="sticky top-0 z-40 border-b border-[#e4e4df] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <BrandMark tone="light" />

        <nav className="hidden items-center gap-8 md:flex" aria-label="Điều hướng chính">
          {NAV_LINKS.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative py-1 text-[15px] transition-colors",
                  active
                    ? "font-semibold text-[#0e1116]"
                    : "font-normal text-[#4b5563] hover:text-[#0e1116]"
                )}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-[#1d4ed8]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenCommand}
            className="hidden items-center gap-2.5 rounded-md border border-[#e4e4df] bg-[#f8f8f6] px-3 py-1.5 text-xs text-[#4b5563] transition hover:border-[#0e1116]/30 hover:text-[#0e1116] sm:inline-flex"
            aria-label="Mở tìm kiếm nhanh"
          >
            <Search className="h-3.5 w-3.5" />
            <span>Tìm nhanh</span>
            <kbd className="font-mono text-[11px] text-[#6b7280]">⌘K</kbd>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#e4e4df] text-[#0e1116] md:hidden"
            aria-label={mobileOpen ? "Đóng menu" : "Mở menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#e4e4df] bg-white px-5 py-5 md:hidden">
          <div className="flex flex-col divide-y divide-[#ecece7]">
            {NAV_LINKS.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "py-3.5 text-base",
                    active ? "font-semibold text-[#1d4ed8]" : "text-[#0e1116]"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenCommand();
            }}
            className="mt-4 flex w-full items-center justify-between rounded-md border border-[#e4e4df] bg-[#f4f3ee] px-3.5 py-2.5 text-sm text-[#4b5563]"
          >
            <span>Tìm kiếm nhanh toàn trang</span>
            <kbd className="font-mono text-xs text-[#6b7280]">⌘K</kbd>
          </button>
        </div>
      )}
    </header>
  );
}
