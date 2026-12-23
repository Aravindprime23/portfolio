"use client";
import { useState } from "react";
import { useFirstSight } from "./useFirstSight";

export function TopicGrid() {
  const [phase, setPhase] = useState<"rest" | "waiting" | "live">("rest");
  const target = useFirstSight<HTMLElement>(() => setPhase("waiting"), () => setPhase("live"));
  return (
    <figure className="figure topics" ref={target}>
      <p><strong>~99%</strong> fewer LLM calls for topic generation</p>
      <div className="cells" data-phase={phase} aria-hidden="true">
        {Array.from({ length: 100 }, (_, index) => <i key={index} style={{ "--at": index } as React.CSSProperties} />)}
      </div>
      <figcaption>Each square stands for one topic-generation call. About one in a hundred is left.</figcaption>
    </figure>
  );
}
