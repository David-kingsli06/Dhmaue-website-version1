import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, imageAlt, projects } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  return {
    title: `${p.code}, ${p.type} project`,
    description: p.overview.slice(0, 155),
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { images: [p.images[0].src] },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  const [cover, ...gallery] = p.images;
  const facts = [["Type", p.type], ["Scope", p.scope], ["Country", p.country], ["Year", String(p.year)]];
  return (
    <article>
      <header className="wrap flex flex-wrap items-end justify-between gap-6 pt-14 pb-10">
        <h1 className="display">{p.code}</h1>
        <Link href={`/projects?type=${p.type.toLowerCase()}`} className="link py-2">More {p.type.toLowerCase()} projects</Link>
      </header>
      <div className="wrap">
        <Image src={cover.src} alt={imageAlt(p)} width={cover.w} height={cover.h} preload sizes="(min-width: 100rem) 92rem, 92vw" className="max-h-[85svh] w-full bg-sand object-cover" />
      </div>
      <div className="wrap section grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <p className="statement">{p.overview}</p>
          {p.body.map((t) => <p key={t} className="mt-8 max-w-[68ch] text-lg text-soft">{t}</p>)}
        </div>
        <dl className="lg:col-span-4">
          {facts.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-6 border-t border-ink/25 py-4"><dt className="text-soft">{k}</dt><dd className="text-right">{v}</dd></div>
          ))}
        </dl>
      </div>
      {/* Low-resolution sets use a third column so the images are not stretched. */}
      <div className={`wrap gap-6 pb-24 sm:columns-2 ${gallery[0]?.w < 700 ? "lg:columns-3" : ""}`}>
        {gallery.map((g, i) => (
          <Image key={g.src} src={g.src} alt={imageAlt(p, i + 2)} width={g.w} height={g.h} sizes="(min-width: 40rem) 46vw, 92vw" className="mb-6 w-full break-inside-avoid bg-sand" />
        ))}
      </div>
      <div className="bg-sand">
        <div className="wrap section">
          <Link href={`/projects/${next.slug}`} className="grid items-center gap-10 md:grid-cols-2">
            <h2 className="title">Next project<br />{next.code}</h2>
            <span className="frame aspect-3/2"><Image src={next.images[0].src} alt={imageAlt(next)} fill sizes="(min-width: 48rem) 46vw, 92vw" className="object-cover" /></span>
          </Link>
        </div>
      </div>
    </article>
  );
}
