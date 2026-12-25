"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Compass,
  Cpu,
  FlaskConical,
  Layers,
  Mail,
  Search,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";
import { ECOSYSTEM_PRODUCTS } from "@/data/ecosystem";
import { LAB_TRACKS } from "@/data/lab";

interface CommandItem {
  id: string;
  label: string;
  meta: string;
  group: "Điều hướng" | "Hệ sinh thái KIYO" | "R&D Lab";
  href: string;
  icon: "nav" | "product" | "lab" | "stack" | "connect" | "manifesto" | "workbench";
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

const ICON_MAP = {
  nav: Compass,
  product: Cpu,
  lab: FlaskConical,
  stack: Layers,
  connect: Mail,
  manifesto: Sparkles,
  workbench: Terminal,
};

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<CommandItem[]>(() => {
    const base: CommandItem[] = [
      {
        id: "home",
        label: "Trang chủ · Tổng quan KIYODEV",
        meta: "/",
        group: "Điều hướng",
        href: "/",
        icon: "nav",
      },
      {
        id: "workbench",
        label: "Interactive Engineering Workbench (Live Sandbox)",
        meta: "/#workbench",
        group: "Điều hướng",
        href: "/#workbench",
        icon: "workbench",
      },
      {
        id: "ecosystem",
        label: "Hệ sinh thái sản phẩm KIYO",
        meta: "/ecosystem",
        group: "Điều hướng",
        href: "/ecosystem",
        icon: "product",
      },
      {
        id: "lab",
        label: "KiyoDev R&D Lab — Nghiên cứu hệ thống lõi",
        meta: "/lab",
        group: "Điều hướng",
        href: "/lab",
        icon: "lab",
      },
      {
        id: "stack",
        label: "Kiến trúc công nghệ toàn tầng (Silicon → Pixel)",
        meta: "/stack",
        group: "Điều hướng",
        href: "/stack",
        icon: "stack",
      },
      {
        id: "manifesto",
        label: "Triết lý kỹ thuật & Chuẩn mực code",
        meta: "/manifesto",
        group: "Điều hướng",
        href: "/manifesto",
        icon: "manifesto",
      },
      {
        id: "connect",
        label: "Kết nối chiến lược · Hợp tác R&D & Hạ tầng",
        meta: "/connect",
        group: "Điều hướng",
        href: "/connect",
        icon: "connect",
      },
    ];

    const products: CommandItem[] = ECOSYSTEM_PRODUCTS.map((p) => ({
      id: `product-${p.slug}`,
      label: `${p.name} — ${p.category}`,
      meta: p.domain ?? p.status,
      group: "Hệ sinh thái KIYO",
      href: `/ecosystem/${p.slug}`,
      icon: "product",
    }));

    const labs: CommandItem[] = LAB_TRACKS.map((l) => ({
      id: `lab-${l.id}`,
      label: l.title,
      meta: l.code,
      group: "R&D Lab",
      href: `/lab#${l.id}`,
      icon: "lab",
    }));

    return [...base, ...products, ...labs];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        i.meta.toLowerCase().includes(q) ||
        i.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setSelected(0);
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelected((s) => (filtered.length ? (s + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelected((s) =>
          filtered.length ? (s - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[selected]) {
        e.preventDefault();
        router.push(filtered[selected].href);
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, filtered, selected, router, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-[12vh] backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Bảng lệnh điều hướng nhanh KIYODEV"
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-white/15 bg-[#090f1d] shadow-[0_30px_90px_-15px_rgba(0,0,0,0.9)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
          <Search className="h-4 w-4 text-cyan-400" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelected(0);
            }}
            placeholder="Tìm sản phẩm, kiến trúc, R&D Lab hoặc trang..."
            className="w-full bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-white/10 p-1 text-slate-400 transition hover:border-white/20 hover:text-white"
            aria-label="Đóng bảng lệnh"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="max-h-[54vh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="py-10 text-center font-mono text-xs text-slate-500">
              Không tìm thấy mục phù hợp cho &ldquo;{query}&rdquo;
            </div>
          ) : (
            filtered.map((item, idx) => {
              const Icon = ICON_MAP[item.icon];
              const isSelected = idx === selected;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setSelected(idx)}
                  onClick={() => {
                    router.push(item.href);
                    onClose();
                  }}
                  className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition ${
                    isSelected
                      ? "bg-white/[0.08] text-white"
                      : "text-slate-300 hover:bg-white/[0.04]"
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border ${
                        isSelected
                          ? "border-cyan-400/40 bg-cyan-400/15 text-cyan-300"
                          : "border-white/10 bg-white/[0.03] text-slate-400"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-medium">
                        {item.label}
                      </div>
                      <div className="font-mono text-[11px] text-slate-500">
                        {item.group}
                      </div>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <span className="hidden font-mono text-[11px] text-slate-500 sm:inline">
                      {item.meta}
                    </span>
                    <ArrowRight
                      className={`h-3.5 w-3.5 transition ${
                        isSelected
                          ? "translate-x-0.5 text-cyan-300"
                          : "text-slate-600"
                      }`}
                    />
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-white/10 bg-white/[0.02] px-4 py-2.5 font-mono text-[11px] text-slate-500">
          <span>↑↓ di chuyển · Enter mở nhanh · Esc đóng</span>
          <span className="text-cyan-400/80">KIYODEV // CMD</span>
        </div>
      </div>
    </div>
  );
}
