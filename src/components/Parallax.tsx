"use client";
import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, MOTION } from "@/lib/gsap";

type Props = { src: string; alt: string; className?: string; sizes?: string; pos?: string; amount?: number };

/** Photograph that drifts slowly inside its frame. */
export default function Parallax({ src, alt, className = "relative", sizes = "100vw", pos = "50% 50%", amount = 7 }: Props) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      gsap.fromTo(".drift", { yPercent: -amount }, { yPercent: amount, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
    });
  }, { scope: root });

  return (
    <div ref={root} className={`overflow-hidden ${className}`}>
      <div className="drift absolute inset-x-0 -inset-y-[10%]">
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" style={{ objectPosition: pos }} />
      </div>
    </div>
  );
}
