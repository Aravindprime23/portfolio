import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { publicMetadata, PublicShell } from "@/components/PublicShell";
import { FanOut } from "@/components/public/FanOut";
import { Ladder } from "@/components/public/Ladder";
import { McpPath } from "@/components/public/McpPath";
import { PaymentRace } from "@/components/public/PaymentRace";
import { ProjectName } from "@/components/public/ProjectName";
import { TopicGrid } from "@/components/public/TopicGrid";
import { caseStudies, profile } from "@/lib/content";

const figures: Record<string, React.ReactNode> = {
  thelayerup: <PaymentRace full />,
  assessq: <><TopicGrid /><Ladder /></>,
  "agent-platform": <FanOut full />,
  "pm-mcp": <McpPath full />,
};

export const dynamicParams = false;
export function generateStaticParams() {
  return caseStudies.map(study => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find(item => item.slug === slug);
  return study ? publicMetadata(`${study.name} - ${profile.name}`, study.summary, `/projects/${slug}`) : {};
}

export default async function CaseStudyPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const study = caseStudies.find(item => item.slug === slug);
  if (!study) notFound();

  const next = caseStudies[(caseStudies.indexOf(study) + 1) % caseStudies.length];

  return (
    <PublicShell>
      <article className="study">
        <header className="wrap">
          <Link href={`/#${study.slug}`} transitionTypes={["back"]}>All work</Link>
          <h1><ProjectName slug={study.slug}>{study.short}</ProjectName></h1>
          <div className="study-intro">
            <p className="lead">{study.summary}</p>
            <dl>
              <div><dt>Made</dt><dd>{study.site ? "Independently" : "At HiBiz Solutions. The source is proprietary."}</dd></div>
              <div><dt>With</dt><dd>{study.stack.join(", ")}</dd></div>
              {study.site && <div><dt>Live</dt><dd><a href={study.site} target="_blank" rel="noreferrer">thelayerup.in</a></dd></div>}
            </dl>
          </div>
        </header>
        <section className="wrap try">
          <h2>{study.decision}</h2>
          <div className="try-figures">{figures[study.slug]}</div>
        </section>
        {study.site && (
          <div className="wrap shots">
            <div className="print"><Image src="/thelayerup-home.jpg" width={1320} height={840} sizes="(min-width:768px) 580px, 95vw" alt="TheLayerUp storefront with featured 3D prints" /></div>
            <div className="print"><Image src="/thelayerup-catalogue.jpg" width={1320} height={840} sizes="(min-width:768px) 580px, 95vw" alt="Product catalogue with search and category filters" /></div>
          </div>
        )}
        <section className="wrap split">
          <h2>The problem</h2>
          <p className="lead">{study.problem}</p>
        </section>
        <section className="ink">
          <div className="wrap split">
            <div>
              <h2>{study.flowTitle}</h2>
              {study.site && <p>The live catalogue invites customers to message for pricing. This is the online checkout path I built and tested with Razorpay in test mode.</p>}
            </div>
            <ol className="flow">
              {study.flow.map(step => <li key={step.title}><b>{step.title}</b><p>{step.detail}</p></li>)}
            </ol>
          </div>
        </section>
        <section className="wrap split">
          <h2>Engineering choices</h2>
          <div>
            {study.decisions.map((decision, index) => (
              <details key={decision.title} open={index === 0}>
                <summary>{decision.title}</summary>
                <p>{decision.body}</p>
              </details>
            ))}
          </div>
        </section>
        <section className="wrap split">
          <h2>What changed</h2>
          <ul role="list" className="results">
            {study.results.map(result => <li key={result}>{result}</li>)}
          </ul>
        </section>
        <Link href={`/projects/${next.slug}`} transitionTypes={["open"]} className="next">
          <span className="wrap"><span>Next project</span><b><ProjectName slug={next.slug}>{next.short}</ProjectName></b></span>
        </Link>
      </article>
    </PublicShell>
  );
}
