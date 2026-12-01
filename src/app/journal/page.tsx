import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { articleCover, articles, imageAlt } from "@/lib/site";

export const metadata: Metadata = { title: "Journal", description: "Articles on interior, commercial and landscape design from Design Haus Medy.", alternates: { canonical: "/journal" } };

export default function Journal() {
  return (
    <section className="wrap pt-14 pb-28 md:pt-20">
      <h1 className="display">Journal</h1>
      <ul className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
        {articles.map((a, i) => {
          const p = articleCover(a);
          return (
            <li key={a.slug}>
              <Link href={`/journal/${a.slug}`} className="block">
                <span className="frame aspect-4/3 bg-sand"><Image src={p.images[0].src} alt={imageAlt(p)} fill sizes="(min-width: 64rem) 30vw, (min-width: 48rem) 46vw, 92vw" loading={i < 3 ? "eager" : "lazy"} className="object-cover" /></span>
                <h2 className="mt-5 font-serif text-2xl leading-snug">{a.title}</h2>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
