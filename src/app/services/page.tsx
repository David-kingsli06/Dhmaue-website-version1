import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { designProcess, imageAlt, mustProject, services } from "@/lib/site";

export const metadata: Metadata = { title: "Services", description: "Architecture, interior design, landscape design and project management in Dubai.", alternates: { canonical: "/services" } };

export default function Services() {
  return (
    <>
      <header className="wrap pt-14 pb-16 md:pt-20">
        <h1 className="display max-w-[18ch]">Architecture, interiors and landscape</h1>
        <p className="statement mt-10 max-w-[40ch]">A bespoke approach for each client, joining our expertise to your vision.</p>
      </header>
      {services.map((s, i) => {
        const p = mustProject(s.image);
        return (
          <section key={s.id} id={s.id} className={`scroll-mt-18 ${i % 2 ? "bg-sand" : ""}`}>
            <div className="wrap section grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
              <div className={`relative aspect-4/3 ${i % 2 ? "lg:order-last" : ""}`}>
                <Image src={p.images[s.view].src} alt={imageAlt(p, s.view + 1)} fill sizes="(min-width: 64rem) 46vw, 92vw" loading={i ? "lazy" : "eager"} className="object-cover" />
              </div>
              <div>
                <h2 className="title">{s.name}</h2>
                <p className="mt-6 max-w-[60ch] text-lg">{s.text}</p>
                <ul className="mt-8 border-t border-ink/25">{s.steps.map((t) => <li key={t} className="border-b border-ink/25 py-3">{t}</li>)}</ul>
                <p className="mt-6">Related projects: {s.related.map((r, k) => <span key={r}>{k > 0 && ", "}<Link className="link" href={`/projects/${r}`}>{r.toUpperCase()}</Link></span>)}</p>
              </div>
            </div>
          </section>
        );
      })}
      <section className="on-dark bg-sea text-white">
        <div className="wrap section">
          <h2 className="title">The process</h2>
          <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {designProcess.map((s) => <li key={s.name} className="border-t border-white/50 pt-5"><h3 className="text-xl">{s.name}</h3><p className="mt-3">{s.text}</p></li>)}
          </ol>
          <Link href="/contact#enquiry" className="btn btn-line mt-14">Book a consultation</Link>
        </div>
      </section>
    </>
  );
}
