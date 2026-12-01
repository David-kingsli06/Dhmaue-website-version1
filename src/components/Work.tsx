import { allWork, clients, journal, work } from "@/lib/content";
import Parallax from "./Parallax";
import Stars from "./Stars";
import Words from "./Words";
import { Arrow } from "./Marks";

function Card({ w, frame, sizes }: { w: (typeof work)[number]; frame: string; sizes: string }) {
  return (
    <a href={w.href} target="_blank" rel="noopener noreferrer" data-cursor="View" className="zoom block">
      <Parallax src={w.src} alt={w.alt} className={`relative ${frame}`} sizes={sizes} />
      <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-6">
        <h3 className="h-md">{w.code}</h3>
        <p className="meta text-haze">{w.scope}. {w.type}</p>
      </div>
    </a>
  );
}

export function Work() {
  return (
    <section id="work" className="wrap py-40">
      <div className="mb-16 flex flex-wrap items-end justify-between gap-8">
        <Words className="h-lg max-w-[16ch]" text="Purpose-driven, strategy-led projects" />
        <a href={allWork} target="_blank" rel="noopener noreferrer" className="btn">View all projects <Arrow /></a>
      </div>
      <Card w={work[0]} frame="h-[min(86svh,62vw)] min-h-[360px]" sizes="100vw" />
      <div className="mt-16 grid gap-x-8 gap-y-16 md:grid-cols-12">
        <div className="md:col-span-5"><Card w={work[1]} frame="aspect-[4/5]" sizes="(max-width: 767px) 125vw, 70vw" /></div>
        <div className="md:col-span-7 md:pt-40"><Card w={work[2]} frame="aspect-[5/4]" sizes="(max-width: 767px) 100vw, 60vw" /></div>
      </div>
    </section>
  );
}

export function Practice() {
  return (
    <section id="practice" className="wrap relative isolate border-t border-champagne/25 py-36">
      <Stars seed={9} density={0.45} className="fade-ends pointer-events-none absolute inset-0 -z-10 size-full opacity-70" />
      <Words className="h-lg max-w-[25ch]" text="An award-winning practice with offices in the Middle East, Europe and Africa." />
      <div className="mt-20 grid gap-x-8 gap-y-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="body max-w-[48ch] text-haze">Design Haus Medy works internationally on commissions including boutique hotels and restaurants, retail spaces and luxury residential.</p>
          <p className="body mt-6 max-w-[48ch]">Most Innovative Architecture &amp; Interior Design Practice, Dubai. Acquisition International, 2020.</p>
        </div>
        <ul aria-label="Clients" className="grid grid-cols-2 gap-x-8 md:col-span-7">
          {clients.map((c) => <li key={c} className="border-t border-champagne/25 py-4 text-lg">{c}</li>)}
        </ul>
      </div>
      <h2 className="h-lg mt-36">From the journal</h2>
      <ul className="mt-10">
        {journal.map((j) => (
          <li key={j.href} className="border-t border-champagne/25 last:border-b">
            <a href={j.href} target="_blank" rel="noopener noreferrer" data-cursor="Read" className="group grid gap-2 py-8 md:grid-cols-12 md:items-baseline md:gap-8">
              <h3 className="h-md transition-[translate,color] duration-500 ease-lux group-hover:translate-x-3 group-hover:text-champagne md:col-span-9">{j.title}</h3>
              <p className="meta text-haze md:col-span-3 md:text-right">{j.date}</p>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
