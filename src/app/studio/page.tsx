import type { Metadata } from "next";
import Image from "next/image";
import { clients, imageAlt, mustProject, team } from "@/lib/site";

export const metadata: Metadata = { title: "Studio", description: "The people and clients of Design Haus Medy, an architecture and interior design studio in Dubai.", alternates: { canonical: "/studio" } };

export default function Studio() {
  const p = mustProject("p156r");
  return (
    <>
      <header className="wrap pt-14 md:pt-20"><h1 className="display max-w-[16ch]">A studio for places people want to be in</h1></header>
      <section className="wrap section grid items-end gap-12 lg:grid-cols-12">
        <p className="statement lg:col-span-8">Design Haus Medy is a multidisciplinary firm for architecture, interior and landscape design. Our process focuses on creativity, functionality, sustainability and innovation, to deliver spaces that inspire and endure.</p>
        <div className="max-w-xs lg:col-span-4 lg:justify-self-end">
          <Image src="/images/team/medy-navani.webp" alt="Medy Navani, CEO and Founder" width={500} height={639} sizes="320px" loading="eager" className="w-full" />
        </div>
      </section>
      <div className="relative h-[70svh]"><Image src={p.images[0].src} alt={imageAlt(p)} fill sizes="max(100vw, 95vh)" className="object-cover" /></div>
      <section className="wrap section grid gap-12 lg:grid-cols-12">
        <h2 className="title lg:col-span-5">Team</h2>
        <ul className="border-t border-ink/25 lg:col-span-7">
          {team.map(([n, r]) => <li key={n} className="grid gap-1 border-b border-ink/25 py-4 sm:grid-cols-2"><span className="text-xl">{n}</span><span className="text-soft">{r}</span></li>)}
        </ul>
      </section>
      <section className="bg-sand">
        <div className="wrap section grid gap-12 lg:grid-cols-12">
          <h2 className="title lg:col-span-5">Award</h2>
          <p className="statement lg:col-span-7">Most Innovative Architecture and Interior Design Practice, Dubai. Acquisition International, 2020.</p>
        </div>
      </section>
      <section className="on-dark bg-sea text-white">
        <div className="wrap section"><h2 className="title">Clients</h2><ul className="statement mt-10 flex flex-wrap gap-x-10 gap-y-3">{clients.map((c) => <li key={c}>{c}</li>)}</ul></div>
      </section>
    </>
  );
}
