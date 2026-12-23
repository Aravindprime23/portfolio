"use client";
import { useEffect, useRef, useState } from "react";
import { prefersStill, useFirstSight } from "./useFirstSight";

type Order = "browser" | "webhook" | "closed";
const orders: [Order, string][] = [["browser", "Browser first"], ["webhook", "Webhook first"], ["closed", "Buyer closes the tab"]];

export function PaymentRace({ full = false }: { full?: boolean }) {
  const [run, setRun] = useState({ id: 0, order: "browser" as Order, guard: true });
  const [step, setStep] = useState(2);
  const [replays, setReplays] = useState(0);
  const timers = useRef<number[]>([]);
  const stop = () => { timers.current.forEach(clearTimeout); timers.current = []; };
  useEffect(() => stop, []);

  function start(order: Order, guard: boolean) {
    stop();
    setReplays(0);
    setRun(({ id }) => ({ id: id + 1, order, guard }));
    if (prefersStill()) return setStep(2);
    setStep(0);
    timers.current = [window.setTimeout(() => setStep(1), 550), window.setTimeout(() => setStep(2), 1200)];
  }
  const target = useFirstSight<HTMLElement>(() => setStep(-1), () => start("browser", true));

  const first = run.order === "browser" ? "browser" : "webhook";
  const closed = run.order === "closed";
  const doubled = !run.guard && !closed;
  const stock = step < 1 ? 12 : step === 2 && doubled ? 8 : 10;
  const lanes = (["browser", "webhook"] as const).map(name => {
    const leads = name === first;
    const lost = closed && name === "browser";
    const moving = !lost && step >= (leads ? 0 : 1);
    const landed = step >= (leads ? 1 : 2);
    const result = lost ? "Tab closed. Never arrives."
      : !landed ? "" : leads ? "1 row changed" : doubled ? "Subtracts 2 again" : "0 rows changed. Stops.";
    return { name, leads, lost, moving, result };
  });
  const verdict = step < 2 ? "" : replays ? `Replayed ${replays === 1 ? "once" : `${replays} times`}: 0 rows changed. Stock stays at 10.`
    : doubled ? "Sold 2, deducted 4. This is the bug."
    : closed ? "The webhook confirms the order by itself. Sold 2, deducted 2."
    : "Sold 2, deducted 2.";

  return (
    <figure className="figure race" ref={target} aria-label="Demo: one payment reported twice">
      <div className="choices" role="group" aria-label="Which confirmation arrives first">
        {orders.slice(0, full ? 3 : 2).map(([order, label]) => (
          <button key={order} aria-pressed={run.order === order} onClick={() => start(order, run.guard)}>{label}</button>
        ))}
      </div>
      <div className="race-track" key={run.id}>
        <div className="lanes">
          {lanes.map(lane => (
            <div key={lane.name} className="lane" data-leads={lane.leads || undefined} data-lost={lane.lost || undefined} data-bad={(!lane.leads && doubled) || undefined}>
              <i data-moving={lane.moving || undefined} data-live={run.id > 0 || undefined} />
              <b>{lane.name === "browser" ? "Browser" : "Webhook"}</b><span>{lane.result}</span>
            </div>
          ))}
        </div>
        <dl className="order-row" data-paid={step >= 1 || undefined}>
          <div><dt>Order</dt><dd>{step >= 1 ? "paid" : "pending"}</dd></div>
          <div><dt>Stock</dt><dd>{stock}</dd></div>
        </dl>
      </div>
      <p className="verdict" aria-live="polite">{verdict}</p>
      {full && (
        <div className="choices">
          <button role="switch" aria-checked={run.guard} className="switch" onClick={() => start(run.order, !run.guard)}>
            <i aria-hidden="true" />Only update if still pending
          </button>
          <button disabled={step < 2 || !run.guard} onClick={() => setReplays(count => count + 1)}>Replay the webhook</button>
        </div>
      )}
      <figcaption>Demo with example numbers: 12 lamps in stock, an order for 2. I tested the real checkout with Razorpay in test mode.</figcaption>
    </figure>
  );
}
