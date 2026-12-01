import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articleCover, articles, imageAlt, type Article } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}
const find = (slug: string) => articles.find((a) => a.slug === slug);

export async function generateMetadata({ params }: PageProps<"/journal/[slug]">): Promise<Metadata> {
  const a = find((await params).slug);
  if (!a) return {};
  const text = a.intro || a.blocks.find((b) => b.type === "p")?.text || a.title;
  return { title: a.title, description: text.slice(0, 155), alternates: { canonical: `/journal/${a.slug}` }, openGraph: { type: "article", images: [articleCover(a).images[0].src] } };
}

// Consecutive list items become one list, and the first heading is always an h2.
function group(blocks: Article["blocks"]) {
  const out: { type: string; items: string[] }[] = [];
  for (const b of blocks) {
    const last = out.at(-1);
    if (b.type === "li" && last?.type === "li") last.items.push(b.text);
    else out.push({ type: b.type === "h3" && !out.some((o) => o.type === "h2") ? "h2" : b.type, items: [b.text] });
  }
  return out;
}

export default async function ArticlePage({ params }: PageProps<"/journal/[slug]">) {
  const a = find((await params).slug);
  if (!a) notFound();
  const p = articleCover(a);
  return (
    <article className="wrap pt-14 pb-28 md:pt-20">
      <h1 className="title max-w-[26ch]">{a.title}</h1>
      <div className="relative mt-12 aspect-video max-h-[70svh] w-full"><Image src={p.images[0].src} alt={imageAlt(p)} fill preload sizes="92vw" className="object-cover" /></div>
      <div className="mx-auto mt-16 max-w-[65ch] text-lg">
        {a.intro && <p className="statement mb-10">{a.intro}</p>}
        {group(a.blocks).map((b, i) => {
          if (b.type === "li") return <ul key={i} className="mt-5 list-disc space-y-2 pl-6 marker:text-bronze">{b.items.map((t) => <li key={t}>{t}</li>)}</ul>;
          if (b.type === "h2") return <h2 key={i} className="mt-14 font-serif text-3xl leading-tight">{b.items[0]}</h2>;
          if (b.type === "h3") return <h3 key={i} className="mt-10 text-xl font-medium">{b.items[0]}</h3>;
          return <p key={i} className="mt-5">{b.items[0]}</p>;
        })}
        <p className="mt-16 border-t border-ink/25 pt-6"><Link href="/journal" className="link">All articles</Link></p>
      </div>
    </article>
  );
}
