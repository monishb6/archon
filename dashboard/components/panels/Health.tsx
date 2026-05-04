"use client";

import { Panel } from "../Panel";
import { Ring } from "../Ring";
import { health } from "@/lib/data";

export function HealthPanel() {
  return (
    <Panel title="health" badge="vitals" badgeKind="ok">
      <div className="flex justify-around mb-4">
        <div className="flex flex-col items-center gap-1.5">
          <Ring
            value={health.sleep.last} max={health.sleep.target} size={70} stroke={6}
            color="var(--color-accent-bright)"
            label={`${health.sleep.last}h`}
            sublabel="sleep"
          />
          <span className="text-[0.63rem] text-[var(--color-fg-mute)] tracking-[0.08em]">
            7d avg {health.sleep.trend7d}h
          </span>
        </div>
        <div className="flex flex-col items-center gap-1.5">
          <Ring
            value={health.workouts.week} max={health.workouts.target} size={70} stroke={6}
            color="var(--color-accent)"
            label={`${health.workouts.week}/${health.workouts.target}`}
            sublabel="workouts"
          />
          <span className="text-[0.63rem] text-[var(--color-fg-mute)] tracking-[0.08em]">
            this week
          </span>
        </div>
      </div>

      <div className="pt-3 border-t border-dashed border-[var(--color-line)]">
        <div className="text-[0.62rem] tracking-[0.2em] uppercase text-[var(--color-fg-dim)] mb-2">
          habits
        </div>
        <ul className="space-y-1.5">
          {health.habits.map((h) => (
            <li key={h.name} className="flex items-center gap-2 text-[0.78rem]">
              <span className={h.doneToday ? "text-[var(--color-ok)] glow-green" : "text-[var(--color-fg-mute)]"}>
                {h.doneToday ? "✓" : "○"}
              </span>
              <span className="text-[var(--color-fg)] flex-1">{h.name}</span>
              <span className="text-[var(--color-fg-mute)] text-[0.68rem]">{h.target}</span>
              <span className="tnum text-[var(--color-fg-dim)] text-[0.7rem] min-w-[2.5em] text-right">
                {h.streak}d
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Panel>
  );
}
