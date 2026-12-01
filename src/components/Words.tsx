"use client";
import { useRef } from "react";
import { gsap, useGSAP, MOTION } from "@/lib/gsap";

/** Heading whose words darken one by one as it crosses the screen. */
export default function Words({ text, className = "" }: { text: string; className?: string }) {
  const root = useRef<HTMLHeadingElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      gsap.fromTo(".w", { opacity: 0.28 }, { opacity: 1, stagger: 0.12, ease: "none", scrollTrigger: { trigger: root.current, start: "top 88%", end: "top 45%", scrub: 1 } });
    });
  }, { scope: root });

  return (
    <h2 ref={root} className={className}>
      {text.split(" ").map((w, i) => <span key={i} className="w">{w} </span>)}
    </h2>
  );
}
