"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/** A soft ring that trails the native cursor and opens into a label over [data-cursor]. */
export default function Cursor() {
  const root = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const el = root.current!;
      const x = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3" });
      const y = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3" });
      let shown = false;
      let current: string | null = null;
      const move = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        if (shown) {
          x(e.clientX);
          y(e.clientY);
        } else {
          // Appear at the pointer instead of flying in from the last position.
          shown = true;
          x(e.clientX, e.clientX);
          y(e.clientY, e.clientY);
          gsap.to(el, { autoAlpha: 1, duration: 0.3 });
        }
        const text = (e.target as Element).closest?.("[data-cursor]")?.getAttribute("data-cursor") ?? null;
        if (text === current) return;
        current = text;
        if (text) label.current!.textContent = text;
        gsap.to(el.firstElementChild, {
          scale: text ? 1 : 0.28,
          backgroundColor: text ? "rgba(243,239,231,1)" : "rgba(243,239,231,0)",
          duration: 0.45,
          ease: "power3.out",
          overwrite: true,
        });
        gsap.to(label.current, { opacity: text ? 1 : 0, duration: 0.2, overwrite: true });
      };
      const leave = () => {
        shown = false;
        gsap.to(el, { autoAlpha: 0, duration: 0.2 });
      };
      window.addEventListener("pointermove", move, { passive: true });
      document.documentElement.addEventListener("pointerleave", leave);
      return () => {
        window.removeEventListener("pointermove", move);
        document.documentElement.removeEventListener("pointerleave", leave);
      };
    });
  });

  return (
    <div ref={root} aria-hidden="true" className="pointer-events-none invisible fixed left-0 top-0 z-[90] opacity-0">
      <div className="-ml-11 -mt-11 grid size-22 place-items-center rounded-full border-2 border-champagne" style={{ transform: "scale(0.28)" }}>
        <span ref={label} className="text-[0.95rem] font-semibold text-night opacity-0" />
      </div>
    </div>
  );
}
