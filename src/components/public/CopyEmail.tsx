"use client";
import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [label, setLabel] = useState("Copy address");
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setLabel("Copied");
    } catch {
      setLabel("Couldn't copy. Select the address above.");
    }
    setTimeout(() => setLabel("Copy address"), 2500);
  }
  return <button className="button" onClick={copy}><span aria-live="polite">{label}</span></button>;
}
