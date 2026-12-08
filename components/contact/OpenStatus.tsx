"use client";

import { useSyncExternalStore } from "react";

type State = "open" | "today" | "tomorrow" | "sunday";

/** Opening state in Béjaïa time: Sunday to Thursday, 8:00 to 17:00. */
function compute(): State {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Algiers",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  const minutes = Number(get("hour")) * 60 + Number(get("minute"));
  const workday = day >= 0 && day <= 4;
  if (workday && minutes >= 480 && minutes < 1020) return "open";
  if (workday && minutes < 480) return "today";
  // After closing: Sunday to Wednesday and Saturday reopen tomorrow; Thursday evening and Friday wait for Sunday.
  if (day >= 0 && day <= 3) return "tomorrow";
  if (day === 6) return "tomorrow";
  return "sunday";
}

function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 60_000);
  return () => window.clearInterval(id);
}

/** Renders nothing on the server, then the live state; the line keeps its height so nothing jumps. */
export function OpenStatus({ labels }: { labels: Record<State, string> }) {
  const state = useSyncExternalStore<State | null>(subscribe, compute, () => null);
  return (
    <p className="ct-status" data-state={state ?? undefined} aria-live="polite">
      {state ? (
        <>
          <span className="ct-dot" aria-hidden="true" />
          {labels[state]}
        </>
      ) : null}
    </p>
  );
}
