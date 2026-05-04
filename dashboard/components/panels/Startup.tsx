"use client";

import { Panel } from "../Panel";
import { startup } from "@/lib/data";

export function StartupPanel() {
  return (
    <Panel title="startup" badge={startup.stage} badgeKind="warn">
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="text-[var(--color-secondary)] glow-orange font-semibold text-[1.05rem] tracking-[0.05em]">
            {startup.name}
          </div>
          <div className="text-[var(--color-fg-dim)] text-[0.73rem] mt-0.5">{startup.tagline}</div>
        </div>
        <div className="text-right text-[0.65rem] space-y-1 shrink-0 ml-3">
          <div>
            <a
              href={`https://${startup.website}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--color-accent)] glow-soft hover:text-[var(--color-secondary)] transition-colors"
            >
              ↗ {startup.website}
            </a>
          </div>
          <div className="text-[var(--color-fg-mute)]">w/ {startup.cofounder}</div>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-3 gap-2 mb-3">
        <div className="border border-[var(--color-line)] px-2 py-2 text-center">
          <div className="text-[1.15rem] font-semibold tnum text-[var(--color-secondary)] glow-orange leading-none">
            {startup.metrics.activeUsers}
          </div>
          <div className="text-[0.58rem] tracking-[0.16em] uppercase text-[var(--color-fg-dim)] mt-1">users</div>
        </div>
        <div className="border border-[var(--color-line)] px-2 py-2 text-center">
          <div className="text-[1.15rem] font-semibold tnum text-[var(--color-accent)] glow-soft leading-none">
            ${(startup.metrics.mrr / 1000).toFixed(1)}k
          </div>
          <div className="text-[0.58rem] tracking-[0.16em] uppercase text-[var(--color-fg-dim)] mt-1">mrr</div>
        </div>
        <div className="border border-[var(--color-line)] px-2 py-2 text-center">
          <div className="text-[1.15rem] font-semibold tnum text-[var(--color-ok)] glow-green leading-none">
            +{Math.round(startup.metrics.growth * 100)}%
          </div>
          <div className="text-[0.58rem] tracking-[0.16em] uppercase text-[var(--color-fg-dim)] mt-1">mom</div>
        </div>
      </div>

      {/* This week */}
      <div className="pt-3 border-t border-dashed border-[var(--color-line)]">
        <div className="text-[0.62rem] tracking-[0.2em] uppercase text-[var(--color-fg-dim)] mb-1.5">
          this week
        </div>
        <ul className="space-y-1 text-[0.78rem]">
          {startup.thisWeek.map((t, i) => (
            <li key={i} className="flex gap-2">
              <span className="text-[var(--color-fg-dim)] tnum shrink-0">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-[var(--color-fg)]">{t}</span>
            </li>
          ))}
        </ul>
        <div className="mt-2 text-[0.63rem] text-[var(--color-fg-mute)]">
          <a
            href={`https://${startup.github}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--color-accent)] transition-colors"
          >
            ↗ {startup.github}
          </a>
          <span className="mx-1.5 text-[var(--color-fg-mute)]">·</span>
          <span>{startup.codebase}</span>
        </div>
      </div>
    </Panel>
  );
}
