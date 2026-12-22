"use client";

import { useSyncExternalStore } from "react";
import { ClockIcon } from "./icons";

// Hours from docs/business-brief.md: daily, 9 AM to 9:30 PM, Asia/Karachi.
const OPENS = 9 * 60;
const CLOSES = 21 * 60 + 30;

type State = "unknown" | "open" | "closed";

function karachiMinutes(): number {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Karachi",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? 0);
  return get("hour") * 60 + get("minute");
}

function snapshot(): State {
  const m = karachiMinutes();
  return m >= OPENS && m < CLOSES ? "open" : "closed";
}

function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 60_000);
  return () => window.clearInterval(id);
}

// Server and first paint show the plain hours; the browser then swaps in
// "Open now" or "Closed now" using the Karachi clock.
export function OpenNow({
  base,
  open,
  closed,
  className,
}: {
  base: string;
  open: string;
  closed: string;
  className?: string;
}) {
  const state = useSyncExternalStore<State>(subscribe, snapshot, () => "unknown");
  const text = state === "open" ? open : state === "closed" ? closed : base;
  const dot =
    state === "open" ? "bg-success" : state === "closed" ? "bg-warning" : "bg-muted";
  return (
    <p className={`flex items-center gap-3 ${className ?? ""}`}>
      <ClockIcon className="shrink-0 text-accent" />
      <span className="flex items-center gap-2">
        <span aria-hidden="true" className={`inline-block size-2.5 shrink-0 rounded-full ${dot}`} />
        <span>{text}</span>
      </span>
    </p>
  );
}
