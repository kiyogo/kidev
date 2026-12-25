"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Cpu, Globe, KeyRound, Layers, Server, Shield } from "lucide-react";

interface TopologyNode {
  id: string;
  slug: string;
  label: string;
  sublabel: string;
  layer: string;
  protocol: string;
  status: string;
  summary: string;
  x: number;
  y: number;
  color: string;
  icon: "cpu" | "shield" | "globe" | "layers" | "server" | "key";
}

const NODES: TopologyNode[] = [
  {
    id: "amdrive",
    slug: "amdrive",
    label: "amdrive",
    sublabel: "Rust GPU · gfx803",
    layer: "SILICON / KERNEL",
    protocol: "PTX → LLVM → AMDGCN",
    status: "Active R&D",
    summary:
      "Driver GPU AMD Polaris viết bằng #![no_std] Rust với lớp tương thích CUDA ABI & kiểm thử vi sai SHA-256.",
    x: 16,
    y: 18,
    color: "#22d3ee",
    icon: "cpu",
  },
  {
    id: "edgecloud",
    slug: "edgecloud",
    label: "EdgeCloud",
    sublabel: "Rust WAF · ALTCHA PoW",
    layer: "NETWORK EDGE",
    protocol: "L7 Shield · :8085 Sidecar",
    status: "Core Infra",
    summary:
      "Tuyến phòng thủ tầng biên viết bằng Rust chống L7 flood, rate-limit và xác thực mật mã ALTCHA PoW.",
    x: 84,
    y: 18,
    color: "#8b5cf6",
    icon: "shield",
  },
  {
    id: "kipay",
    slug: "kipay",
    label: "KiPay",
    sublabel: "VietQR · NAPAS 247",
    layer: "FINTECH RAIL",
    protocol: "EMVCo TLV · Signed Webhook",
    status: "kipay.vn",
    summary:
      "Thanh toán mã QR trực tiếp về ngân hàng, danh bạ 78 ngân hàng Việt Nam & đối soát webhook tự động.",
    x: 12,
    y: 52,
    color: "#10b981",
    icon: "globe",
  },
  {
    id: "kishop",
    slug: "kishop",
    label: "Kishop",
    sublabel: "5 Portals · E2EE",
    layer: "DIGITAL COMMERCE",
    protocol: "WebCrypto AES-GCM · SSO",
    status: "shop.kiyo.vn",
    summary:
      "Sàn giao dịch số Multi-Portal Next.js 16 + NestJS 11 + Risk Engine + Android Jetpack Compose.",
    x: 88,
    y: 52,
    color: "#d946ef",
    icon: "layers",
  },
  {
    id: "kiyomc",
    slug: "kiyomc",
    label: "KiyoMC",
    sublabel: "NVMe Game Cloud",
    layer: "CLOUD COMPUTE",
    protocol: "Edge Router · Rust Wake",
    status: "kiyomc.com",
    summary:
      "Hạ tầng Game Cloud NVMe Gen4, Edge Router độc lập, Rust Neth Void Lobby & MinePanel đa máy chủ.",
    x: 20,
    y: 84,
    color: "#3b82f6",
    icon: "server",
  },
  {
    id: "kiyo-identity",
    slug: "kiyo-identity",
    label: "KIYO Core",
    sublabel: "SSO · Mail · ERP",
    layer: "ENTERPRISE CORE",
    protocol: "Dual-Layer SSO · Sandbox",
    status: "demo.kiyo.vn",
    summary:
      "Định danh tập trung đa cổng, Email doanh nghiệp độc lập, ERP Sandbox cô lập & Postline WebRTC.",
    x: 80,
    y: 84,
    color: "#f59e0b",
    icon: "key",
  },
];

const ICONS = {
  cpu: Cpu,
  shield: Shield,
  globe: Globe,
  layers: Layers,
  server: Server,
  key: KeyRound,
};

