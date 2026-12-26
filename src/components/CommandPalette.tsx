"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { ECOSYSTEM_PRODUCTS } from "@/data/ecosystem";
import { LAB_TRACKS } from "@/data/lab";

interface CommandItem {
  id: string;
  label: string;
  meta: string;
  group: "Trang chính" | "Hệ sinh thái KIYO" | "Phòng Lab";
  href: string;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<CommandItem[]>(() => {
    const base: CommandItem[] = [
      { id: "home", label: "Trang chủ KIYODEV", meta: "/", group: "Trang chính", href: "/" },
      {
        id: "workbench",
        label: "Phòng thử nghiệm công nghệ trực tiếp",
        meta: "/#workbench",
        group: "Trang chính",
        href: "/#workbench",
      },
      {
        id: "ecosystem",
        label: "Hệ sinh thái sản phẩm KIYO",
        meta: "/ecosystem",
        group: "Trang chính",
        href: "/ecosystem",
      },
      {
        id: "lab",
        label: "Phòng Lab R&D hệ thống lõi",
        meta: "/lab",
        group: "Trang chính",
        href: "/lab",
      },
      {
        id: "stack",
        label: "Kiến trúc công nghệ toàn tầng",
        meta: "/stack",
        group: "Trang chính",
        href: "/stack",
      },
      {
        id: "manifesto",
        label: "Tuyên ngôn kỹ thuật KIYODEV",
        meta: "/manifesto",
        group: "Trang chính",
        href: "/manifesto",
      },
      {
        id: "connect",
        label: "Kết nối chiến lược và hợp tác R&D",
        meta: "/connect",
        group: "Trang chính",
        href: "/connect",
      },
    ];

    const products: CommandItem[] = ECOSYSTEM_PRODUCTS.map((p) => ({
      id: `product-${p.slug}`,
      label: `${p.name} (${p.category})`,
      meta: p.domain ?? p.status,
      group: "Hệ sinh thái KIYO",
      href: `/ecosystem/${p.slug}`,
    }));

    const labs: CommandItem[] = LAB_TRACKS.map((l) => ({
      id: `lab-${l.id}`,
      label: l.title,
      meta: l.domain,
      group: "Phòng Lab",
      href: `/lab#${l.id}`,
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
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#0e1116]/50 px-4 pt-[12vh] backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Tìm kiếm nhanh KIYODEV"
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-lg border border-[#dcdad2] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#e4e4df] px-4 py-3.5">
          <Search className="h-4 w-4 text-[#6b7280]" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelected(0);
            }}
            placeholder="Tìm sản phẩm, hồ sơ kiến trúc, nghiên cứu..."
            className="w-full bg-transparent text-sm text-[#0e1116] placeholder:text-[#9ca3af] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded p-1 text-[#6b7280] transition hover:bg-[#f4f3ee] hover:text-[#0e1116]"
            aria-label="Đóng"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[54vh] overflow-y-auto py-1.5">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-sm text-[#6b7280]">
              Không tìm thấy nội dung phù hợp cho &ldquo;{query}&rdquo;.
            </div>
          ) : (
            filtered.map((item, idx) => {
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
                  className={`flex w-full items-center justify-between gap-4 px-4 py-2.5 text-left transition ${
                    isSelected ? "bg-[#f4f3ee] text-[#0e1116]" : "text-[#374151]"
                  }`}
                >
                  <div className="min-w-0">
                    <div className="truncate text-sm font-medium">{item.label}</div>
                    <div className="text-xs text-[#6b7280]">{item.group}</div>
                  </div>
                  <span className="shrink-0 font-mono text-xs text-[#6b7280]">
                    {item.meta}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#e4e4df] bg-[#f8f8f6] px-4 py-2 text-xs text-[#6b7280]">
          <span>Lên/Xuống để chọn, Enter để mở, Esc để đóng</span>
          <span className="font-mono">KIYODEV</span>
        </div>
      </div>
    </div>
  );
}
