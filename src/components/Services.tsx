"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { services } from "@/lib/content";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import Words from "./Words";
import { Arrow } from "./Marks";

export default function Services() {
  const root = useRef<HTMLElement>(null);
  const [on, setOn] = useState<number | null>(null);

  // Touch screens have no hover: the row nearest the middle lights up instead.
  useGSAP(() => {
    gsap.matchMedia().add("(hover: none)", () => {
      gsap.utils.toArray<HTMLElement>(".row", root.current).forEach((el, i) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (s) => setOn((c) => (s.isActive ? i : c === i ? null : c)),
        });
      });
    });
  }, { scope: root });

  const mouse = (i: number | null) => (e: React.PointerEvent) => {
    if (e.pointerType === "mouse") setOn(i);
  };

  return (
    <section ref={root} id="services" data-dark className="bg-ink pb-32 pt-36 text-white">
      <div className="wrap mb-20">
        <Words className="h-lg max-w-[22ch]" text="Four disciplines under one roof, from first sketch to handover." />
      </div>
      {services.map((s, i) => (
        <a
          key={s.name}
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          data-on={on === i}
          data-cursor="Open"
          onPointerEnter={mouse(i)}
          onPointerLeave={mouse(null)}
          onFocus={() => setOn(i)}
          onBlur={() => setOn(null)}
          className="row relative block overflow-hidden border-t border-white/15 last:border-b focus-visible:-outline-offset-4"
        >
          <div className="row-photo absolute inset-0">
            <Image src={s.src} alt="" fill sizes="100vw" className="object-cover object-[50%_60%]" />
            <div className="absolute inset-0 bg-ink/65" />
          </div>
          <div className="wrap relative grid min-h-[24svh] content-center items-center gap-5 py-9 md:grid-cols-12">
            <p className="order-2 max-w-[38ch] text-white/85 md:order-1 md:col-span-4">{s.text}</p>
            <h3 className="order-1 text-[clamp(2.8rem,7vw,6rem)] leading-none tracking-[-0.035em] md:order-2 md:col-span-7 md:col-start-6">
              <span className="row-line pb-2">{s.name}</span>
            </h3>
            <Arrow className="row-arrow absolute right-[var(--gutter)] hidden size-16 md:block" />
          </div>
        </a>
      ))}
    </section>
  );
}
