"use client";
import { createContext, useContext, useRef, type RefObject } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, useGSAP, MOTION } from "@/lib/gsap";

const LenisContext = createContext<RefObject<Lenis | null> | null>(null);
export const useLenisRef = () => useContext(LenisContext);

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const ref = useRef<Lenis | null>(null);

  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      const lenis = new Lenis({ lerp: 0.075, anchors: { duration: 1.6 } });
      ref.current = lenis;
      const tick = (t: number) => lenis.raf(t * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      return () => {
        gsap.ticker.remove(tick);
        gsap.ticker.lagSmoothing(500, 33);
        lenis.destroy();
        ref.current = null;
      };
    });
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
  });

  return <LenisContext.Provider value={ref}>{children}</LenisContext.Provider>;
}
