import type { CSSProperties } from "react";

/**
 * Section header: mono index label on the left, a huge expanded heading on
 * the right (its lines rise out of a mask on scroll via useReveal).
 */
export function SectionHead({
  n,
  label,
  heading,
  id,
  count,
  dark = false,
}: {
  n: string;
  label: string;
  heading: string;
  /** id for the <h2>, referenced by the section's aria-labelledby */
  id: string;
  /** optional superscript count, e.g. (7) */
  count?: number;
  dark?: boolean;
}) {
  const longest = Math.max(...heading.split(" ").map((w) => w.length));
  return (
    <header className={`mb-12 border-t pt-6 md:mb-20 ${dark ? "border-line-dark" : "border-line"}`}>
      <p className={`label ${dark ? "text-muted-dark" : "text-muted"}`} data-reveal data-anim>
        ({n}) {label}
      </p>
      <h2
        id={id}
        className="fit font-wide mt-8 leading-[0.9] font-extrabold tracking-[-0.03em] uppercase md:mt-12"
        style={{ "--chars": longest } as CSSProperties}
        data-split
        data-anim
      >
        {heading}
        {count !== undefined ? (
          <sup className="label ml-2 align-top tracking-normal">({count})</sup>
        ) : null}
      </h2>
    </header>
  );
}
