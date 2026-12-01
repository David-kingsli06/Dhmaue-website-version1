"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, useRef, type FocusEvent } from "react";

export type World = {
  name: string; type: string; line: string; src: string; alt: string;
  inset: { src: string; alt: string };
};

/**
 * Three full-screen panels that slide over each other, each topped by the open frame's step.
 * Each panel is followed by a "hold": scroll distance during which it stays put while its sequence
 * plays (big picture alone, then the name, then the small picture). The sequence is in experience.tsx.
 */
export function Worlds({ worlds }: { worlds: World[] }) {
  const stack = useRef<HTMLDivElement>(null);

  // A keyboard user can reach a link that is covered or not yet shown. Scroll to where its panel is complete.
  function reveal(e: FocusEvent<HTMLElement>) {
    const root = stack.current;
    const panel = e.currentTarget;
    if (!root || !e.target.matches(":focus-visible") || getComputedStyle(panel).position !== "sticky") return;
    let before = 0;
    for (const child of root.children) {
      if (child === panel) break;
      before += (child as HTMLElement).offsetHeight;
    }
    const stickyTop = parseFloat(getComputedStyle(panel).top) || 0;
    const hold = (panel.nextElementSibling as HTMLElement | null)?.offsetHeight ?? 0;
    const top = root.getBoundingClientRect().top + window.scrollY + before - stickyTop + hold * 0.85;
    window.scrollTo({ top, behavior: "instant" });
  }

  return (
    <div ref={stack}>
      {worlds.map((w, i) => (
        <Fragment key={w.name}>
          <section data-panel onFocus={reveal} className="panel text-white">
            <div className={`notch relative h-full overflow-hidden ${i ? "bg-ink" : ""}`}>
              <div data-scene className="absolute inset-0 bg-ink">
                <div className="zoomable absolute inset-0 overflow-hidden">
                  <div data-world-picture className="absolute inset-0">
                    <Image src={w.src} alt={w.alt} fill sizes="max(100vw, 178vh)" className="object-cover" />
                  </div>
                </div>
                <div className="shade pointer-events-none absolute inset-0" />
              </div>
              <div data-world-inset className="absolute top-[7%] right-[7%] w-[min(44vw,26svh)] max-w-56 md:top-[13%] md:w-[min(20vw,36svh)] md:max-w-80">
                <div className="brackets p-2 md:p-3">
                  <div data-world-frame className="relative aspect-4/5 overflow-hidden">
                    <div data-world-zoom className="absolute inset-0">
                      <Image src={w.inset.src} alt={w.inset.alt} fill sizes="(min-width: 48rem) 20vw, 44vw" className="object-cover" />
                    </div>
                  </div>
                </div>
              </div>
              <div data-veil aria-hidden className="pointer-events-none absolute inset-0 bg-ink opacity-0" />
              <div className="wrap on-dark relative flex h-full flex-col justify-end pt-20 pb-10 md:pb-14">
                <h2 data-world-name className="world-name"><span className="rise"><span>{w.name}</span></span></h2>
                <div data-world-text className="mt-6 flex flex-col gap-6 border-t border-white/35 pt-6 md:flex-row md:items-center md:justify-between">
                  <p className="max-w-[28ch] font-serif text-xl leading-snug font-light md:max-w-[40ch] md:text-2xl">{w.line}</p>
                  <Link href={`/projects?type=${w.type}`} className="btn btn-line shrink-0 self-start whitespace-nowrap md:self-auto">See {w.name.toLowerCase()}</Link>
                </div>
              </div>
            </div>
          </section>
          <div data-hold aria-hidden className="hold" />
        </Fragment>
      ))}
    </div>
  );
}
