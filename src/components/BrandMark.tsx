import Link from "next/link";
import { cn } from "@/lib/cn";

interface BrandMarkProps {
  tone?: "light" | "dark";
  showTagline?: boolean;
  className?: string;
}

export function BrandMark({
  tone = "light",
  showTagline = false,
  className,
}: BrandMarkProps) {
  return (
    <Link
      href="/"
      className={cn("inline-flex items-center gap-3 select-none", className)}
      aria-label="KIYODEV Trang chủ"
    >
      <img
        src="/brand/kiyodev-mark.png"
        alt="KIYODEV"
        width={30}
        height={30}
        className="h-7 w-7 object-contain"
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "text-[15px] font-bold tracking-[0.12em]",
            tone === "dark" ? "text-white" : "text-[#0e1116]"
          )}
        >
          KIYODEV
        </span>
        {showTagline && (
          <span
            className={cn(
              "mt-1 text-[11px] font-normal tracking-normal",
              tone === "dark" ? "text-neutral-400" : "text-[#6b7280]"
            )}
          >
            Tận tâm trong từng dòng code
          </span>
        )}
      </span>
    </Link>
  );
}
