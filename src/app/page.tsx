import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Experience } from "@/components/home/experience";
import { Journey } from "@/components/home/journey";
import { ServiceShowcase } from "@/components/home/service-showcase";
import { Worlds, type World } from "@/components/home/worlds";
import { clients, designProcess, imageAlt, mustProject, offices, projects, services } from "@/lib/site";

function picture(slug: string, view: number) {
  const p = mustProject(slug);
  const image = p.images[view - 1];
  if (!image) throw new Error(`Unknown view ${view} of ${slug}`);
  return { ...image, alt: imageAlt(p, view) };
}

const worlds: World[] = [
  { name: "Homes", type: "residential", line: "Villas and penthouses, inside and out.", src: "/images/projects/p106r/13.webp", alt: imageAlt(mustProject("p106r")), inset: picture("p106r", 3) },
  { name: "Hotels", type: "hospitality", line: "Resorts and hotels in the UAE and the Maldives.", src: "/images/pool-3.webp", alt: imageAlt(mustProject("p590h")), inset: picture("p550h", 1) },
  { name: "Workplaces", type: "commercial", line: "Offices, showrooms and clubs with a character of their own.", src: "/images/projects/p135c/02.webp", alt: imageAlt(mustProject("p135c"), 2), inset: picture("p107c", 1) },
];

const walk = ["p112r", "p550h", "p105r", "p101r", "p570h", "p109r", "p107c"].map(mustProject);

const statement = "We create places people want to be in: boutique hotels, restaurants, retail spaces and luxury homes.";

/** A heading whose lines rise into place as it scrolls into view. */
function Heading({ lines, className = "heading" }: { lines: string[]; className?: string }) {
  return (
    <div data-reveal="lines">
      <h2 className={className}>
        {lines.map((line) => (
          <span key={line} className="rise"><span>{line}</span>{" "}</span>
        ))}
      </h2>
    </div>
  );
}

