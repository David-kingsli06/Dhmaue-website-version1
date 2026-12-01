"use client";
import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, MOTION } from "@/lib/gsap";
import { WORDMARK_PATHS, WORDMARK_VIEWBOX } from "@/lib/wordmark";
import { Arrow } from "./Marks";
import Stars from "./Stars";

const villa = { src: "/img/villa-night.webp", width: 2264, height: 1792, sizes: "(max-width: 640px) 190vw, 100vw", draggable: false };

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      // The villa starts low in CSS (--lift, in svh), so the first paint is already the first frame.
      const lift = () =>
        (-parseFloat(getComputedStyle(root.current!).getPropertyValue("--lift")) / 100) * root.current!.firstElementChild!.clientHeight;

      // Far enough for the whole bank (cloud, gap, mirrored cloud) to leave the top of the screen
      const exit = () => {
        const bank = root.current!.querySelector<HTMLElement>(".cloud-front")!;
        return -(bank.offsetTop + bank.offsetHeight * 2 + root.current!.firstElementChild!.clientHeight * 0.62);
      };

      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.8, invalidateOnRefresh: true },
        })
        .to(".hero-copy", { autoAlpha: 0, y: -90, duration: 1 }, 0)
        .to(".villa", { y: lift, duration: 2.4, ease: "sine.inOut" }, 0)
        .to(".sky", { yPercent: -6, duration: 7 }, 0)
        .to(".cloud-back", { yPercent: -10, duration: 2.9 }, 0)
        .to(".cloud-front", { yPercent: -2, duration: 2.6, ease: "sine.inOut" }, 0)
        .to(".mark-outline path", { strokeDashoffset: 0, duration: 1.2, stagger: 0.02 }, 1.1)
        // Same position, brighter light: the letters glow up as the night villa leaves
        .to(".villa-mask", { opacity: 1, duration: 0.7 }, 2.6)
        .to(".villa-full", { opacity: 0, duration: 0.9 }, 2.91)
        .to(".cloud-back", { opacity: 0, duration: 0.8 }, 2.91)
        .to(".mark-outline", { opacity: 0, duration: 0.6 }, 3.4)
        // Clouds climb over the wordmark, turning white only now, then pass
        .to(".cloud-front", { y: exit, duration: 3.4 }, 4.2)
        .to(".cloud-white", { opacity: 1, duration: 0.55, ease: "sine.inOut" }, 4.2)
        // Drop the dark copy once covered, so it leaves no dark fringe on the soft edges
        .to(".cloud-night", { opacity: 0, duration: 0.2 }, 4.75)
        // While the bank fills the screen, swap the villa's sky for the Milky Way behind it
        .to(".galaxy", { autoAlpha: 1, duration: 0.02 }, 5.55)
        .fromTo(".galaxy-img", { scale: 1.16, yPercent: 4 }, { scale: 1, yPercent: 0, duration: 2.05 }, 5.55)
        .fromTo(".galaxy-near", { yPercent: 9 }, { yPercent: 0, duration: 2.05 }, 5.55);
    });
  }, { scope: root });

  return (
    <section ref={root} id="top" className="hero relative h-[590svh] motion-reduce:h-svh">
      <div className="sticky top-0 h-svh overflow-hidden bg-[#0f2150]">
        <div className="sky absolute inset-x-0 top-0 h-[112%]">
          <Image src="/img/sky-night.webp" alt="" fill sizes="100vw" loading="eager" className="object-cover" />
          <Stars className="absolute inset-0 size-full" />
        </div>
        <Image src="/img/cloud-back-night.webp" alt="" width={2400} height={1100} sizes="130vw" loading="eager" className="cloud cloud-back top-[42svh]" />
        <div className="villa-full absolute inset-0">
          <div className="villa"><Image {...villa} alt="Facade of P156R, a villa with lattice screens, above the clouds" preload /></div>
        </div>
        <div className="villa-mask" aria-hidden="true">
          <div className="villa"><Image {...villa} src="/img/villa.webp" alt="" loading="eager" /></div>
          <div className="villa-light absolute inset-0" />
        </div>
        <svg viewBox={WORDMARK_VIEWBOX} className="mark-outline" aria-hidden="true">
          {WORDMARK_PATHS.map((d, i) => <path key={i} d={d} pathLength={1} />)}
        </svg>
        <div aria-hidden="true" className="galaxy invisible absolute inset-0 overflow-hidden bg-night opacity-0">
          <div className="galaxy-img absolute inset-0">
            <Image src="/img/milky-way.webp" alt="" fill sizes="(max-aspect-ratio: 1/1) 160vh, 100vw" loading="eager" className="object-cover" />
          </div>
          <Stars seed={41} density={0.5} className="galaxy-near absolute inset-x-0 -inset-y-[10%] h-[120%] w-full" />
          <div className="absolute inset-x-0 bottom-0 h-[30svh] bg-linear-to-t from-night to-transparent" />
        </div>
        <div className="cloud cloud-front top-[56svh]">
          <div className="cloud-night">
            <Image src="/img/cloud-front-night.webp" alt="" width={2400} height={1100} sizes="130vw" loading="eager" className="w-full" />
            <div className="absolute inset-x-0 top-[99%] h-[300svh] bg-[#303e60]" />
          </div>
          <div className="cloud-white absolute inset-x-0 top-0 opacity-0">
            <Image src="/img/cloud-front.webp" alt="" width={2400} height={1100} sizes="130vw" loading="eager" className="w-full" />
            <div className="absolute inset-x-0 top-[99%] h-[calc(62svh+4%)] bg-[#f3f4f4]" />
            <Image src="/img/cloud-front.webp" alt="" width={2400} height={1100} sizes="130vw" loading="eager" className="absolute left-0 top-[calc(100%+62svh)] w-full -scale-y-100" />
          </div>
        </div>
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 hidden h-[24svh] bg-linear-to-t from-night to-transparent motion-reduce:block" />
        <div className="hero-copy wrap absolute inset-x-0 top-0 flex flex-col items-center pt-[max(88px,14svh)] text-center text-ivory">
          <h1 className="h-xl max-w-[16ch]">Enduring architecture for inspired living</h1>
          <p className="body mt-5 max-w-[46ch] font-medium">Architecture and interiors by Design Haus Medy, Dubai. Featuring P156R, a private residence in the UAE.</p>
          <a href="#project" className="btn mt-6">See the residence <Arrow /></a>
        </div>
      </div>
    </section>
  );
}
