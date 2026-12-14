export function Tag({ children }: { children: React.ReactNode }) {
  return <span className="rounded-full border border-border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide text-muted">{children}</span>;
}
