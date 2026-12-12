"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";

/** Ticking local time in Fort Wayne. Rendered client-side only to avoid hydration mismatch. */
export function LocalTime({ className }: { className?: string }) {
  const [parts, setParts] = useState<{ h: string; m: string; ap: string } | null>(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
      timeZone: site.timezone,
    });
    const tick = () => {
      const p = fmt.formatToParts(new Date());
      setParts({
        h: p.find((x) => x.type === "hour")?.value ?? "",
        m: p.find((x) => x.type === "minute")?.value ?? "",
        ap: p.find((x) => x.type === "dayPeriod")?.value ?? "",
      });
    };
    tick();
    const id = window.setInterval(tick, 10_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className={className} suppressHydrationWarning>
      {site.city}{" "}
      <span className="tabular-nums text-foreground">
        {parts ? (
          <>
            {parts.h}
            <span className="colon-blink">:</span>
            {parts.m} {parts.ap}
          </>
        ) : (
          "--:--"
        )}
      </span>
    </span>
  );
}
