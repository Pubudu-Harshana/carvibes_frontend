"use client";

import { useEffect, useRef, useState } from "react";
import { Sparkles, Snowflake, X } from "lucide-react";

/**
 * Toggle this flag to false after the holiday season to disable all Christmas theme visuals.
 */
export const CHRISTMAS_THEME_ENABLED = true;

interface Flake {
  x: number;
  y: number;
  r: number;
  speedY: number;
  speedX: number;
  opacity: number;
  phase: number;
}

export function ChristmasSnowfall() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!CHRISTMAS_THEME_ENABLED) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const flakeCount = width < 640 ? 28 : 48;
    const flakes: Flake[] = Array.from({ length: flakeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.2 + 1.0,
      speedY: Math.random() * 0.65 + 0.35,
      speedX: (Math.random() - 0.5) * 0.3,
      opacity: Math.random() * 0.45 + 0.18,
      phase: Math.random() * Math.PI * 2,
    }));

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const f of flakes) {
        f.phase += 0.012;
        f.y += f.speedY;
        f.x += f.speedX + Math.sin(f.phase) * 0.22;

        if (f.y > height + 6) {
          f.y = -6;
          f.x = Math.random() * width;
        }
        if (f.x > width + 6) f.x = -6;
        if (f.x < -6) f.x = width + 6;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${f.opacity})`;
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  if (!CHRISTMAS_THEME_ENABLED) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-30 pointer-events-none"
    />
  );
}

export function ChristmasBanner() {
  const [dismissed, setDismissed] = useState(false);

  if (!CHRISTMAS_THEME_ENABLED || dismissed) return null;

  return (
    <div className="relative z-50 bg-gradient-to-r from-[#1a0a0a] via-[#141414] to-[#0a1912] border-b border-white/10 text-xs sm:text-sm text-gray-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-center gap-2 text-center">
        <Snowflake className="h-3.5 w-3.5 text-emerald-400 shrink-0 animate-pulse" />
        <p className="font-medium tracking-wide">
          <span className="text-red-400 font-semibold">Merry Christmas</span>{" "}
          <span className="text-gray-400">from</span>{" "}
          <span className="text-white font-semibold">CarVibes</span>
          <span className="text-primary font-bold">.lk</span>{" "}
          <span className="hidden sm:inline text-gray-300">
            — Treat your ride to a festive holiday shine!
          </span>
        </p>
        <Sparkles className="h-3.5 w-3.5 text-amber-400 shrink-0" />
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss holiday banner"
          className="ml-2 p-1 rounded-md text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}

export function ChristmasHeroBadge() {
  if (!CHRISTMAS_THEME_ENABLED) return null;

  return (
    <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-red-500/15 via-amber-500/10 to-emerald-500/15 border border-red-400/25 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-amber-200 backdrop-blur-md shadow-[0_0_20px_rgba(239,68,68,0.12)]">
      <Snowflake className="h-3.5 w-3.5 text-red-400" />
      <span>Season&apos;s Greetings • Merry Christmas</span>
      <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
    </div>
  );
}

export function SantaHat({ className = "" }: { className?: string }) {
  if (!CHRISTMAS_THEME_ENABLED) return null;

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Red Hat Body */}
      <path
        d="M12 40C14 23 26 11 43 10C48 10 53 13 55 17C47 18 44 23 47 30L51 40H12Z"
        fill="#DC2626"
      />
      {/* Subtle Hat Highlight */}
      <path
        d="M16 38C18 25 27 15 41 13C35 17 29 25 27 38H16Z"
        fill="#EF4444"
      />
      {/* White Fluffy Brim */}
      <rect x="8" y="37" width="46" height="12" rx="6" fill="#F8FAFC" />
      <rect x="10" y="44" width="42" height="5" rx="2.5" fill="#E2E8F0" />
      {/* White Pom-Pom */}
      <circle cx="55" cy="17" r="6.5" fill="#FFFFFF" />
      <circle cx="53.5" cy="15.5" r="2" fill="#F1F5F9" />
    </svg>
  );
}
