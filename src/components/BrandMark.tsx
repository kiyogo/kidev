import Link from "next/link";
import { cn } from "@/lib/cn";

interface BrandMarkProps {
  tone?: "light" | "dark";
  className?: string;
}

export function BrandMark({ tone = "dark", className }: BrandMarkProps) {
  return (
    <Link
      href="/"
      className={cn(
        "group inline-flex items-center gap-2.5 rounded-lg py-1 select-none focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/30",
        className
      )}
      aria-label="KIYODEV Trang chủ"
    >
      <img
        src="/brand/kiyodev-mark.png"
        alt="KIYODEV"
        width={28}
        height={28}
        className="h-7 w-7 object-contain transition-transform duration-300 group-hover:scale-[1.04]"
      />
      <span
        className={cn(
          "text-[15px] font-semibold tracking-[0.08em] transition-opacity group-hover:opacity-85",
          tone === "dark" ? "text-white" : "text-[#1d1d1f]"
        )}
      >
        KIYODEV
      </span>
    </Link>
  );
}
