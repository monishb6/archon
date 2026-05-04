"use client";

import { Panel } from "../Panel";
import { alerts, finance } from "@/lib/data";

const ALERT_TAG = {
  ok:    { tag: "[OK]", cls: "text-[var(--color-ok)]" },
  warn:  { tag: "[!.]", cls: "text-[var(--color-warn)]" },
  alert: { tag: "[!!]", cls: "text-[var(--color-alert)] glow" },
  info:  { tag: "[i ]", cls: "text-[var(--color-accent-bright)]" },
  muted: { tag: "[··]", cls: "text-[var(--color-fg-mute)]" },
} as const;

export function AlertsPanel() {
  return (
    <Panel title="alerts" badge={`${alerts.length} active`} badgeKind="alert">
      <ul className="space-y-1 text-[0.82rem]">
        {alerts.map((a, i) => {
          const t = ALERT_TAG[a.kind];
          return (
            <li key={i} className="flex gap-2">
              <span className={`${t.cls} font-medium`}>{t.tag}</span>
              <span className={a.kind === "alert" ? "text-[var(--color-alert)]" : "text-[var(--color-fg)]"}>
                {a.text}
              </span>
            </li>
          );
        })}
      </ul>
      <div className="mt-3 pt-3 border-t border-dashed border-[var(--color-line)] grid grid-cols-3 gap-2 text-[0.7rem]">
        <div>
          <div className="tracking-[0.16em] uppercase text-[var(--color-fg-dim)]">net</div>
          <div className="tnum text-[var(--color-ok)] glow">${finance.net.toLocaleString()}</div>
        </div>
        <div>
          <div className="tracking-[0.16em] uppercase text-[var(--color-fg-dim)]">burn/mo</div>
          <div className="tnum text-[var(--color-fg)]">${finance.monthlyBurn.toLocaleString()}</div>
        </div>
        <div>
          <div className="tracking-[0.16em] uppercase text-[var(--color-fg-dim)]">runway</div>
          <div className="tnum text-[var(--color-accent-bright)] glow">{finance.runway} mo</div>
        </div>
      </div>
    </Panel>
  );
}
