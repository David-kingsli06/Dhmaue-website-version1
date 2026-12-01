"use client";
import Image from "next/image";
import { useRef } from "react";
import { facts, lattice, scenes } from "@/lib/content";
import { gsap, useGSAP, MOTION } from "@/lib/gsap";
import Words from "./Words";
import Stars from "./Stars";

const FULL = "(max-aspect-ratio: 1/1) 180vw, 100vw";

export default function Project() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      // 1. The majlis opens from a window to the full screen
      gsap
        .timeline({ scrollTrigger: { trigger: ".expand", start: "top 60%", end: "bottom bottom", scrub: 1 }, defaults: { ease: "none" } })
        .fromTo(".expand-frame", { clipPath: "inset(14% 27% 14% 27%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: "sine.inOut" }, 0)
        .fromTo(".expand-img", { scale: 1.22 }, { scale: 1, duration: 1.3 }, 0)
        .fromTo(".expand-copy", { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.25 }, 0.85);

      // 2. Lattice panels arrive one after another
      gsap.from(".slant", { opacity: 0, x: -70, stagger: 0.22, ease: "power2.out", duration: 1, scrollTrigger: { trigger: ".lattice", start: "top 85%", end: "top 30%", scrub: 1 } });

      // 3. Rooms wipe upward over one another
      const tl = gsap.timeline({ defaults: { ease: "none", duration: 1 }, scrollTrigger: { trigger: ".rooms", start: "top top", end: "bottom bottom", scrub: 1 } });
      const layers = gsap.utils.toArray<HTMLElement>(".room", root.current);
      layers.forEach((l, i) => {
        if (!i) return;
        const at = (i - 1) * 1.3 + 0.2;
        tl.fromTo(l, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)" }, at)
          .fromTo(l.querySelector(".room-img"), { scale: 1.18, yPercent: 6 }, { scale: 1, yPercent: 0 }, at)
          .to(layers[i - 1].querySelector(".room-img"), { yPercent: -8 }, at);
      });
      tl.to({}, { duration: 0.3 });
    });
  }, { scope: root });

  return (
    <div ref={root} id="project" className="relative z-10 -mt-[62svh] motion-reduce:mt-0">
      <section className="veil wrap relative isolate grid gap-x-8 gap-y-14 pb-24 pt-[26svh] motion-reduce:pt-40 md:grid-cols-12">
        <div aria-hidden="true" className="fade-top absolute inset-0 -z-10 hidden overflow-hidden motion-reduce:block">
          <Image src="/img/milky-way.webp" alt="" fill sizes="100vw" className="object-cover opacity-35" />
        </div>
        <Stars seed={77} density={0.7} className="fade-top pointer-events-none absolute inset-0 -z-10 size-full" />
        <Words className="h-lg max-w-[24ch] md:col-span-12" text="P156R is a private residence of latticework, expansive windows and calm, light-filled rooms." />
        <p className="body text-haze md:col-span-5">
          The exterior pairs a contemporary façade with intricate latticework. Inside, high ceilings, custom lighting and natural materials create a sophisticated and serene place to live.
        </p>
        <dl className="md:col-span-6 md:col-start-7">
          {facts.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-6 meta border-t border-champagne/30 py-3.5 last:border-b">
              <dt className="text-haze">{k}</dt>
              <dd className="font-medium">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="expand relative bg-night h-[240svh] motion-reduce:h-svh" aria-label="Majlis">
        <div className="sticky top-0 h-svh overflow-hidden">
          <div className="expand-frame absolute inset-0 overflow-hidden">
            <div className="expand-img dim absolute inset-0">
              <Image src="/img/majlis.webp" alt="Majlis of P156R with curved sofas and a crystal chandelier" fill sizes={FULL} className="object-cover object-[65%_60%]" />
            </div>
            <div className="expand-copy absolute inset-x-0 bottom-0 bg-linear-to-t from-night/90 to-transparent pb-[8svh] pt-[24svh] text-ivory">
              <div className="wrap"><h2 className="h-xl">A majlis made for gathering</h2></div>
            </div>
          </div>
        </div>
      </section>

      <section className="overflow-x-clip bg-night py-40">
        <div className="wrap text-center">
          <Words className="h-lg mx-auto max-w-[20ch]" text="Lattice, light and shadow shape every side of the house." />
        </div>
        <div className="lattice wrap mt-20 grid grid-cols-2 justify-center gap-y-4 md:flex">
          {lattice.map((l) => (
            <div key={l.src} className="slant dim relative -mx-[6%] aspect-[4/5] md:-mx-[2.4vw] md:w-[27vw]">
              <Image src={l.src} alt={l.alt} fill sizes="(max-width: 767px) 120vw, 50vw" className="object-cover" style={{ objectPosition: l.pos }} />
            </div>
          ))}
        </div>
      </section>

      <section className="rooms relative h-[380svh] bg-night motion-reduce:h-auto" aria-label="Rooms of P156R">
        <div className="sticky top-0 h-svh overflow-hidden motion-reduce:static motion-reduce:h-auto">
          {scenes.map((s) => (
            <div key={s.name} className="room absolute inset-0 overflow-hidden motion-reduce:relative motion-reduce:h-svh">
              <div className="room-img absolute inset-x-0 -inset-y-[10%]">
                <Image src={s.src} alt={s.alt} fill sizes={FULL} className="object-cover object-[50%_60%]" />
              </div>
              <div className="absolute inset-0 bg-linear-to-t from-night/85 via-transparent via-45% to-night/20" />
              <div className="wrap absolute inset-x-0 bottom-[8svh] text-ivory"><h3 className="h-xl">{s.name}</h3></div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
