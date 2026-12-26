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
      className={cn("inline-flex items-center gap-2.5 select-none", className)}
      aria-label="KIYODEV Trang chủ"
    >
      <img
        src="/brand/kiyodev-mark.png"
        alt="KIYODEV"
        width={24}
        height={24}
        className="h-6 w-6 object-contain"
      />
      <span
        className={cn(
          "text-[14px] font-semibold tracking-[0.14em]",
          tone === "dark" ? "text-[#f5f5f7]" : "text-[#1d1d1f]"
        )}
      >
        KIYODEV
      </span>
    </Link>
  );
}
