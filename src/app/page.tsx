import Image from "next/image";
import Link from "next/link";
import { publicMetadata, PublicShell } from "@/components/PublicShell";
import { CopyEmail } from "@/components/public/CopyEmail";
import { FanOut } from "@/components/public/FanOut";
import { Ladder } from "@/components/public/Ladder";
import { McpPath } from "@/components/public/McpPath";
import { PaymentRace } from "@/components/public/PaymentRace";
import { ProjectName } from "@/components/public/ProjectName";
import { SkillIndex } from "@/components/public/SkillIndex";
import { TopicGrid } from "@/components/public/TopicGrid";
import { caseStudies, experience, otherProjects, profile } from "@/lib/content";

export const metadata = publicMetadata(`${profile.name} - ${profile.role}`, profile.tagline, "/");

const figures: Record<string, React.ReactNode> = {
  thelayerup: <PaymentRace />,
  assessq: <TopicGrid />,
  "agent-platform": <FanOut />,
  "pm-mcp": <McpPath />,
};

function Hero() {
  return (
    <section className="wrap hero">
      <div>
        <p className="role">{profile.role} in {profile.location}. Open to new roles.</p>
        <h1>I make AI&nbsp;systems useful.</h1>
        <p className="lead">{profile.intro}</p>
        <div className="actions">
          <a href={profile.resume} download className="button solid">Download résumé</a>
          <a href="#work" className="button">See the work</a>
        </div>
      </div>
      <Ladder />
    </section>
  );
}

function Work() {
  return (
    <section id="work" className="wrap">
      <h2 className="sr-only">Selected work</h2>
      {caseStudies.map(study => (
        <article key={study.slug} id={study.slug} className="entry" data-study={study.slug}>
          <h3><Link href={`/projects/${study.slug}`} transitionTypes={["open"]}><ProjectName slug={study.slug}>{study.short}</ProjectName></Link></h3>
          <div className="entry-text">
            <p className="decision">{study.decision}</p>
            <p>{study.summary}</p>
            <p className="stack">Built with {study.stack.slice(0, 5).join(", ")}.</p>
            <Link href={`/projects/${study.slug}`} transitionTypes={["open"]} className="button" aria-label={`Read the ${study.short} case study`}>Read the case study</Link>
          </div>
          {study.site && (
            <div className="print">
              <Image src="/thelayerup-home.jpg" width={1320} height={840} alt="TheLayerUp storefront, featuring its printed lamps and custom designs" sizes="(min-width:1024px) 560px, 95vw" />
            </div>
          )}
          {figures[study.slug]}
        </article>
      ))}
      <h3 className="also">Also built</h3>
      <div className="others">
        {otherProjects.map(project => (
          <div key={project.name}>
            <h4>{project.name}</h4>
            <p>{project.detail}</p>
            <p className="stack">{project.stack.replaceAll(" / ", ", ")}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="ink">
      <div className="wrap">
        <h2>Experience</h2>
        {experience.map(job => (
          <div key={job.role} className="job">
            <div className="job-head">
              <h3>{job.role}</h3>
              <p>{job.company}</p>
              <p>{job.period.replace(" - ", " to ")}</p>
            </div>
            <ul role="list">
              {job.points.map(point => <li key={point.lead}><b>{point.lead}</b><span>{point.detail}</span></li>)}
            </ul>
          </div>
        ))}
        <div className="job">
          <div className="job-head"><h3>Education</h3><p>2021 to 2025</p></div>
          <ul role="list"><li><b>B.Tech, Information Technology</b><span>Sri Krishna College of Technology, Coimbatore</span></li></ul>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <PublicShell>
      <Hero />
      <Work />
      <Experience />
      <section id="writing" className="wrap section">
        <h2>Writing</h2>
        <div className="essays">
            <article>
              <h3>Two payment signals, one stock update</h3>
              <p>Suppose a customer pays for two lamps. The browser reports success just as a webhook arrives. Both carry valid evidence of the same payment. A separate read and write would let each handler see a pending order, then subtract two lamps. The result would be four lamps deducted for a sale of two.</p>
              <p>In TheLayerUp, I made the update conditional on the order still being pending. The handler that changes the status also adjusts stock and coupon usage in that transaction. The other sees zero rows changed and stops. I can test the same rule by replaying a payment notification.</p>
              <Link href="/projects/thelayerup">Explore the checkout flow</Link>
            </article>
            <article>
              <h3>Which parts of an interview need a model?</h3>
              <p>Two candidates can take very different paths through a Python interview and still cover the same topics. One might need a follow-up on list comprehensions. Another might be ready for a harder question. Both can start from the same list of topics.</p>
              <p>I gave AssessQ reusable topic lists for common subjects and saved the lists generated for new ones. That cut topic-generation calls by about 99%. The interviewer still generates questions at the current difficulty and evaluates each answer separately.</p>
              <Link href="/projects/assessq">Explore AssessQ</Link>
            </article>
        </div>
      </section>
      <section id="skills" className="wrap section">
        <h2>Skills, and where I used them</h2>
        <p className="lead">Pick an underlined skill to see the projects behind it.</p>
        <SkillIndex />
      </section>
      <section id="contact" className="contact">
        <div className="wrap">
          <h2>Hiring an AI engineer?</h2>
          <p className="lead">I’d love to hear what you’re building and which problems your team is working on.</p>
          <a href={`mailto:${profile.email}`} className="address">{profile.email}</a>
          <div className="actions">
            <CopyEmail email={profile.email} />
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="button">LinkedIn</a>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
