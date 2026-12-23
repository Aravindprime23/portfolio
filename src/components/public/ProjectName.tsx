import { ViewTransition } from "react";

/** Wrap a project's name wherever it appears large, so it travels between pages. One per slug per page. */
export function ProjectName({ slug, children }: { slug: string; children: React.ReactNode }) {
  return (
    <ViewTransition name={`project-${slug}`} share="project-name" default="none">
      <span className="project-name">{children}</span>
    </ViewTransition>
  );
}
