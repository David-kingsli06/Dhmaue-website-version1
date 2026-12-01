import Image from "next/image";
import Link from "next/link";
import { imageAlt, type Project } from "@/lib/site";

export function ProjectCard({ project: p, eager = false }: { project: Project; eager?: boolean }) {
  return (
    <Link href={`/projects/${p.slug}`} className="block">
      <span className="frame aspect-4/3 bg-sand">
        <Image src={p.images[0].src} alt={imageAlt(p)} fill sizes="(min-width: 48rem) 48vw, 92vw" loading={eager ? "eager" : "lazy"} className="object-cover" />
      </span>
      <span className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6">
        <span className="text-xl font-stretch-125%">{p.code}</span>
        <span className="text-soft">{p.type}, {p.country}, {p.year}</span>
      </span>
    </Link>
  );
}
