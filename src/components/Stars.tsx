"use client";
import { useEffect, useRef } from "react";

// Small seeded generator: the same sky on every visit and after every resize.
function seeded(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Star field that twinkles slowly. Stops drawing off screen; stays still under reduced motion. */
export default function Stars({ className = "", seed = 156, density = 1 }: { className?: string; seed?: number; density?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let stars: { x: number; y: number; r: number; a: number; speed: number; phase: number; color: string }[] = [];
    let frame = 0;
    let last = 0;
    let visible = true;
    let w = 0;
    let h = 0;

    const draw = (time: number) => {
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        ctx.globalAlpha = still.matches ? s.a : s.a * (0.68 + 0.32 * Math.sin(time * s.speed + s.phase));
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };
    const loop = (time: number) => {
      // 30 fps is plenty for a slow twinkle
      if (time - last > 33) {
        last = time;
        draw(time);
      }
      frame = requestAnimationFrame(loop);
    };
    const update = () => {
      cancelAnimationFrame(frame);
      if (still.matches) draw(0);
      else if (visible) frame = requestAnimationFrame(loop);
    };
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const rand = seeded(seed);
      const count = Math.round(Math.min(520, Math.max(170, (w * h) / 2600)) * density);
      stars = Array.from({ length: count }, () => {
        const y = Math.pow(rand(), 1.25);
        const size = Math.pow(rand(), 5);
        return {
          x: rand() * w,
          y: y * h,
          r: 0.6 + size * 1.5,
          a: (0.5 + 0.5 * rand()) * (1 - y * 0.55),
          speed: 0.0004 + rand() * 0.0011,
          phase: rand() * Math.PI * 2,
          color: rand() > 0.82 ? "#ffe9cf" : rand() > 0.5 ? "#ffffff" : "#d6e4ff",
        };
      });
      draw(performance.now());
    };

    const ro = new ResizeObserver(resize);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      update();
    });
    resize();
    update();
    ro.observe(canvas);
    io.observe(canvas);
    still.addEventListener("change", update);
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
      still.removeEventListener("change", update);
    };
  }, [seed, density]);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
