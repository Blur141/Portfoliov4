"use client";

import { useEffect, useState } from "react";
import { site } from "@/data/content";

/** Live local time in Dubai (client-only to avoid a hydration mismatch). */
export function Clock({ className = "" }: { className?: string }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: site.timeZone,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 15000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className={`tabular-nums ${className}`}>
      <time suppressHydrationWarning>{time ?? "--:--"}</time> {site.timeZoneLabel}
    </span>
  );
}
