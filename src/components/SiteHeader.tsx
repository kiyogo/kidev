"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, ShoppingCart, X } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { useCart } from "@/components/CartProvider";
import { cn } from "@/lib/cn";

const NAV_LINKS = [
  { href: "/services", label: "Sản phẩm & Dịch vụ" },
  { href: "/ecosystem", label: "Hệ sinh thái" },
  { href: "/lab", label: "Phòng Lab" },
  { href: "/stack", label: "Kiến trúc" },
  { href: "/manifesto", label: "Tuyên ngôn" },
];

const DARK_HERO_PATHS = new Set(["/", "/lab", "/manifesto"]);

interface SiteHeaderProps {
  onOpenCommand: () => void;
}

export function SiteHeader({ onOpenCommand }: SiteHeaderProps) {
  const pathname = usePathname();
  const { totalItems } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isDarkHero = DARK_HERO_PATHS.has(pathname);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const darkMode = isDarkHero;

  return (
    <header
      className={cn(
        "z-40 w-full transition-all duration-300",
        isDarkHero ? "fixed inset-x-0 top-0" : "sticky top-0",
        darkMode
          ? scrolled
            ? "border-b border-white/[0.08] bg-[#07080b]/82 backdrop-blur-2xl"
            : "border-b border-transparent bg-transparent"
          : "border-b border-black/[0.07] bg-white/88 backdrop-blur-2xl"
      )}
    >
      <div className="mx-auto flex h-[68px] max-w-[1280px] items-center justify-between px-5 sm:px-8">
        <BrandMark tone={darkMode ? "dark" : "light"} />

        {/* Centered floating pill navigation */}
        <nav
          aria-label="Điều hướng chính"
          className={cn(
            "hidden items-center gap-1 rounded-full p-1 md:flex",
            darkMode
              ? "border border-white/[0.09] bg-white/[0.04]"
              : "border border-black/[0.07] bg-black/[0.03]"
          )}
        >
          {NAV_LINKS.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-4 py-1.5 text-[13.5px] font-medium transition-all",
                  darkMode
                    ? active
                      ? "bg-white/[0.14] text-white"
                      : "text-white/70 hover:bg-white/[0.07] hover:text-white"
                    : active
                    ? "bg-white text-[#1d1d1f] shadow-[0_1px_4px_rgba(0,0,0,0.08)]"
                    : "text-[#424245] hover:text-[#1d1d1f]"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right balanced action group */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenCommand}
            className={cn(
              "inline-flex h-9 items-center gap-2 rounded-full px-3 text-xs transition",
              darkMode
                ? "border border-white/[0.1] bg-white/[0.04] text-white/70 hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
                : "border border-black/[0.08] bg-black/[0.03] text-[#424245] hover:border-black/20 hover:text-[#1d1d1f]"
            )}
            aria-label="Tìm kiếm nhanh (⌘K)"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden font-mono text-[11px] opacity-70 sm:inline">⌘K</span>
          </button>

          <Link
            href="/order"
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-medium transition",
              darkMode
                ? "bg-[#0066cc] text-white hover:bg-[#0077ed]"
                : "bg-[#0066cc] text-white hover:bg-[#004c99]"
            )}
          >
            <ShoppingCart className="h-3.5 w-3.5" />
            <span>Đặt hàng</span>
            {totalItems > 0 && (
              <span className="ml-0.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-white px-1 font-mono text-[10px] font-bold text-[#0066cc]">
                {totalItems}
              </span>
            )}
          </Link>

          <Link
            href="/connect"
            className={cn(
              "hidden rounded-full px-4 py-2 text-[13px] font-medium transition lg:inline-flex",
              darkMode
                ? "bg-white text-[#0e1116] hover:bg-white/90"
                : "bg-[#1d1d1f] text-white hover:bg-[#0066cc]"
            )}
          >
            Kết nối
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className={cn(
              "inline-flex h-9 w-9 items-center justify-center rounded-full transition md:hidden",
              darkMode
                ? "border border-white/12 bg-white/[0.05] text-white"
                : "border border-black/10 bg-black/[0.03] text-[#1d1d1f]"
            )}
            aria-label={mobileOpen ? "Đóng menu" : "Mở menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          className={cn(
            "border-t px-6 py-6 backdrop-blur-2xl md:hidden",
            darkMode
              ? "border-white/10 bg-[#07080b]/96 text-white"
              : "border-black/10 bg-white/98 text-[#1d1d1f]"
          )}
        >
          <div className="flex flex-col space-y-1">
            {[...NAV_LINKS, { href: "/order", label: `Giỏ hàng & Đặt hàng (${totalItems})` }, { href: "/connect", label: "Kết nối" }].map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-xl px-3 py-2.5 text-base font-medium transition",
                    darkMode
                      ? active
                        ? "bg-white/10 text-white"
                        : "text-white/75 hover:bg-white/5 hover:text-white"
                      : active
                      ? "bg-[#f5f5f7] text-[#1d1d1f]"
                      : "text-[#424245] hover:bg-[#f5f5f7]"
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
