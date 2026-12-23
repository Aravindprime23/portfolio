"use client";
import { useState } from "react";
import { useFirstSight } from "./useFirstSight";

const steps = ["Connect", "Authenticate", "Request", "Resolve", "Answer"];
const scenarios = [
  { label: "Read a budget", stop: 5, result: "Budget data comes back, read-only and scoped to the user's role." },
  { label: "Skip the token", stop: 1, result: "No valid token, so it ends at the door. No data leaves." },
  { label: "Change a budget", stop: 2, result: "The server offers resources and prompts, not write tools. There is nothing to call." },
];

export function McpPath({ full = false }: { full?: boolean }) {
  const [run, setRun] = useState({ id: 0, pick: 0, waiting: false });
  const play = (pick: number) => setRun(({ id }) => ({ id: id + 1, pick, waiting: false }));
  const target = useFirstSight<HTMLElement>(() => setRun(now => ({ ...now, waiting: true })), () => play(0));
  const { stop, result } = scenarios[run.pick];
  return (
    <figure className="figure" ref={target} aria-label="Demo: an assistant's request through the MCP server">
      {full && (
        <div className="choices" role="group" aria-label="What the assistant tries">
          {scenarios.map((scenario, index) => (
            <button key={scenario.label} aria-pressed={run.pick === index} onClick={() => play(index)}>{scenario.label}</button>
          ))}
        </div>
      )}
      <ol className="path" key={run.id} data-live={run.id > 0 || undefined} data-waiting={run.waiting || undefined}>
        {steps.map((step, index) => (
          <li key={step} data-state={index < stop ? "passed" : index === stop ? "stopped" : "unreached"} style={{ "--at": index } as React.CSSProperties}>
            <b>{step}</b>
            <span>{index === stop ? "Stopped" : index > stop ? "Not reached" : index === 4 ? "Read-only" : "Passed"}</span>
          </li>
        ))}
      </ol>
      <p className="verdict" aria-live="polite">{result}</p>
      <figcaption>Demo of the request path. No server is called.</figcaption>
    </figure>
  );
}
