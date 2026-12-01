"use client";

import gsap from "gsap";
import { useEffect, useRef } from "react";

/**
 * A soft ring that trails the pointer, grows over controls and names the action over pictures.
 * The normal cursor stays visible. Mouse and trackpad only, and never with reduced motion.
 */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const media = gsap.matchMedia();
    media.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const x = gsap.quickTo(el, "x", { duration: 0.55, ease: "power3.out" });
      const y = gsap.quickTo(el, "y", { duration: 0.55, ease: "power3.out" });
      let placed = false;

      const move = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        if (!placed) {
          // Start under the pointer instead of flying in from the corner.
          gsap.set(el, { x: e.clientX, y: e.clientY });
          placed = true;
        }
        x(e.clientX);
        y(e.clientY);
        el.dataset.on = "";
        over(e);
      };
      const over = (e: PointerEvent) => {
        const target = e.target as Element;
        const named = target.closest<HTMLElement>("[data-cursor]");
        el.dataset.state = named ? "label" : target.closest("a, button") ? "link" : "";
        if (named && label.current) label.current.textContent = named.dataset.cursor ?? "";
      };
      const leave = () => { delete el.dataset.on; };

      window.addEventListener("pointermove", move);
      window.addEventListener("pointerover", over);
      document.documentElement.addEventListener("pointerleave", leave);
      return () => {
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerover", over);
        document.documentElement.removeEventListener("pointerleave", leave);
        delete el.dataset.on;
      };
    });
    return () => media.revert();
  }, []);

  return (
    <div ref={ref} aria-hidden className="cursor">
      <div className="cursor-ring"><span ref={label} /></div>
    </div>
  );
}