export function SystemTopology() {
  const [activeId, setActiveId] = useState<string>("amdrive");
  const active = NODES.find((n) => n.id === activeId) ?? NODES[0];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-[#070b15]/90 p-5 shadow-[0_30px_90px_-20px_rgba(0,0,0,0.85)] backdrop-blur-xl">
      {/* Top telemetry strip */}
      <div className="flex items-center justify-between border-b border-white/[0.07] pb-3 font-mono text-[11px]">
        <div className="flex items-center gap-2 text-slate-300">
          <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />
          <span>KIYO // SYSTEM TOPOLOGY</span>
        </div>
        <span className="text-slate-500">CLICK NODE TO INSPECT</span>
      </div>

      {/* Interactive orbital circuit diagram */}
      <div className="relative mt-4 h-[290px] w-full sm:h-[320px]">
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="kdTrace" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.65" />
              <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#d946ef" stopOpacity="0.65" />
            </linearGradient>
          </defs>

          {/* Subtle architectural concentric ring */}
          <circle
            cx="50"
            cy="50"
            r="34"
            fill="none"
            stroke="rgba(148,163,184,0.1)"
            strokeWidth="0.35"
            strokeDasharray="1.5 1.5"
          />
          <circle
            cx="50"
            cy="50"
            r="18"
            fill="none"
            stroke="rgba(34,211,238,0.16)"
            strokeWidth="0.35"
          />

          {/* Circuit lines from hub (50,50) to each node */}
          {NODES.map((node) => {
            const isSelected = node.id === active.id;
            const pathD = `M 50 50 L ${node.x > 50 ? 64 : 36} ${node.y} L ${node.x} ${node.y}`;
            return (
              <g key={node.id}>
                <path
                  d={pathD}
                  fill="none"
                  stroke={isSelected ? node.color : "rgba(148,163,184,0.18)"}
                  strokeWidth={isSelected ? "0.7" : "0.35"}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-all duration-300"
                />
                {isSelected && (
                  <circle r="1.1" fill={node.color}>
                    <animateMotion dur="1.8s" repeatCount="indefinite" path={pathD} />
                  </circle>
                )}
              </g>
            );
          })}
        </svg>

        {/* Central KIYODEV Core Hub */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="relative flex h-20 w-20 flex-col items-center justify-center rounded-2xl border border-cyan-400/35 bg-[#0a1222]/95 shadow-[0_0_40px_rgba(34,211,238,0.22)]">
            <div
              aria-hidden="true"
              className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-cyan-500/20 via-blue-500/10 to-fuchsia-500/20 blur-xl"
            />
            <img
              src="/brand/kiyodev-mark.png"
              alt="KIYODEV Core"
              width={34}
              height={34}
              className="relative h-8 w-8 object-contain"
            />
            <span className="relative mt-1 font-mono text-[9px] font-semibold tracking-[0.14em] text-cyan-300">
              CORE
            </span>
          </div>
        </div>

        {/* Clickable Ecosystem Nodes */}
        {NODES.map((node) => {
          const Icon = ICONS[node.icon];
          const isSelected = node.id === active.id;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setActiveId(node.id)}
              onMouseEnter={() => setActiveId(node.id)}
              style={{
                left: `${node.x}%`,
                top: `${node.y}%`,
                borderColor: isSelected ? `${node.color}80` : undefined,
                boxShadow: isSelected ? `0 0 24px -4px ${node.color}55` : undefined,
              }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-xl border px-2.5 py-2 text-left transition-all duration-200 ${
                isSelected
                  ? "z-20 scale-105 bg-[#0e172b]/95 text-white"
                  : "z-10 border-white/10 bg-[#080d18]/90 text-slate-300 hover:border-white/25 hover:bg-[#0c1425]"
              }`}
            >
              <div className="flex items-center gap-2">
                <span
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg"
                  style={{
                    backgroundColor: `${node.color}1c`,
                    color: node.color,
                  }}
                >
                  <Icon className="h-3.5 w-3.5" />
                </span>
                <div className="min-w-0">
                  <div className="whitespace-nowrap font-[family-name:var(--font-space-grotesk)] text-xs font-semibold leading-tight">
                    {node.label}
                  </div>
                  <div className="hidden whitespace-nowrap font-mono text-[9px] text-slate-400 sm:block">
                    {node.sublabel}
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Node Telemetry Readout */}
      <div className="mt-4 rounded-xl border border-white/[0.08] bg-white/[0.025] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: active.color }}
            />
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-300">
              {active.layer}
            </span>
            <span className="text-slate-600">·</span>
            <span className="font-mono text-[11px] text-cyan-300">
              {active.protocol}
            </span>
          </div>
          <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-slate-300">
            {active.status}
          </span>
        </div>

        <p className="mt-2.5 text-xs leading-relaxed text-slate-300 sm:text-[13px]">
          {active.summary}
        </p>

        <div className="mt-3 flex items-center justify-between border-t border-white/[0.06] pt-2.5">
          <span className="font-mono text-[10px] text-slate-500">
            NODE::{active.id.toUpperCase()}
          </span>
          <Link
            href={`/ecosystem/${active.slug}`}
            className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-cyan-300 transition hover:text-white"
          >
            <span>Xem hồ sơ kiến trúc</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
