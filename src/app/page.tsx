import Link from "next/link";
import { Tag } from "@/components/Tag";
import { caseStudies, experience, otherProjects, profile, skills, stats } from "@/lib/content";

function SectionTitle({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="mb-6 scroll-mt-20 font-mono text-sm uppercase tracking-widest text-accent">
      {children}
    </h2>
  );
}

export default function Home() {
  return (
    <>
      <section className="py-16 sm:py-24">
        <p className="mb-3 font-mono text-sm text-accent">
          {profile.role} · {profile.location}
        </p>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{profile.name}</h1>
        <p className="mt-4 max-w-2xl text-xl text-foreground/90">{profile.tagline}</p>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted">{profile.intro}</p>
        <div className="mt-8 flex flex-wrap gap-3 text-sm">
          <a href={`mailto:${profile.email}`} className="rounded-md bg-accent px-4 py-2 font-semibold text-background hover:opacity-90">
            Email me
          </a>
          <a href={profile.resume} className="rounded-md border border-border px-4 py-2 hover:border-accent">
            Download resume
          </a>
          <a href={profile.github} className="rounded-md border border-border px-4 py-2 hover:border-accent">
            GitHub
          </a>
          {profile.linkedin && (
            <a href={profile.linkedin} className="rounded-md border border-border px-4 py-2 hover:border-accent">
              LinkedIn
            </a>
          )}
        </div>
        <dl className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="rounded-lg border border-border bg-surface p-4">
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-2xl font-bold text-accent">{s.value}</dd>
              <dd className="mt-1 text-xs text-muted">{s.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="py-12">
        <SectionTitle id="work">Selected AI work</SectionTitle>
        <div className="grid gap-4">
          {caseStudies.map((c) => (
            <Link
              key={c.slug}
              href={`/projects/${c.slug}`}
              className="group rounded-xl border border-border bg-surface p-6 transition-colors hover:border-accent"
            >
              <h3 className="text-xl font-semibold group-hover:text-accent">{c.name}</h3>
              <p className="mt-2 leading-relaxed text-muted">{c.summary}</p>
              <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                {c.highlights.map((h) => (
                  <li key={h} className="text-foreground/90">
                    <span className="text-accent">▸</span> {h}
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                {c.stack.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
              <p className="mt-4 text-sm text-accent">Read case study →</p>
            </Link>
          ))}
        </div>

        <h3 className="mb-4 mt-12 font-semibold">More projects</h3>
        <div className="grid gap-4 sm:grid-cols-3">
          {otherProjects.map((p) => (
            <div key={p.name} className="rounded-lg border border-border p-4">
              <p className="font-semibold">{p.name}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.detail}</p>
              <p className="mt-3 font-mono text-xs text-muted">{p.stack}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-12">
        <SectionTitle>Skills</SectionTitle>
        <div className="grid gap-6 sm:grid-cols-2">
          {skills.map((s) => (
            <div key={s.group}>
              <p className="mb-2 font-semibold">{s.group}</p>
              <div className="flex flex-wrap gap-2">
                {s.items.map((i) => (
                  <Tag key={i}>{i}</Tag>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-12">
        <SectionTitle id="experience">Experience</SectionTitle>
        <div className="grid gap-8">
          {experience.map((e) => (
            <div key={e.role} className="border-l-2 border-border pl-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-semibold">
                  {e.role} <span className="text-muted">· {e.company}</span>
                </p>
                <p className="font-mono text-xs text-muted">{e.period}</p>
              </div>
              <ul className="mt-3 grid gap-2 text-sm leading-relaxed text-muted">
                {e.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-8 text-sm text-muted">
          B.Tech, Information Technology — Sri Krishna College of Technology, Coimbatore (2021–2025)
        </p>
      </section>

      <section className="py-16 text-center">
        <h2 className="text-2xl font-bold">Hiring for an AI engineering role?</h2>
        <p className="mt-2 text-muted">I&apos;d like to hear about it.</p>
        <a
          href={`mailto:${profile.email}`}
          className="mt-6 inline-block rounded-md bg-accent px-5 py-2.5 font-semibold text-background hover:opacity-90"
        >
          {profile.email}
        </a>
      </section>
    </>
  );
}
