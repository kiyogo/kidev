"use client";

import { useEffect, useRef } from "react";

interface Pulse {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
}

const COLORS = [
  "rgba(34, 211, 238, 0.85)",
  "rgba(59, 130, 246, 0.85)",
  "rgba(139, 92, 246, 0.85)",
  "rgba(217, 70, 239, 0.75)",
];

export function SignalCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    let width = 0;
    let height = 0;
    const grid = 64;
    const mouse = { x: -9999, y: -9999 };
    const pulses: Pulse[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawnPulse = () => {
      if (width === 0 || height === 0) return;
      const horizontal = Math.random() > 0.45;
      const cols = Math.max(1, Math.floor(width / grid));
      const rows = Math.max(1, Math.floor(height / grid));
      const speed = 1.4 + Math.random() * 1.6;
      const dir = Math.random() > 0.5 ? 1 : -1;

      pulses.push({
        x: horizontal
          ? dir > 0
            ? 0
            : width
          : (Math.floor(Math.random() * cols) + 1) * grid,
        y: horizontal
          ? (Math.floor(Math.random() * rows) + 1) * grid
          : dir > 0
          ? 0
          : height,
        vx: horizontal ? speed * dir : 0,
        vy: horizontal ? 0 : speed * dir,
        life: 0,
        maxLife: 160 + Math.random() * 140,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      });
    };

    resize();
    for (let i = 0; i < 8; i++) spawnPulse();

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseleave", onLeave);

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // Interactive proximity lattice illumination
      if (mouse.x > -1000 && mouse.y > -1000) {
        const radius = 240;
        const startCol = Math.max(0, Math.floor((mouse.x - radius) / grid));
        const endCol = Math.ceil((mouse.x + radius) / grid);
        const startRow = Math.max(0, Math.floor((mouse.y - radius) / grid));
        const endRow = Math.ceil((mouse.y + radius) / grid);

        for (let c = startCol; c <= endCol; c++) {
          for (let r = startRow; r <= endRow; r++) {
            const gx = c * grid;
            const gy = r * grid;
            const dist = Math.hypot(gx - mouse.x, gy - mouse.y);
            if (dist < radius) {
              const alpha = (1 - dist / radius) * 0.45;
              ctx.fillStyle = `rgba(34, 211, 238, ${alpha.toFixed(3)})`;
              ctx.beginPath();
              ctx.arc(gx, gy, 1.5, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      }

      if (!reducedMotion) {
        if (pulses.length < 14 && Math.random() < 0.08) {
          spawnPulse();
        }

        for (let i = pulses.length - 1; i >= 0; i--) {
          const p = pulses[i];
          p.x += p.vx;
          p.y += p.vy;
          p.life += 1;

          const tailLen = 52;
          const tailX = p.x - (p.vx !== 0 ? Math.sign(p.vx) * tailLen : 0);
          const tailY = p.y - (p.vy !== 0 ? Math.sign(p.vy) * tailLen : 0);

          const fade =
            p.life < 20
              ? p.life / 20
              : p.life > p.maxLife - 30
              ? Math.max(0, (p.maxLife - p.life) / 30)
              : 1;

          const grad = ctx.createLinearGradient(tailX, tailY, p.x, p.y);
          grad.addColorStop(0, "rgba(34, 211, 238, 0)");
          grad.addColorStop(1, p.color);

          ctx.save();
          ctx.globalAlpha = fade * 0.65;
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(tailX, tailY);
          ctx.lineTo(p.x, p.y);
          ctx.stroke();

          ctx.fillStyle = "#ffffff";
          ctx.beginPath();
          ctx.arc(p.x, p.y, 1.4, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          if (
            p.life >= p.maxLife ||
            p.x < -80 ||
            p.x > width + 80 ||
            p.y < -80 ||
            p.y > height + 80
          ) {
            pulses.splice(i, 1);
          }
        }
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
    />
  );
}