export default function Home() {
  const showcase = services.map((s) => {
    const image = picture(s.image, s.view + 1);
    return { id: s.id, name: s.name, src: image.src, alt: image.alt };
  });
  const lounge = mustProject("p112r");
  const loungeView = picture("p112r", 12);
  const booking = mustProject("p101r");

  return (
    <Experience>
      {/* Arrival. The picture runs behind the header. */}
      <section data-hero className="hero relative -mt-18 flex h-svh min-h-136 items-end overflow-hidden bg-ink text-white">
        <div data-hero-picture className="absolute inset-0">
          <div className="hero-settle absolute inset-0">
            <Image src="/images/pool-2.webp" alt={imageAlt(mustProject("p590h"))} fill preload sizes="max(100vw, 178vh)" className="object-cover" />
          </div>
        </div>
        <div className="shade absolute inset-0" />
        <div data-hero-leaf className="pointer-events-none absolute top-0 right-0 w-[36vw] max-w-104 sm:w-[24vw]">
          <Image src="/images/layers/palm-hanging.webp" alt="" width={298} height={318} loading="eager" sizes="(min-width: 40rem) 24vw, 36vw" className="h-auto w-full -scale-x-100" />
        </div>
        <div data-hero-words className="wrap on-dark relative pb-12 md:pb-20">
          <h1 className="hero-title">
            <span className="rise"><span>Architecture and interiors,</span></span>{" "}
            <span className="rise"><span className="[animation-delay:calc(var(--rise-start)+160ms)]">designed in Dubai</span></span>
          </h1>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Link href="/contact#enquiry" className="btn btn-solid">Book a consultation</Link>
            <Link href="/projects" className="btn btn-line">See the projects</Link>
          </div>
        </div>
      </section>

      {/* The idea, read word by word between two layers of palm cut from DHM renders */}
      <section className="relative overflow-x-clip">
        <div className="pointer-events-none absolute -top-8 right-0 w-[30vw] max-w-96 sm:w-[21vw]">
          <div data-parallax="28" className="[mask-image:linear-gradient(to_bottom,transparent,#000_34%)]">
            <Image src="/images/layers/palm-hanging.webp" alt="" width={298} height={318} sizes="(min-width: 40rem) 21vw, 30vw" className="h-auto w-full -scale-x-100" />
          </div>
        </div>
        <div className="pointer-events-none absolute -bottom-10 left-0 w-[36vw] max-w-104 sm:w-[23vw]">
          <div data-parallax="-24" className="[mask-image:linear-gradient(to_bottom,#000_48%,transparent_90%)]">
            <Image src="/images/layers/palm-frond.webp" alt="" width={447} height={542} sizes="(min-width: 40rem) 23vw, 36vw" className="h-auto w-full" />
          </div>
        </div>
        <div className="wrap relative py-[clamp(10rem,22vw,20rem)] text-center">
          <p data-words className="mx-auto max-w-[24ch] font-serif text-[clamp(1.9rem,3.8vw,3.6rem)] leading-[1.3] font-light tracking-tight">
            {statement.split(" ").map((word, i) => (
              <span key={i}><span data-word>{word}</span>{" "}</span>
            ))}
          </p>
          <div data-reveal="fade" className="mt-12">
            <p className="mx-auto max-w-[48ch] text-soft">Design Haus Medy works from offices in the Middle East, Europe and Africa.</p>
            <Link href="/studio" className="link mt-4 inline-block py-2">Meet the studio</Link>
          </div>
        </div>
      </section>

      {/* A framed room opens to fill the screen */}
      <section data-expand className="expand">
        <div className="expand-stage">
          <div data-expand-title className="expand-title absolute inset-x-0 top-[13%] z-10 px-5 text-center">
            <Heading lines={["Step inside"]} />
          </div>
          <div data-expand-window className="expand-window on-dark absolute inset-0 overflow-hidden bg-ink text-white">
            <div data-expand-picture className="absolute inset-0">
              <Image src={loungeView.src} alt={loungeView.alt} fill sizes="max(100vw, 134vh)" className="object-cover" />
            </div>
            <div data-expand-caption className="expand-caption shade absolute inset-0 z-20 flex items-end">
              <div className="wrap flex flex-col gap-5 pb-12 md:flex-row md:items-end md:justify-between md:pb-16">
                <p className="font-serif text-2xl leading-snug font-light md:text-3xl">{lounge.code}, a {lounge.type.toLowerCase()} project in the {lounge.country}.</p>
                <Link href={`/projects/${lounge.slug}`} className="btn btn-line shrink-0 self-start md:self-auto">See this project</Link>
              </div>
            </div>
          </div>
          <div data-expand-marks aria-hidden className="expand-marks brackets" />
        </div>
      </section>

      <Worlds worlds={worlds} />

      {/* A walk through selected work: scrolling down moves it sideways */}
      <section data-showcase className="showcase" style={{ "--count": walk.length } as CSSProperties}>
        <div className="showcase-stage">
          <div className="wrap text-center">
            <Heading lines={["Selected projects"]} />
          </div>
          <ul data-showcase-track className="showcase-track">
            {walk.map((p) => (
              <li key={p.slug} data-showcase-card>
                <Link href={`/projects/${p.slug}`} data-cursor="View" className="block">
                  <span className="frame aspect-4/3 bg-sand">
                    <Image src={p.images[0].src} alt={imageAlt(p)} fill sizes="(min-width: 48rem) 90vw, 125vw" className="object-cover" />
                  </span>
                  <span className="mt-4 block text-center text-2xl font-light font-stretch-125%">{p.code}</span>
                  <span className="block text-center text-soft">{p.type}, {p.country}, {p.year}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="wrap text-center"><Link href="/projects" className="link inline-block py-2">See all {projects.length} projects</Link></p>
        </div>
      </section>

      {/* The route from first meeting to handover */}
      <section className="border-t border-ink/15">
        <div className="wrap section">
          <div className="text-center">
            <Heading lines={["From first meeting", "to final inspection"]} />
          </div>
          <Journey steps={designProcess} />
        </div>
      </section>

      <section className="bg-sand">
        <div className="wrap section">
          <Heading lines={["Four ways to work with us"]} />
          <div data-reveal="fade">
            <ServiceShowcase services={showcase} />
          </div>
        </div>
      </section>

      <section className="on-dark bg-sea text-white">
        <div className="wrap section text-center">
          <h2 className="text-lg font-light font-stretch-125%">Some of our clients</h2>
          <ul data-reveal="stagger" className="mx-auto mt-12 flex max-w-5xl flex-wrap items-center justify-center gap-x-12 gap-y-5 font-serif text-[clamp(1.45rem,2.4vw,2.25rem)] leading-tight font-light">
            {clients.map((c) => <li key={c}>{c}</li>)}
          </ul>
          <p data-reveal="fade" className="mx-auto mt-16 max-w-[56ch] border-t border-white/40 pt-6">Named Most Innovative Architecture and Interior Design Practice, Dubai, by Acquisition International in 2020.</p>
        </div>
      </section>

      {/* Booking, opening out of the frame */}
      <section className="bg-stone">
        <div data-open className="on-dark relative flex min-h-svh items-center justify-center overflow-hidden bg-ink text-center text-white">
          <div data-parallax="8" className="absolute inset-x-0 -inset-y-[10%]">
            <Image src={booking.images[0].src} alt={imageAlt(booking)} fill sizes="max(100vw, 220vh)" className="object-cover" />
          </div>
          <div className="absolute inset-0 bg-ink/65" />
          <div className="wrap relative py-24">
            <Heading lines={["Start with a conversation"]} />
            <div data-reveal="fade">
              <Link href="/contact#enquiry" className="btn btn-solid mt-10">Book a consultation</Link>
              <ul className="mx-auto mt-16 grid max-w-3xl gap-6 border-t border-white/40 pt-8 sm:grid-cols-3">
                {offices.map((o) => (
                  <li key={o.city}>
                    <span className="block text-xl font-light font-stretch-125%">{o.city}</span>
                    <span className="mt-1 block text-sm">{o.address}</span>
                  </li>
                ))}
              </ul>
              <Link href="/contact" className="link mt-8 inline-block py-2">Contact an office</Link>
            </div>
          </div>
        </div>
      </section>
    </Experience>
  );
}
