"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { services } from "@/lib/content";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import Words from "./Words";
import { Arrow } from "./Marks";

const STAGE = "(((min-width: 1340px) and (min-height: 620px)) or ((min-width: 1100px) and (min-height: 720px))) and (prefers-reduced-motion: no-preference)";

export default function Services() {
  const root = useRef<HTMLElement>(null);
  const [on, setOn] = useState(0);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    // Pinned stage: scrolling walks through the four services
    mm.add(STAGE, () => {
      let last = -1;
      ScrollTrigger.create({
        trigger: ".svc",
        start: "top top",
        end: "bottom bottom",
        onUpdate: (s) => {
          const i = Math.min(services.length - 1, Math.floor(s.progress * services.length));
          if (i !== last) setOn((last = i));
        },
      });
    });
    // Stacked panels: the one nearest the middle of the screen lights up
    mm.add(`not (${STAGE})`, () => {
      gsap.utils.toArray<HTMLElement>(".panel", root.current).forEach((el, i) => {
        ScrollTrigger.create({ trigger: el, start: "top 55%", end: "bottom 55%", onToggle: (s) => s.isActive && setOn(i) });
      });
    });
  }, { scope: root });

  return (
    <section ref={root} id="services" className="relative isolate bg-raised">
      <div aria-hidden="true" className="lattice-ground pointer-events-none absolute inset-0 -z-10" />
      <div className="wrap pb-14 pt-36 stage:pb-4">
        <Words className="h-lg max-w-[22ch]" text="Four disciplines under one roof, from first sketch to handover." />
      </div>
      <div className="svc relative stage:h-[320svh]">
        <div className="wrap grid gap-6 pb-32 stage:sticky stage:top-0 stage:h-svh stage:grid-cols-12 stage:gap-8 stage:py-[clamp(20px,7svh-28px,7svh)]">
          <div className="grid gap-6 stage:col-span-6 stage:grid-rows-[repeat(4,minmax(0,1fr))] stage:gap-[clamp(10px,1.7svh,16px)]">
            {services.map((s, i) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                data-on={on === i}
                onPointerEnter={(e) => e.pointerType === "mouse" && setOn(i)}
                onFocus={() => setOn(i)}
                className="panel min-h-0 sm:grid-cols-[1fr_44%] stage:grid-cols-[1fr_30%]"
              >
                <div className="order-2 flex min-h-0 flex-col justify-center gap-2 p-6 sm:order-1 stage:gap-[0.8svh] stage:px-6 stage:py-2">
                  <h3 className="text-[clamp(1.9rem,2.9vw,2.75rem)] stage:text-[clamp(1.6rem,min(2.9vw,4.4svh),2.75rem)] leading-[1.1] tracking-[-0.02em]">{s.name}</h3>
                  <p className="meta max-w-[42ch] text-haze stage:leading-normal">{s.text}</p>
                  <span className="panel-cta meta flex items-center gap-3 font-medium text-champagne">View service <Arrow /></span>
                </div>
                <div className="panel-photo order-1 aspect-[16/10] sm:order-2 sm:aspect-auto sm:min-h-64 stage:min-h-0">
                  <Image src={s.src} alt="" fill sizes="(max-width: 639px) 100vw, 50vw" className="object-cover object-[50%_60%]" />
                </div>
              </a>
            ))}
          </div>
          <div aria-hidden="true" className="relative hidden overflow-hidden rounded-xl stage:col-span-6 stage:block">
            {services.map((s, i) => (
              <div key={s.name} data-shown={i <= on} className="shot absolute inset-0">
                <Image src={s.src} alt="" fill sizes="(min-width: 1100px) 75vw, 1px" className="object-cover object-[50%_60%]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
