import type { CSSProperties } from "react";

/**
 * Letter-roll text: on hover/focus of the nearest `.roll-host`, each letter
 * slides up and a copy slides in from below, staggered (CSS transforms only).
 * The visual letters are aria-hidden; the readable text stays intact.
 */
export function Roll({ text, className = "" }: { text: string; className?: string }) {
  const chars = Array.from(text);
  const row = (copy: number) => (
    <span className="roll-row" aria-hidden>
      {chars.map((c, i) => (
        <span key={`${copy}-${i}`} className="roll-ch" style={{ "--i": i } as CSSProperties}>
          {c === " " ? " " : c}
        </span>
      ))}
    </span>
  );
  return (
    <span className={`roll ${className}`}>
      <span className="sr-only">{text}</span>
      {row(0)}
      {row(1)}
    </span>
  );
}
