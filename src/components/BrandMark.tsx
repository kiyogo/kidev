import Link from "next/link";
import { cn } from "@/lib/cn";

interface BrandMarkProps {
  showTagline?: boolean;
  size?: "sm" | "md";
  className?: string;
}

export function BrandMark({
  showTagline = false,
  size = "sm",
  className,
}: BrandMarkProps) {
  return (
    <Link
      href="/"
      className={cn("group inline-flex items-center gap-3 select-none", className)}
      aria-label="KIYODEV Trang chủ"
    >
      <span className="relative flex items-center justify-center">
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-lg bg-gradient-to-tr from-cyan-400/40 via-blue-500/30 to-fuchsia-500/40 blur-md opacity-60 transition-opacity duration-300 group-hover:opacity-100"
        />
        <img
          src="/brand/kiyodev-mark.png"
          alt="KIYODEV Mark"
          width={size === "md" ? 36 : 30}
          height={size === "md" ? 36 : 30}
          className={cn(
            "relative object-contain drop-shadow-[0_0_12px_rgba(34,211,238,0.35)]",
            size === "md" ? "h-9 w-9" : "h-7 w-7"
          )}
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-[family-name:var(--font-space-grotesk)] font-bold tracking-[0.14em] text-white",
            size === "md" ? "text-lg" : "text-[15px]"
          )}
        >
          KIYO<span className="text-kd-gradient">DEV</span>
        </span>
        {showTagline && (
          <span className="mt-1 font-mono text-[10px] tracking-[0.12em] text-slate-400">
            TẬN TÂM TRONG TỪNG DÒNG CODE
          </span>
        )}
      </span>
    </Link>
  );
}
