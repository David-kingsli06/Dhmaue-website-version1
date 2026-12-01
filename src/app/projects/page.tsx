import type { Metadata } from "next";
import Link from "next/link";
import { ProjectCard } from "@/components/project-card";
import { projects, type Project } from "@/lib/site";

export const metadata: Metadata = {
  title: "Projects",
  description: "Homes, hotels and workplaces by Design Haus Medy in the UAE and the Maldives.",
  alternates: { canonical: "/projects" },
};

const slugify = (s: string | number) => String(s).toLowerCase().replace(/\s+/g, "-");
const filters: { key: string; label: string; get: (p: Project) => string | number }[] = [
  { key: "type", label: "Type", get: (p) => p.type },
  { key: "scope", label: "Scope", get: (p) => p.scope },
  { key: "year", label: "Year", get: (p) => p.year },
  { key: "country", label: "Country", get: (p) => p.country },
];

export default async function Projects({ searchParams }: PageProps<"/projects">) {
  const query = await searchParams;
  // Unknown values are ignored, so a stale link still shows projects.
  const active: Record<string, string> = {};
  for (const f of filters) {
    const v = [query[f.key]].flat()[0];
    if (v && projects.some((p) => slugify(f.get(p)) === v)) active[f.key] = v;
  }
  const matches = (p: Project, a: Record<string, string>) => filters.every((f) => !a[f.key] || slugify(f.get(p)) === a[f.key]);
  const shown = projects.filter((p) => matches(p, active));
  const without = (key: string) => Object.fromEntries(Object.entries(active).filter(([k]) => k !== key));
  const href = (a: Record<string, string>) => {
    const q = new URLSearchParams(a).toString();
    return q ? `/projects?${q}` : "/projects";
  };

  return (
    <section className="wrap pt-14 pb-28 md:pt-20">
      <h1 className="display">Projects</h1>
      <div className="mt-12 grid gap-4 border-y border-ink/25 py-6">
        {filters.map((f) => (
          <div key={f.key} role="group" aria-label={f.label} className="grid gap-x-6 md:grid-cols-[7rem_1fr]">
            <span className="py-2 text-soft">{f.label}</span>
            <div className="flex flex-wrap gap-x-6">
              {[...new Set(projects.map(f.get))].sort().map((v) => {
                const s = slugify(v);
                const on = active[f.key] === s;
                const next = { ...without(f.key), ...(on ? {} : { [f.key]: s }) };
                const possible = projects.some((p) => matches(p, { ...without(f.key), [f.key]: s }));
                // A combination can become impossible through a hand-typed URL: an active filter always stays removable.
                if (!possible && !on) return <span key={s} aria-disabled="true" className="py-2 text-soft/75 line-through">{v}</span>;
                return (
                  <Link key={s} href={href(next)} scroll={false} aria-current={on ? "true" : undefined} className="py-2 underline decoration-transparent decoration-1 underline-offset-8 transition-colors hover:decoration-bronze aria-[current]:text-sea aria-[current]:decoration-sea">
                    {v}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 flex gap-6">
        <p role="status">{shown.length ? `${shown.length} ${shown.length === 1 ? "project" : "projects"}` : "No projects match these filters."}</p>
        {Object.keys(active).length > 0 && <Link href="/projects" scroll={false} className="link">Clear filters</Link>}
      </div>
      <div className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-2">
        {shown.map((p, i) => <ProjectCard key={p.code} project={p} eager={i < 2} />)}
      </div>
    </section>
  );
}
