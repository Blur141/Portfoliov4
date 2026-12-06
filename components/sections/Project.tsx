"use client";

import { useRef, type CSSProperties } from "react";
import { useReveal } from "@/hooks/useReveal";
import { useLoopVisibility } from "@/hooks/useLoopVisibility";
import { SectionHead } from "@/components/ui/SectionHead";
import { Roll } from "@/components/ui/Roll";
import { project } from "@/data/content";

/* ── Illustration data (decorative — not real traffic) ─────────────────── */
const CENTER = { x: 240, y: 180 };
const NODES = [
  { id: "gateway", x: 72, y: 84 },
  { id: "dns", x: 404, y: 70 },
  { id: "srv-01", x: 424, y: 262 },
  { id: "srv-02", x: 300, y: 322 },
  { id: "host-a", x: 56, y: 236 },
  { id: "host-b", x: 160, y: 322 },
  { id: "host-c", x: 382, y: 168, suspect: true },
];
const LINKS: Array<[string, string]> = [
  ["gateway", "dns"],
  ["host-a", "host-b"],
  ["srv-01", "srv-02"],
];
const byId = (id: string) => NODES.find((n) => n.id === id)!;

function NetworkFigure() {
  return (
    <svg viewBox="0 0 480 360" className="h-auto w-full" role="img" aria-labelledby="orion-fig-title">
      <title id="orion-fig-title">
        Illustration of an intrusion detection sensor watching traffic between hosts, with one suspicious host flagged
      </title>
      {/* faint grid */}
      <defs>
        <pattern id="orion-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0H0V24" fill="none" stroke="rgba(236,234,228,0.06)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="480" height="360" fill="url(#orion-grid)" />

      {/* links */}
      {LINKS.map(([a, b]) => {
        const A = byId(a);
        const B = byId(b);
        return <line key={a + b} x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke="rgba(236,234,228,0.12)" strokeWidth="1" />;
      })}
      {NODES.map((n) => (
        <line
          key={`edge-${n.id}`}
          x1={n.x}
          y1={n.y}
          x2={CENTER.x}
          y2={CENTER.y}
          stroke={n.suspect ? "rgba(255,74,28,0.45)" : "rgba(236,234,228,0.2)"}
          strokeWidth="1"
        />
      ))}

      {/* packets travelling to the sensor */}
      {NODES.map((n, i) => (
        <line
          key={`pkt-${n.id}`}
          className="packet loop"
          x1={n.x}
          y1={n.y}
          x2={CENTER.x}
          y2={CENTER.y}
          pathLength={400}
          stroke={n.suspect ? "#FF4A1C" : "#ECEAE4"}
          strokeWidth="2.5"
          strokeLinecap="round"
          style={{ animationDelay: `${-(i * 0.47).toFixed(2)}s`, animationDuration: n.suspect ? "1.6s" : "3.2s" } as CSSProperties}
        />
      ))}

      {/* nodes */}
      {NODES.map((n) => (
        <g key={n.id}>
          {n.suspect ? <circle className="alert-ring loop" cx={n.x} cy={n.y} r="7" fill="none" stroke="#FF4A1C" strokeWidth="1.5" /> : null}
          <circle cx={n.x} cy={n.y} r="5" fill={n.suspect ? "#FF4A1C" : "#ECEAE4"} />
          <text
            x={n.x}
            y={n.y + (n.y > CENTER.y ? 22 : -14)}
            textAnchor="middle"
            fontFamily="var(--font-geist-mono), monospace"
            fontSize="10"
            letterSpacing="0.06em"
            fill={n.suspect ? "#FF4A1C" : "#A39D95"}
          >
            {n.id.toUpperCase()}
          </text>
        </g>
      ))}

      {/* sensor */}
      <circle cx={CENTER.x} cy={CENTER.y} r="26" fill="#1F1E1C" stroke="rgba(236,234,228,0.35)" />
      <circle cx={CENTER.x} cy={CENTER.y} r="38" fill="none" stroke="rgba(236,234,228,0.12)" strokeDasharray="2 4" />
      <text
        x={CENTER.x}
        y={CENTER.y + 3.5}
        textAnchor="middle"
        fontFamily="var(--font-geist-mono), monospace"
        fontSize="10"
        letterSpacing="0.08em"
        fill="#ECEAE4"
      >
        ORION
      </text>
    </svg>
  );
}

/** Featured project on a full-width dark band. */
export function Project() {
  const root = useRef<HTMLElement>(null);
  const fig = useRef<HTMLElement>(null);
  useReveal(root);
  useLoopVisibility(fig);

  return (
    <section id="project" ref={root} aria-labelledby="project-title" className="bg-ink py-28 text-paper md:py-44">
      <div className="wrap">
        <SectionHead n="04" label={project.label} heading={project.name} id="project-title" dark />

        <div className="grid grid-cols-12 gap-x-3 md:gap-x-6 gap-y-14">
          <figure ref={fig} className="col-span-12 lg:col-span-6" data-reveal data-anim>
            <div className="rounded-[20px] border border-line-dark bg-ink-2 p-3 md:p-6">
              <NetworkFigure />
            </div>
            <figcaption className="label mt-3 text-muted-dark">Illustration · not live traffic</figcaption>
          </figure>

          <div className="col-span-12 lg:col-span-6 lg:pl-6">
            <div data-reveal data-anim>
              <p className="label text-muted-dark">{project.context}</p>
              <h3 className="font-semiwide mt-4 text-[clamp(1.7rem,2.8vw,2.6rem)] leading-[1.02] font-bold tracking-[-0.03em] text-balance">
                {project.subtitle}
              </h3>
            </div>

            <ul className="mt-10 border-t border-line-dark">
              {project.points.map((p, i) => (
                <li
                  key={p}
                  className="grid grid-cols-[2.25rem_1fr] gap-2 border-b border-line-dark py-4 text-[16px] leading-relaxed md:text-[17px]"
                  data-reveal
                  data-anim
                >
                  <span aria-hidden className="label pt-[5px] text-muted-dark">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-pretty">{p}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10" data-reveal data-anim>
              <p className="label text-muted-dark">Detects</p>
              <ul className="mt-4 grid grid-cols-2 gap-x-3 md:gap-x-6 gap-y-3">
                {project.detects.map((d) => (
                  <li key={d} className="font-semiwide flex items-center gap-3 text-lg font-semibold md:text-xl">
                    <span aria-hidden className="h-2 w-2 shrink-0 rounded-full bg-accent" />
                    {d}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10" data-reveal data-anim>
              <p className="label text-muted-dark">Stack</p>
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="ORION IDS stack">
                {project.stack.map((s) => (
                  <li key={s} className="label rounded-full border border-line-dark px-3 py-1.5 text-paper">
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-12" data-reveal data-anim>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="roll-host label inline-flex h-12 items-center rounded-full bg-paper px-6 text-ink"
              >
                <Roll text={`${project.linkLabel} ↗`} />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
