"use client";

import { Panel } from "../Panel";
import { Ring } from "../Ring";
import { academic } from "@/lib/data";

const TREND: Record<"up" | "down" | "flat", { glyph: string; cls: string }> = {
  up:   { glyph: "▲", cls: "text-[var(--color-ok)]" },
  down: { glyph: "▼", cls: "text-[var(--color-alert)] glow-orange" },
  flat: { glyph: "─", cls: "text-[var(--color-fg-dim)]" },
};

export function AcademicPanel() {
  const gpa = 3.86;
  return (
    <Panel title="academic" badge="UMD · CS/MATH" badgeKind="info">
      <div className="flex gap-4 items-center mb-4">
        <Ring
          value={gpa} max={4.0} size={74} stroke={6}
          color="var(--color-accent)"
          label={String(gpa)}
          sublabel="gpa"
        />
        <ul className="flex-1 space-y-2">
          {academic.map((c) => {
            const t = TREND[c.trend];
            const pct = Math.round(c.grade * 100);
            return (
              <li key={c.code}>
                <div className="flex items-baseline gap-2 mb-0.5">
                  <span className={`text-[0.65rem] ${t.cls}`}>{t.glyph}</span>
                  <span className="text-[var(--color-accent)] text-[0.7rem] tnum">{c.code}</span>
                  <span className="text-[var(--color-fg)] flex-1 truncate text-[0.76rem]">{c.name}</span>
                  <span className="text-[var(--color-fg)] tnum text-[0.78rem]">{pct}%</span>
                </div>
                <div className="w-full h-[2px] bg-[rgba(255,255,255,0.05)]">
                  <div
                    className="h-full"
                    style={{
                      width: `${pct}%`,
                      background: "var(--color-accent)",
                    }}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="pt-3 border-t border-dashed border-[var(--color-line)] space-y-0.5 text-[0.7rem] text-[var(--color-fg-dim)]">
        {academic.map((c) => (
          <div key={c.code} className="flex gap-2">
            <span className="text-[var(--color-fg-dim)]">//</span>
            <span className="text-[var(--color-fg-mute)] shrink-0">{c.code}</span>
            <span className="truncate">{c.next}</span>
          </div>
        ))}
      </div>
    </Panel>
  );
}
