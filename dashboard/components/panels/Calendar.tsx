"use client";

import { Panel } from "../Panel";
import { calendar } from "@/lib/data";

const KIND_COLOR = {
  ok:    "text-[var(--color-ok)]",
  warn:  "text-[var(--color-warn)]",
  alert: "text-[var(--color-alert)] glow",
  info:  "text-[var(--color-accent-bright)]",
  muted: "text-[var(--color-fg-mute)]",
} as const;

export function CalendarPanel() {
  return (
    <Panel title="today · calendar" badge={`${calendar.length} events`} badgeKind="info">
      <ul className="space-y-1.5">
        {calendar.map((e, i) => (
          <li key={i} className="grid grid-cols-[auto_auto_1fr] items-baseline gap-3">
            <span className="tnum text-[var(--color-accent-bright)] text-[0.78rem]">{e.time}</span>
            <span className="text-[var(--color-fg-mute)]">│</span>
            <span className={`${KIND_COLOR[e.kind]} text-[0.82rem]`}>{e.text}</span>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
