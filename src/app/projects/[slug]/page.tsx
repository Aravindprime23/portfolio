import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Flow } from "@/components/Flow";
import { Tag } from "@/components/Tag";
import { caseStudies, profile } from "@/lib/content";

// Only the case studies below exist; any other slug is a plain 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((c) => c.slug === slug);
  return study ? { title: `${study.name} — ${profile.name}`, description: study.summary } : {};
}

export default async function CaseStudyPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const study = caseStudies.find((c) => c.slug === slug);
  if (!study) notFound();

  return (
    <article className="py-12">
      <Link href="/#work" className="font-mono text-sm text-muted hover:text-accent">
        ← All work
      </Link>
      <h1 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">{study.name}</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{study.summary}</p>
      <div className="mt-6 flex flex-wrap gap-2">
        {study.stack.map((t) => (
          <Tag key={t}>{t}</Tag>
        ))}
      </div>

      <section className="mt-12">
        <h2 className="mb-3 text-xl font-semibold">The problem</h2>
        <p className="max-w-2xl leading-relaxed text-muted">{study.problem}</p>
      </section>

      <section className="mt-12">
        <h2 className="mb-4 text-xl font-semibold">{study.flowTitle}</h2>
        <Flow steps={study.flow} />
      </section>

      <section className="mt-12">
        <h2 className="mb-4 text-xl font-semibold">Key decisions</h2>
        <div className="grid gap-4">
          {study.decisions.map((d) => (
            <div key={d.title} className="rounded-lg border border-border bg-surface p-5">
              <h3 className="font-semibold text-accent">{d.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{d.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="mb-4 text-xl font-semibold">Outcome</h2>
        <ul className="grid gap-2 text-muted">
          {study.results.map((r) => (
            <li key={r}>
              <span className="text-accent">✓</span> {r}
            </li>
          ))}
        </ul>
      </section>

      <p className="mt-12 rounded-lg border border-border p-4 text-sm text-muted">
        Built at HiBiz Solutions. Source code is proprietary; this write-up covers architecture and design decisions only.
      </p>
    </article>
  );
}
