"use client";
import { useEffect, useRef } from "react";

export const prefersStill = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Rewinds a finished figure while it is offscreen, then plays it once when it comes into view. */
export function useFirstSight<T extends Element>(rewind: () => void, play: () => void) {
  const target = useRef<T>(null);
  const actions = useRef({ rewind, play });
  useEffect(() => {
    if (!target.current || prefersStill()) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return actions.current.rewind();
      observer.disconnect();
      actions.current.play();
    }, { threshold: 0.45 });
    observer.observe(target.current);
    return () => observer.disconnect();
  }, []);
  return target;
}
