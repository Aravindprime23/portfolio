import type { Step } from "@/lib/content";

export function Flow({ steps }: { steps: Step[] }) {
  return <ol className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 md:grid-cols-3">{steps.map((step, index) => <li key={step.title} className="bg-surface p-5"><div className="mb-4 flex items-center gap-3"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent/15 font-mono text-xs text-accent">{String(index + 1).padStart(2, "0")}</span><span className="font-semibold">{step.title}</span></div><p className="text-sm leading-relaxed text-muted">{step.detail}</p></li>)}</ol>;
}
