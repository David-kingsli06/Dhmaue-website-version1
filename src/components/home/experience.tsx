"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect, useRef, type ReactNode } from "react";
import { Cursor } from "./cursor";
import { showcase } from "./showcase";

/**
 * All home page motion: Lenis smooth scrolling and GSAP ScrollTrigger scenes, declared in the
 * markup with data attributes. The page is complete without it. Nothing here runs when the
 * visitor asks for reduced motion, and everything is reverted on leaving the page.
 */
export function Experience({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add(
      { motion: "(prefers-reduced-motion: no-preference)", narrow: "(max-width: 47.999rem)", short: "(max-height: 34rem)" },
      (context) => {
        const { motion, narrow, short } = context.conditions as { motion: boolean; narrow: boolean; short: boolean };
        if (!motion) return;

        // Touch screens keep their native scrolling; wheels and trackpads are smoothed.
        const lenis = new Lenis({ lerp: 0.08, wheelMultiplier: 0.9 });
        const tick = (time: number) => lenis.raf(time * 1000);
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);

        const all = <T extends Element = HTMLElement>(selector: string, scope: Element = el) => [...scope.querySelectorAll<T>(selector)];
        const once = (trigger: Element, start = "top 84%") => ({ trigger, start, once: true });

        // Arrival: the picture sinks and grows while the words lift away.
        const hero = el.querySelector("[data-hero]");
        if (hero) {
          const away = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
          away
            .to(all("[data-hero-picture]", hero), { yPercent: 18, scale: 1.14 }, 0)
            .to(all("[data-hero-words]", hero), { y: -140, opacity: 0 }, 0)
            .to(all("[data-hero-leaf]", hero), { yPercent: -55, xPercent: 8, scale: 1.18 }, 0);
        }

        // Layers that travel at their own speed.
        all("[data-parallax]").forEach((layer) => {
          const distance = Number(layer.dataset.parallax) * (narrow ? 0.6 : 1);
          gsap.fromTo(layer, { yPercent: -distance }, {
            yPercent: distance, ease: "none",
            scrollTrigger: { trigger: layer.parentElement, start: "top bottom", end: "bottom top", scrub: true },
          });
        });

        // Headings rise line by line.
        all('[data-reveal="lines"]').forEach((block) => {
          gsap.from(all(".rise > span", block), { yPercent: 118, duration: 1.5, ease: "expo.out", stagger: 0.14, scrollTrigger: once(block) });
        });
        // Opacity only hides these, so keyboard focus can still reach the links inside.
        all('[data-reveal="fade"]').forEach((block) => {
          gsap.from(block, { opacity: 0, y: 36, duration: 1.4, ease: "power3.out", scrollTrigger: once(block, "top 90%") });
        });
        all('[data-reveal="stagger"]').forEach((block) => {
          gsap.from(block.children, { opacity: 0, y: 28, duration: 1.2, ease: "power3.out", stagger: 0.07, scrollTrigger: once(block) });
        });
        // Pictures uncover from the bottom while settling to size.
        all('[data-reveal="image"]').forEach((frame) => {
          const timeline = gsap.timeline({ scrollTrigger: once(frame, "top 88%") });
          timeline
            .fromTo(frame, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6, ease: "power4.inOut", clearProps: "clipPath" }, 0)
            .from(all("[data-zoom]", frame), { scale: 1.3, duration: 2.1, ease: "power3.out", clearProps: "transform" }, 0);
        });

        // A statement that lights up word by word as it is read.
        all("[data-words]").forEach((text) => {
          gsap.fromTo(all("[data-word]", text), { opacity: 0.16 }, {
            opacity: 1, ease: "none", stagger: 0.12,
            scrollTrigger: { trigger: text, start: "top 82%", end: "bottom 48%", scrub: true },
          });
        });

        // A framed picture grows to fill the screen.
        let onExpandFocus: (e: Event) => void = () => {};
        const expand = el.querySelector("[data-expand]");
        if (expand) {
          const from = narrow ? "inset(30% 12% 24% 12%)" : "inset(32% 31% 14% 31%)";
          const grow = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: expand, start: "top top", end: "bottom bottom", scrub: true } });
          // A keyboard user can reach the link before the picture has opened, so open it for them.
          onExpandFocus = (e: Event) => {
            if ((e.target as Element).matches(":focus-visible")) {
              lenis.scrollTo(expand.getBoundingClientRect().bottom + window.scrollY - window.innerHeight, { immediate: true, force: true });
            }
          };
          expand.addEventListener("focusin", onExpandFocus);
          grow
            .fromTo(all("[data-expand-window]", expand), { clipPath: from }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.72, ease: "power1.inOut" }, 0)
            .fromTo(all("[data-expand-picture]", expand), { scale: 1.32 }, { scale: 1, duration: 1 }, 0)
            .to(all("[data-expand-title]", expand), { opacity: 0, y: -60, duration: 0.3 }, 0.1)
            .to(all("[data-expand-marks]", expand), { opacity: 0, scale: 1.7, duration: 0.5 }, 0.08)
            .fromTo(all("[data-expand-caption]", expand), { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.22 }, 0.7);
        }

        // The three worlds, one at a time. While a panel holds still, its big picture is first alone,
        // then the name and text arrive, then the small picture, and both stay before the next panel.
        // Each sequence follows the scroll position but has a top speed, so even a very fast flick
        // plays it in order instead of snapping to the end. Short screens do not pin the panels.
        const sequences: gsap.core.Timeline[] = [];
        if (!short) {
          const panels = all("[data-panel]");
          const holds = all("[data-hold]");
          panels.forEach((panel, i) => {
            const hold = holds[i];
            const part = (name: string) => all(`[data-world-${name}]`, panel);
            const shown = { opacity: 1, y: 0, duration: 0.16, ease: "power2.out" };
            const sequence = gsap.timeline({ paused: true, defaults: { ease: "none" } });
            sequences.push(sequence);
            sequence
              .fromTo(part("picture"), { scale: 1.12 }, { scale: 1, duration: 1 }, 0)
              .fromTo(all("[data-world-name] .rise > span", panel), { yPercent: 118 }, { yPercent: 0, duration: 0.2, ease: "power2.out" }, 0.08)
              .fromTo(part("text"), { opacity: 0, y: 36 }, shown, 0.18)
              .fromTo(part("inset"), { opacity: 0 }, { opacity: 1, duration: 0.08 }, 0.4)
              .fromTo(part("frame"), { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.34, ease: "power1.inOut" }, 0.42)
              .fromTo(part("zoom"), { scale: 1.3 }, { scale: 1, duration: 0.36 }, 0.42);
            ScrollTrigger.create({
              trigger: hold, start: "top bottom", end: "bottom bottom",
              onUpdate: (self) => {
                // At least 0.9s to settle; a long way to go takes about 2s.
                const duration = Math.max(0.9, Math.abs(self.progress - sequence.progress()) * 2.2);
                gsap.to(sequence, { progress: self.progress, duration, ease: "power1.out", overwrite: true });
              },
              // On load or resize, show the right stage at once.
              onRefresh: (self) => {
                gsap.killTweensOf(sequence);
                sequence.progress(self.progress);
              },
            });

            // When the hold ends, the next panel slides over and this one sinks back.
            if (i < panels.length - 1) {
              gsap
                .timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: hold, start: "bottom bottom", end: "bottom top+=72", scrub: true } })
                .to(all("[data-scene]", panel), { scale: 0.9 }, 0)
                .to(all("[data-veil]", panel), { opacity: 0.7 }, 0);
            }
          });
        }

        // The selected projects move sideways while the section is held. Short screens get a plain row.
        const row = el.querySelector<HTMLElement>("[data-showcase]");
        const releaseShowcase = row && !short ? showcase(row, lenis) : undefined;

        // The route line draws itself.
        const route = el.querySelector("[data-route]");
        if (route) {
          gsap.fromTo(route, { "--drawn": 0 }, { "--drawn": 1, ease: "none", scrollTrigger: { trigger: route, start: "top 85%", end: "top 35%", scrub: true } });
        }

        // The closing picture opens out of its frame.
        all("[data-open]").forEach((block) => {
          gsap.fromTo(block, { clipPath: narrow ? "inset(9% 9% 9% 9%)" : "inset(14% 22% 14% 22%)" }, {
            clipPath: "inset(0% 0% 0% 0%)", ease: "none",
            scrollTrigger: { trigger: block.parentElement, start: "top 85%", end: "top 15%", scrub: true },
          });
        });

        // Late font loading changes heights, so measure again.
        let live = true;
        document.fonts.ready.then(() => live && ScrollTrigger.refresh());

        return () => {
          live = false;
          releaseShowcase?.();
          sequences.forEach((sequence) => gsap.killTweensOf(sequence));
          el.querySelector("[data-expand]")?.removeEventListener("focusin", onExpandFocus);
          gsap.ticker.remove(tick);
          gsap.ticker.lagSmoothing(500, 33);
          lenis.destroy();
        };
      },
      el,
    );

    return () => media.revert();
  }, []);

  return (
    <div ref={root}>
      {children}
      <Cursor />
    </div>
  );
}
