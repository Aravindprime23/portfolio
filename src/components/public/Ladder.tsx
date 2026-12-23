"use client";
import { useReducer } from "react";

type State = {
  round: number; done: boolean; level: number;
  floor: number | null; ceiling: number | null;
  path: { level: number; score: number }[]; message: string;
};

const TOP = 5, LIMIT = 10;
const fresh = (round: number): State => ({
  round, done: false, level: 3, floor: null, ceiling: null, path: [],
  message: "The interview starts at level 3. How well do you answer?",
});

function answer(state: State, score: number): State {
  if (state.done) return state;
  const { level } = state;
  const path = [...state.path, { level, score }];
  const count = `${path.length} ${path.length === 1 ? "question" : "questions"}`;
  let { floor, ceiling } = state;
  if (score >= 75) floor = level;
  if (score <= 40) ceiling = level;
  const next = { ...state, path, floor, ceiling };
  if (floor && ceiling) return { ...next, done: true, message: `Floor ${floor}, ceiling ${ceiling}. Found in ${count}.` };
  if (floor === TOP) return { ...next, done: true, message: `Level ${TOP} passed. There is nothing harder to ask.` };
  if (ceiling === 1) return { ...next, done: true, message: "Level 1 is too hard, so there is no floor to find." };
  if (path.length === LIMIT) return { ...next, done: true, message: `That was question ${LIMIT}, so the interview ends.` };
  if (score >= 75) return { ...next, level: level + 1, message: `${score}% clears the 75% mark. Up to level ${level + 1}.` };
  if (score <= 40) return { ...next, level: level - 1, message: `${score}% is under the 40% mark. Down to level ${level - 1}.` };
  return { ...next, message: `${score}% sits between 40% and 75%. Another question at level ${level}.` };
}

const answers = [["Strong", 85], ["Partial", 60], ["Weak", 30]] as const;

export function Ladder() {
  const [state, act] = useReducer(
    (current: State, score: number | "reset") => score === "reset" ? fresh(current.round + 1) : answer(current, score),
    fresh(0),
  );
  return (
    <figure className="ladder" aria-label="Playable demo of AssessQ's difficulty rule">
      <p className="ladder-title">Be the candidate</p>
      <div className="rungs">
        <span className="marker" aria-hidden="true" style={{ "--row": TOP - state.level } as React.CSSProperties}>
          <b>Q{Math.max(1, state.path.length + (state.done ? 0 : 1))}</b>
        </span>
        <ol>
          {[5, 4, 3, 2, 1].map(level => {
            const note = level === state.floor ? "Floor" : level === state.ceiling ? "Ceiling" : level === state.level ? "Now" : "";
            return (
              <li key={level} className="rung" data-on={level === state.level || undefined} data-found={(state.done && note && note !== "Now") || undefined}
                style={{ "--level": level } as React.CSSProperties}>
                <span>Level {level}</span><span>{note}</span>
              </li>
            );
          })}
        </ol>
      </div>
      <p className="ladder-message" aria-live="polite">{state.message}</p>
      <div className="choices">
        {state.done
          ? <button autoFocus onClick={() => act("reset")}>Try again</button>
          : answers.map(([label, score], index) => (
            <button key={label} autoFocus={state.round > 0 && index === 0 && !state.path.length} onClick={() => act(score)}>
              {label} <span>{score}%</span>
            </button>
          ))}
      </div>
      <figcaption>
        Simplified demo with preset scores. In AssessQ, GPT-4.1 scores the answers, and one more question confirms the ceiling.
      </figcaption>
    </figure>
  );
}
