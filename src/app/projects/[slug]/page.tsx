import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Flow } from "@/components/Flow";
import { Tag } from "@/components/Tag";
import { caseStudies, profile } from "@/lib/content";

export const dynamicParams = false;
export function generateStaticParams() { return caseStudies.map((study) => ({ slug: study.slug })); }

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);
  return study ? { title: `${study.name} - ${profile.name}`, description: study.summary } : {};
}

export default async function CaseStudyPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);
  if (!study) notFound();

  return <article className="py-14 sm:py-20">
    <Link href="/#work" className="font-mono text-xs uppercase tracking-[.14em] text-muted hover:text-accent">&lt;- All work</Link>
    <div className="mt-12 max-w-4xl"><p className="eyebrow">Case study / {study.slug}</p><h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-6xl">{study.name}</h1><p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted sm:text-xl">{study.summary}</p><div className="mt-7 flex flex-wrap gap-2">{study.stack.map((item) => <Tag key={item}>{item}</Tag>)}</div></div>
    <div className="mt-16 grid gap-12 lg:grid-cols-[.7fr_1.3fr]"><div><p className="eyebrow">01 / Context</p><h2 className="mt-4 text-2xl font-semibold">The problem</h2></div><p className="max-w-3xl leading-relaxed text-muted">{study.problem}</p></div>
    <div className="mt-16"><p className="eyebrow">02 / System map</p><h2 className="mt-4 text-2xl font-semibold">{study.flowTitle}</h2><div className="mt-6"><Flow steps={study.flow} /></div></div>
    <div className="mt-16"><p className="eyebrow">03 / Decisions</p><h2 className="mt-4 text-2xl font-semibold">What made it production-ready</h2><div className="mt-6 grid gap-4 sm:grid-cols-2">{study.decisions.map((decision) => <div key={decision.title} className="rounded-xl border border-border bg-surface p-5"><h3 className="font-semibold text-accent">{decision.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted">{decision.body}</p></div>)}</div></div>
    <div className="mt-16 grid gap-12 lg:grid-cols-[.7fr_1.3fr]"><div><p className="eyebrow">04 / Outcome</p><h2 className="mt-4 text-2xl font-semibold">What changed</h2></div><ul className="grid gap-3 text-muted">{study.results.map((result) => <li key={result} className="border-b border-border pb-3">-&gt; {result}</li>)}</ul></div>
    <p className="mt-16 border-t border-border pt-5 text-sm text-muted">Built at HiBiz Solutions. Source code is proprietary, so this write-up focuses on architecture and design decisions.</p>
  </article>;
}
