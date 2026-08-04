"use client";

import { useEffect, useRef } from "react";

/**
 * Fixed, full-viewport backdrop: warm ambient light pools + a light dust of
 * slow-drifting particles. Deliberately restrained — no neon, no starfield,
 * no scanlines. Pure decoration — pointer-events disabled.
 */
export default function Background() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    type Dust = {
      x: number;
      y: number;
      r: number;
      alpha: number;
      driftX: number;
      driftY: number;
    };

    let dust: Dust[] = [];

    const build = () => {
      const count = Math.min(46, Math.floor((width * height) / 42000));
      dust = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.1 + 0.4,
        alpha: Math.random() * 0.22 + 0.06,
        driftX: (Math.random() - 0.5) * 0.045,
        driftY: (Math.random() - 0.5) * 0.045 - 0.02,
      }));
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
    };

    resize();
    window.addEventListener("resize", resize);

    let raf = 0;
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const d of dust) {
        d.x += d.driftX;
        d.y += d.driftY;
        if (d.x < 0) d.x = width;
        if (d.x > width) d.x = 0;
        if (d.y < -10) d.y = height + 10;
        if (d.y > height + 10) d.y = -10;

        ctx.beginPath();
        ctx.fillStyle = `rgba(203, 213, 225, ${d.alpha})`;
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      aria-hidden
      className="fixed inset-0 -z-10 overflow-hidden bg-bg-0 pointer-events-none"
    >
      {/* Warm ambient light pools — restrained, low opacity */}
      <div className="absolute -top-32 -left-32 h-[36rem] w-[36rem] rounded-full bg-accent-violet/10 blur-[140px] animate-float" />
      <div
        className="absolute top-1/4 -right-32 h-[30rem] w-[30rem] rounded-full bg-accent-indigo/10 blur-[150px] animate-float"
        style={{ animationDelay: "-3s" }}
      />
      <div
        className="absolute bottom-0 left-1/3 h-[26rem] w-[26rem] rounded-full bg-accent-amber/[0.06] blur-[150px] animate-float"
        style={{ animationDelay: "-5s" }}
      />

      {/* Fine dust particles */}
      <canvas ref={canvasRef} className="absolute inset-0" />

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(7,11,20,0.6)_100%)]" />
    </div>
  );
}
