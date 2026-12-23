"use client";
import { useState } from "react";
import { caseStudies, otherProjects, skills, usedIn } from "@/lib/content";

const projects = [...caseStudies.map(study => study.short), ...otherProjects.map(project => project.name)]
  .filter(name => Object.values(usedIn).some(list => list.includes(name)));

export function SkillIndex() {
  const [picked, setPicked] = useState("PostgreSQL");
  const used = usedIn[picked];
  return (
    <div className="skill-index">
      <div className="skill-projects">
        <p aria-live="polite"><b>{picked}</b> is in {used.length === 1 ? "one project" : `${used.length} projects`}</p>
        <ul role="list">
          {projects.map(name => <li key={name} data-on={used.includes(name) || undefined}>{name}{used.includes(name) && <span className="sr-only"> (used here)</span>}</li>)}
        </ul>
      </div>
      <div>
        {skills.map(skill => (
          <section key={skill.group} className="skill-group">
            <h3>{skill.group}</h3>
            <ul role="list">
              {skill.items.map(item => (
                <li key={item}>
                  {usedIn[item]
                    ? <button aria-pressed={picked === item} onClick={() => setPicked(item)}>{item}</button>
                    : <span>{item}</span>}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
