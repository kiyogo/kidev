"use client";

import React, { useRef, useState } from "react";
import { cn } from "@/lib/cn";

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  accent?: "cyan" | "blue" | "violet" | "magenta" | "emerald" | "amber";
  crosshairs?: boolean;
}

const ACCENT_GLOW: Record<NonNullable<SpotlightCardProps["accent"]>, string> = {
  cyan: "rgba(34, 211, 238, 0.16)",
  blue: "rgba(59, 130, 246, 0.18)",
  violet: "rgba(139, 92, 246, 0.18)",
  magenta: "rgba(217, 70, 239, 0.16)",
  emerald: "rgba(16, 185, 129, 0.16)",
  amber: "rgba(245, 158, 11, 0.16)",
};

export function SpotlightCard({
  accent = "cyan",
  crosshairs = false,
  className,
  children,
  onMouseMove,
  onMouseEnter,
  onMouseLeave,
  ...props
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [active, setActive] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (rect) {
      setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    }
    onMouseMove?.(e);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={(e) => {
        setActive(true);
        onMouseEnter?.(e);
      }}
      onMouseLeave={(e) => {
        setActive(false);
        onMouseLeave?.(e);
      }}
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#080d18]/90 transition-colors duration-300 hover:border-white/[0.16]",
        className
      )}
      {...props}
    >
      {/* Dynamic cursor spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-300"
        style={{
          opacity: active ? 1 : 0,
          background: `radial-gradient(460px circle at ${pos.x}px ${pos.y}px, ${ACCENT_GLOW[accent]}, transparent 60%)`,
        }}
      />

      {/* Subtle architectural corner markers */}
      {crosshairs && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-2.5 font-mono text-[10px] text-white/20 transition-colors group-hover:text-cyan-400/60"
          >
            +
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-3 top-2.5 font-mono text-[10px] text-white/20 transition-colors group-hover:text-violet-400/60"
          >
            +
          </span>
        </>
      )}

      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
