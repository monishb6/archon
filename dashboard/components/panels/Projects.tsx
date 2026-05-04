"use client";

import { Panel } from "../Panel";
import { projects } from "@/lib/data";

const STATUS_COLOR = {
  ok:    { text: "text-[var(--color-ok)] glow-green",         bar: "var(--color-ok)" },
  warn:  { text: "text-[var(--color-warn)] glow-orange",      bar: "var(--color-warn)" },
  alert: { text: "text-[var(--color-alert)] glow-orange",     bar: "var(--color-alert)" },
  info:  { text: "text-[var(--color-accent)] glow-soft", bar: "var(--color-accent)" },
  muted: { text: "text-[var(--color-fg-mute)]",               bar: "var(--color-fg-mute)" },
} as const;

export function ProjectsPanel() {
  return (
    <Panel title="projects" badge={`${projects.length} repos`} badgeKind="info">
      <ul className="space-y-3.5">
        {projects.map((p) => {
          const sc = STATUS_COLOR[p.status];
          const pct = Math.round(p.progress * 100);
          return (
            <li key={p.name}>
              <div className="flex items-baseline justify-between mb-1">
                <span className={`${sc.text} text-[0.82rem] font-medium`}>~/{p.name}</span>
                <span className="text-[var(--color-fg-mute)] text-[0.66rem] tnum">{pct}%</span>
              </div>
              <div className="w-full h-[3px] bg-[rgba(255,255,255,0.05)]">
                <div
                  className="h-full"
                  style={{
                    width: `${pct}%`,
                    background: sc.bar,
                  }}
                />
              </div>
              <div className="flex justify-between mt-1">
                <span className="text-[var(--color-fg-dim)] text-[0.72rem] truncate">{p.blurb}</span>
                <span className="text-[var(--color-fg-mute)] text-[0.66rem] truncate ml-2 shrink-0">
                  {p.lastCommit}
                </span>
              </div>
            </li>
          );
        })}
      </ul>
    </Panel>
  );
}
