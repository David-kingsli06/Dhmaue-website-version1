"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav } from "@/lib/nav";

export function Header() {
  const path = usePathname();
  const menu = useRef<HTMLDialogElement>(null);
  const close = () => menu.current?.close();
  const [atTop, setAtTop] = useState(true);

  useEffect(() => {
    const onScroll = () => setAtTop(window.scrollY < 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [path]);

  // Close on navigation, and when the window grows past the mobile layout.
  useEffect(() => menu.current?.close(), [path]);
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 64rem)");
    const onChange = () => menu.current?.close();
    wide.addEventListener("change", onChange);
    return () => wide.removeEventListener("change", onChange);
  }, []);

  const current = (href: string) => (path === href ? "page" : path.startsWith(`${href}/`) ? "true" : undefined);

  return (
    <header data-overlay={path === "/" && atTop} className="site-header sticky top-0 z-40">
      <div className="wrap flex h-18 items-center justify-between gap-8">
        <Link href="/" aria-label="Design Haus Medy, home">
          <Image src="/images/logo.png" alt="" width={709} height={443} sizes="90px" loading="eager" className="site-logo h-12 w-auto" />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} aria-current={current(n.href)} className="py-3 underline decoration-transparent decoration-1 underline-offset-8 transition-colors hover:decoration-bronze aria-[current]:decoration-bronze">
              {n.label}
            </Link>
          ))}
          <Link href="/contact#enquiry" className="btn btn-solid min-h-11! px-5!">Book a consultation</Link>
        </nav>
        <button type="button" aria-haspopup="dialog" className="min-h-11 px-1 lg:hidden" onClick={() => menu.current?.showModal()}>Menu</button>
      </div>
      <dialog ref={menu} data-lenis-prevent aria-label="Menu" className="menu m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-ink text-stone">
        <div className="wrap flex min-h-dvh flex-col">
          <div className="flex h-18 shrink-0 items-center justify-end">
            <button type="button" className="min-h-11 px-1" onClick={close}>Close</button>
          </div>
          <nav aria-label="Mobile" className="flex flex-1 flex-col justify-center gap-3 pb-10">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} aria-current={current(n.href)} onClick={close} className="title py-1 aria-[current]:text-bronze-light">{n.label}</Link>
            ))}
          </nav>
          <Link href="/contact#enquiry" onClick={close} className="btn btn-solid mb-8">Book a consultation</Link>
        </div>
      </dialog>
    </header>
  );
}
