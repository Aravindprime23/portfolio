"use client";
import { useState } from "react";
import { useFirstSight } from "./useFirstSight";

const checks = [["CPU", 2], ["Memory", 4], ["Disk", 3]] as const;

export function FanOut({ full = false }: { full?: boolean }) {
  const [run, setRun] = useState({ id: 0, parallel: true, waiting: false });
  const play = (parallel: boolean) => setRun(({ id }) => ({ id: id + 1, parallel, waiting: false }));
  const target = useFirstSight<HTMLElement>(() => setRun(now => ({ ...now, waiting: true })), () => play(true));

  const wait = run.parallel ? 4 : 9;
  const bars = [
    ...checks.map(([name, ticks], index) => ({
      name, ticks, start: run.parallel ? 0 : checks.slice(0, index).reduce((sum, check) => sum + check[1], 0),
    })),
    { name: "Synthesize", ticks: 1, start: wait },
  ];
  return (
    <figure className="figure" ref={target} aria-label="Demo: three checks and a synthesizer">
      {full && (
        <div className="choices" role="group" aria-label="How the checks run">
          <button aria-pressed={run.parallel} onClick={() => play(true)}>Fan out</button>
          <button aria-pressed={!run.parallel} onClick={() => play(false)}>One after another</button>
        </div>
      )}
      <ol className="bars" key={run.id} data-live={run.id > 0 || undefined} data-waiting={run.waiting || undefined}>
        {bars.map(bar => (
          <li key={bar.name} data-last={bar.name === "Synthesize" || undefined} style={{ "--start": bar.start, "--ticks": bar.ticks } as React.CSSProperties}>
            <span>{bar.name}</span><div><i /></div>
          </li>
        ))}
      </ol>
      <p className="verdict" aria-live="polite">
        {run.parallel ? "Fan-out waits only for the slowest check: 4 ticks." : "One after another waits for all of them: 9 ticks."}
      </p>
      <figcaption>Demo. Ticks are made up to show the shape, not measurements.</figcaption>
    </figure>
  );
}
