"use client";

import { Panel } from "../Panel";
import { career, type Application } from "@/lib/data";

const STAGES: Application["stage"][] = ["applied", "OA", "phone", "onsite", "offer"];

const STAGE_COLOR: Record<Application["stage"], string> = {
  applied:  "text-[var(--color-fg-dim)]",
  OA:       "text-[var(--color-warn)] glow-orange",
  phone:    "text-[var(--color-accent)] glow-soft",
  onsite:   "text-[var(--color-accent)] glow-soft",
  offer:    "text-[var(--color-ok)] glow-green",
  rejected: "text-[var(--color-fg-mute)] line-through",
};

const STAGE_BAR_COLOR: Record<Application["stage"], string> = {
  applied:  "var(--color-fg-dim)",
  OA:       "var(--color-warn)",
  phone:    "var(--color-accent)",
  onsite:   "var(--color-accent)",
  offer:    "var(--color-ok)",
  rejected: "var(--color-fg-mute)",
};

const STATUS_DOT: Record<Application["status"], string> = {
  ok:    "bg-[var(--color-ok)]",
  warn:  "bg-[var(--color-warn)]",
  alert: "bg-[var(--color-alert)]",
  info:  "bg-[var(--color-accent)]",
  muted: "bg-[var(--color-fg-mute)]",
};

export function CareerPanel() {
  const counts = career.reduce((acc, a) => {
    acc[a.stage] = (acc[a.stage] ?? 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const maxCount = Math.max(...STAGES.map((s) => counts[s] ?? 0), 1);

  return (
    <Panel title="career · pipeline" badge={`${career.length} active`} badgeKind="info">
      {/* Funnel visualization */}
      <div className="grid grid-cols-5 gap-2 mb-4">
        {STAGES.map((stage) => {
          const count = counts[stage] ?? 0;
          const barH = maxCount > 0 ? Math.max((count / maxCount) * 28, count > 0 ? 6 : 2) : 2;
          const color = STAGE_BAR_COLOR[stage];
          return (
            <div key={stage} className="flex flex-col items-center gap-1.5">
              <div
                className="text-[1.3rem] font-semibold tnum leading-none"
                style={{ color: count > 0 ? color : "var(--color-fg-dim)" }}
              >
                {count}
              </div>
              <div className="w-full flex items-end justify-center" style={{ height: 28 }}>
                <div
                  className="w-full max-w-[32px] rounded-none transition-all"
                  style={{
                    height: barH,
                    background: count > 0 ? color : "rgba(255,255,255,0.04)",
                    }}
                />
              </div>
              <div className="text-[0.58rem] tracking-[0.12em] uppercase text-[var(--color-fg-dim)] text-center">
                {stage}
              </div>
            </div>
          );
        })}
      </div>

      <div className="pt-3 border-t border-dashed border-[var(--color-line)]">
        <ul className="space-y-1.5">
          {career.map((a) => (
            <li key={a.company} className="grid grid-cols-[auto_1fr_auto_auto] items-baseline gap-3">
              <span className={`w-1.5 h-1.5 rounded-full ${STATUS_DOT[a.status]} self-center`} />
              <span className="truncate">
                <span className="text-[var(--color-fg)] text-[0.82rem]">{a.company}</span>
                <span className="text-[var(--color-fg-mute)] ml-2 text-[0.73rem]">{a.role}</span>
              </span>
              <span className={`text-[0.68rem] uppercase tracking-[0.12em] ${STAGE_COLOR[a.stage]}`}>
                {a.stage}
              </span>
              <span className="text-[0.68rem] text-[var(--color-fg-dim)] tnum min-w-[5.5em] text-right">
                {a.deadline ?? "—"}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Panel>
  );
}
