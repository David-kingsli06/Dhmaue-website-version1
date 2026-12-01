import { email, offices, socials } from "@/lib/content";
import { WORDMARK_PATHS, WORDMARK_VIEWBOX } from "@/lib/wordmark";
import Parallax from "./Parallax";
import { Arrow } from "./Marks";

export function Contact() {
  return (
    <section id="contact" data-dark className="relative h-svh min-h-[560px] bg-ink text-white">
      <Parallax src="/img/bedroom.webp" alt="Master bedroom with floor-to-ceiling drapes" className="absolute inset-0" sizes="(max-aspect-ratio: 1/1) 180vw, 100vw" />
      <div className="absolute inset-0 bg-ink/65" />
      <div className="wrap relative flex h-full flex-col items-center justify-center text-center">
        <h2 className="h-xl max-w-[14ch]">Let’s design your next residence</h2>
        <a href={`mailto:${email}`} className="btn btn-light mt-9">Email the studio <Arrow /></a>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer data-dark className="wrap bg-ink pb-8 pt-28 text-white">
      <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
        {offices.map((o) => (
          <div key={o.city}>
            <h3 className="mb-4 text-xl font-medium">{o.city}</h3>
            <address className="leading-7 text-smoke not-italic">
              {o.lines.map((l) => <span key={l} className="block">{l}</span>)}
              {o.tel && <a className="quiet" href={`tel:${o.tel}`}>{o.phone}</a>}
            </address>
          </div>
        ))}
        <div className="flex flex-col items-start leading-7 text-smoke">
          <a href={`mailto:${email}`} className="link mb-4 text-xl font-medium text-white">{email}</a>
          {socials.map(([n, h]) => <a key={n} href={h} target="_blank" rel="noopener noreferrer" className="quiet">{n}</a>)}
        </div>
      </div>
      <svg viewBox={WORDMARK_VIEWBOX} role="img" aria-label="DHM, Design Haus Medy" className="mt-28 w-full fill-white">
        <path d={WORDMARK_PATHS.join("")} />
      </svg>
      <p className="mt-10 text-sm text-smoke">© 2026 Design Haus Medy</p>
    </footer>
  );
}
