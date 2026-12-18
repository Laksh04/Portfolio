"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/content";

const fmt = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
  timeZone: site.timeZone,
});

/** Live local time in Noida. Renders a stable placeholder on the server to avoid hydration drift. */
export default function Clock({ suffix = " IST" }: { suffix?: string }) {
  const [now, setNow] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 15_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <time className="clock" suppressHydrationWarning>
      {now ?? "--:--"}
      {suffix}
    </time>
  );
}
