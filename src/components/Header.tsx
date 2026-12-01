"use client";
import { useEffect, useRef, useState } from "react";
import { nav } from "@/lib/content";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useLenisRef } from "./SmoothScroll";
import { Monogram } from "./Marks";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [onCloud, setOnCloud] = useState(false);
  const [scrim, setScrim] = useState(false);
  const [hidden, setHidden] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const lenis = useLenisRef();

  useGSAP(() => {
    // The white cloud bank is the only light ground on the page: use dark type while it is behind the header.
    const bank = document.querySelector<HTMLElement>(".cloud-white");
    const check = () => {
      if (!bank) return;
      const r = bank.getBoundingClientRect();
      const img = bank.firstElementChild!.getBoundingClientRect().height;
      const line = 36;
      const end = r.top + img * 1.62 + window.innerHeight * 0.62;
      setOnCloud(Number(getComputedStyle(bank).opacity) > 0.6 && r.top + img * 0.28 < line && end > line);
    };
    gsap.ticker.add(check);
    ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (s) => {
        const past = s.scroll() > window.innerHeight * 0.5;
        setHidden(s.direction === 1 && past);
        setScrim(past);
      },
    });
    return () => gsap.ticker.remove(check);
  });

  useEffect(() => {
    if (!open) return;
    const l = lenis?.current;
    const main = document.querySelector("main");
    const wide = window.matchMedia("(min-width: 768px)");
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const close = () => {
      if (wide.matches) setOpen(false);
    };
    l?.stop();
    document.documentElement.style.overflow = "hidden";
    main?.setAttribute("inert", "");
    window.addEventListener("keydown", key);
    wide.addEventListener("change", close);
    return () => {
      l?.start();
      document.documentElement.style.overflow = "";
      main?.removeAttribute("inert");
      window.removeEventListener("keydown", key);
      wide.removeEventListener("change", close);
    };
  }, [open, lenis]);

  const go = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setOpen(false);
    // Let the menu effect release scrolling first.
    setTimeout(() => {
      const l = lenis?.current;
      if (l) l.scrollTo(href, { duration: 1.6, force: true });
      else document.querySelector(href)?.scrollIntoView();
      history.pushState(null, "", href);
    }, 60);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[translate,color] duration-500 ease-lux ${onCloud && !open ? "text-night" : "text-ivory"} ${hidden && !open ? "-translate-y-full focus-within:translate-y-0" : ""}`}
    >
      <div aria-hidden="true" className={`pointer-events-none absolute inset-x-0 top-0 h-32 bg-linear-to-b from-night/85 to-transparent transition-opacity duration-500 ${scrim && !onCloud && !open ? "opacity-100" : "opacity-0"}`} />
      <div className="wrap relative z-10 flex h-18 items-center justify-between">
        <a href="#top" onClick={go("#top")} className="flex min-h-11 items-center gap-3 font-display text-[0.95rem] font-medium" aria-label="Design Haus Medy, back to top">
          <Monogram className="size-9" />
          <span>Design Haus <b className="font-bold">Medy</b></span>
        </a>
        <nav aria-label="Main" className="hidden items-center gap-8 text-base font-medium md:flex">
          {nav.map((n) => <a key={n.href} href={n.href} className="quiet">{n.label}</a>)}
        </nav>
        <button ref={toggle} type="button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)} className="min-h-11 min-w-11 text-right font-medium md:hidden">
          {open ? "Close" : "Menu"}
        </button>
      </div>
      <div id="menu" data-open={open} data-lenis-prevent className="menu fixed inset-x-0 top-0 flex h-dvh flex-col justify-end overflow-y-auto bg-night pb-12 pt-24 text-ivory md:hidden">
        <nav aria-label="Mobile" className="wrap flex flex-col">
          {nav.map((n) => <a key={n.href} href={n.href} onClick={go(n.href)} className="py-2 font-display text-5xl tracking-[-0.02em]">{n.label}</a>)}
        </nav>
      </div>
    </header>
  );
}
