import Link from "next/link";
import { nav } from "@/lib/nav";
import { site, socials } from "@/lib/site";

const item = "inline-block py-2 underline decoration-transparent decoration-1 underline-offset-8 transition-colors hover:decoration-current";

export function Footer() {
  return (
    <footer className="on-dark bg-ink text-stone">
      <div className="wrap section grid gap-14 lg:grid-cols-2">
        <div>
          <h2 className="title">Tell us about your space</h2>
          <a href={`mailto:${site.email}`} className="link mt-8 inline-block text-xl">{site.email}</a>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:max-w-md lg:gap-20 lg:justify-self-end">
          <nav aria-label="Footer"><ul>{nav.map((l) => <li key={l.href}><Link href={l.href} className={item}>{l.label}</Link></li>)}</ul></nav>
          <nav aria-label="Social"><ul>{socials.map((l) => <li key={l.href}><a href={l.href} target="_blank" rel="noreferrer" className={item}>{l.label}</a></li>)}</ul></nav>
        </div>
      </div>
      <p className="wrap pb-10 text-sm text-sand">© Design Haus Medy. Dubai, Hamburg, Accra.</p>
    </footer>
  );
}
