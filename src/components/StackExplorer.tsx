"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Layers } from "lucide-react";
import { STACK_LAYERS } from "@/data/stack";

export function StackExplorer() {
  const [activeId, setActiveId] = useState(STACK_LAYERS[0].id);
  const current = STACK_LAYERS.find((l) => l.id === activeId) ?? STACK_LAYERS[0];

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Vertical Stack Selector */}
      <div className="flex flex-col gap-2.5 lg:col-span-5">
        {STACK_LAYERS.map((layer) => {
          const active = layer.id === current.id;
          return (
            <button
              key={layer.id}
              type="button"
              onClick={() => setActiveId(layer.id)}
              className={`relative overflow-hidden rounded-2xl border p-4 text-left transition-all ${
                active
                  ? "border-white/20 bg-[#0c1426] text-white"
                  : "border-white/[0.07] bg-[#070b15]/80 text-slate-400 hover:border-white/15 hover:text-slate-200"
              }`}
            >
              {active && (
                <motion.div
                  layoutId="stack-active-bar"
                  className="absolute inset-y-0 left-0 w-1"
                  style={{ backgroundColor: layer.accent }}
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                />
              )}
              <div className="flex items-center justify-between">
                <span
                  className="font-mono text-[11px] font-semibold tracking-[0.16em]"
                  style={{ color: active ? layer.accent : undefined }}
                >
                  {layer.code}
                </span>
                <Layers className="h-4 w-4 opacity-40" />
              </div>
              <div className="mt-1.5 text-base font-semibold text-white">
                {layer.title}
              </div>
              <div className="mt-1 font-mono text-[11px] text-slate-500">
                {layer.subtitle}
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Layer Architectural Spec */}
      <div className="rounded-2xl border border-white/[0.1] bg-[#080e1b]/95 p-6 sm:p-8 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] pb-4">
          <div className="flex items-center gap-2.5">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{
                backgroundColor: current.accent,
                boxShadow: `0 0 12px ${current.accent}`,
              }}
            />
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-slate-300">
              {current.code} · ARCHITECTURAL SPECIFICATION
            </span>
          </div>
          <span className="font-mono text-[11px] text-slate-500">
            FULL OWNERSHIP
          </span>
        </div>

        <h3 className="mt-5 text-2xl font-bold tracking-tight text-white">
          {current.title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
          {current.description}
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {current.technologies.map((tech) => (
            <div
              key={tech.name}
              className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3.5"
            >
              <div className="font-mono text-xs font-semibold text-white">
                {tech.name}
              </div>
              <div className="mt-1 text-xs text-slate-400">{tech.role}</div>
            </div>
          ))}
        </div>

        <div className="mt-6 border-t border-white/[0.07] pt-5">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400">
            Chuẩn mực bất biến tại tầng này
          </div>
          <ul className="mt-3 space-y-2.5">
            {current.invariants.map((inv) => (
              <li
                key={inv}
                className="flex items-start gap-2.5 text-sm text-slate-300"
              >
                <span
                  className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full"
                  style={{
                    backgroundColor: `${current.accent}22`,
                    color: current.accent,
                  }}
                >
                  <Check className="h-2.5 w-2.5" />
                </span>
                <span>{inv}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
