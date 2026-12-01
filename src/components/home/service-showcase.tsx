"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export type ShowcaseService = { id: string; name: string; src: string; alt: string };

/** Large service names. On wide screens the picture follows the one under the pointer or focus. */
export function ServiceShowcase({ services }: { services: ShowcaseService[] }) {
  const [active, setActive] = useState(0);
  return (
    <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:items-center">
      <ul className="grid gap-x-8 border-t border-ink/25 sm:grid-cols-2 lg:col-span-7 lg:grid-cols-1">
        {services.map((s, i) => (
          <li key={s.id} className="border-b border-ink/25">
            <Link
              href={`/services#${s.id}`}
              onPointerEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className={`block py-6 transition-colors duration-200 lg:py-9 ${active === i ? "lg:text-sea" : ""}`}
            >
              <span className="relative mb-4 block aspect-16/10 overflow-hidden lg:hidden">
                <Image src={s.src} alt="" fill sizes="(min-width: 64rem) 1px, (min-width: 40rem) 46vw, 92vw" className="object-cover" />
              </span>
              <span className="block text-[clamp(1.35rem,2.3vw,2.25rem)] leading-tight font-light tracking-tight font-stretch-125%">{s.name}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="brackets hidden p-4 lg:col-span-5 lg:block">
        <div className="relative aspect-4/5 overflow-hidden">
          {services.map((s, i) => (
            <Image
              key={s.id} src={s.src} alt={active === i ? s.alt : ""} aria-hidden={active !== i} fill sizes="(min-width: 64rem) 40vw, 1px"
              className={`object-cover transition-[opacity,clip-path] duration-900 ease-out motion-reduce:transition-[opacity] ${active === i ? "opacity-100 [clip-path:inset(0)]" : "opacity-0 [clip-path:inset(12%_18%)] motion-reduce:[clip-path:inset(0)]"}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
