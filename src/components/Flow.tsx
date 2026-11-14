import type { Step } from "@/lib/content";

// Numbered pipeline steps; the numbers carry the order so the grid can wrap freely.
export function Flow({ steps }: { steps: Step[] }) {
  return (
    <ol className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
      {steps.map((step, i) => (
        <li key={step.title} className="rounded-lg border border-border bg-surface p-4">
          <div className="mb-2 flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent/15 font-mono text-xs text-accent">
              {i + 1}
            </span>
            <span className="font-semibold">{step.title}</span>
          </div>
          <p className="text-sm leading-relaxed text-muted">{step.detail}</p>
        </li>
      ))}
    </ol>
  );
}
