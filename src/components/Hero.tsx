"use client";
import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, MOTION } from "@/lib/gsap";
import { WORDMARK_PATHS, WORDMARK_VIEWBOX } from "@/lib/wordmark";
import { Arrow } from "./Marks";

const villa = { src: "/img/villa.webp", width: 2264, height: 1792, sizes: "(max-width: 640px) 190vw, 100vw", draggable: false };

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      // The villa starts low in CSS (--lift, in svh), so the first paint is already the first frame.
      const lift = () =>
        (-parseFloat(getComputedStyle(root.current!).getPropertyValue("--lift")) / 100) * root.current!.firstElementChild!.clientHeight;

      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 1.2, invalidateOnRefresh: true },
        })
        .to(".hero-copy", { autoAlpha: 0, y: -90, duration: 1 }, 0)
        .to(".villa", { y: lift, duration: 2.4, ease: "sine.inOut" }, 0)
        .to(".sky", { yPercent: -6, duration: 6 }, 0)
        .to(".cloud-back", { yPercent: -10, duration: 2.9 }, 0)
        .to(".cloud-front", { yPercent: -2, duration: 2.6, ease: "sine.inOut" }, 0)
        .to(".mark-outline path", { strokeDashoffset: 0, duration: 1.2, stagger: 0.02 }, 1.1)
        // Swap to the masked copy: identical position, so nothing jumps
        .to(".villa-mask", { opacity: 1, duration: 0.01 }, 2.9)
        .to(".villa-full", { opacity: 0, duration: 0.9 }, 2.91)
        .to(".villa-shade", { opacity: 1, duration: 0.9 }, 2.91)
        .to(".cloud-back", { opacity: 0, duration: 0.8 }, 2.91)
        .to(".mark-outline", { opacity: 0, duration: 0.6 }, 3.4)
        // Clouds climb and wash the screen to the page colour
        .to(".cloud-front", { yPercent: -200, duration: 2 }, 4.2);
    });
  }, { scope: root });

  return (
    <section ref={root} id="top" className="hero relative h-[480svh] motion-reduce:h-svh">
      <div className="sticky top-0 h-svh overflow-hidden bg-[#7ea0c3]">
        <div className="sky absolute inset-x-0 top-0 h-[112%]">
          <Image src="/img/sky.webp" alt="" fill sizes="100vw" loading="eager" className="object-cover" />
        </div>
        <Image src="/img/cloud-back.webp" alt="" width={2400} height={1100} sizes="130vw" loading="eager" className="cloud cloud-back top-[42svh]" />
        <div className="villa-full absolute inset-0">
          <div className="villa"><Image {...villa} alt="Facade of P156R, a villa with lattice screens, above the clouds" preload /></div>
        </div>
        <div className="villa-mask" aria-hidden="true">
          <div className="villa"><Image {...villa} alt="" loading="eager" /></div>
          <div className="villa-shade absolute inset-0 bg-[#1c120a]/50 opacity-0" />
        </div>
        <svg viewBox={WORDMARK_VIEWBOX} className="mark-outline" aria-hidden="true">
          {WORDMARK_PATHS.map((d, i) => <path key={i} d={d} pathLength={1} />)}
        </svg>
        <div className="cloud cloud-front top-[56svh]">
          <Image src="/img/cloud-front.webp" alt="" width={2400} height={1100} sizes="130vw" loading="eager" className="w-full" />
          <div className="absolute inset-x-0 top-[99%] h-[300svh] bg-mist" />
        </div>
        <div className="hero-copy wrap absolute inset-x-0 top-0 flex flex-col items-center pt-[max(88px,14svh)] text-center">
          <h1 className="h-xl max-w-[16ch]">Enduring architecture for inspired living</h1>
          <p className="body mt-5 max-w-[46ch] font-medium">Architecture and interiors by Design Haus Medy, Dubai. Featuring P156R, a private residence in the UAE.</p>
          <a href="#project" className="btn mt-6">See the residence <Arrow /></a>
        </div>
      </div>
    </section>
  );
}
