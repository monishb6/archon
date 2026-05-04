"use client";

import { ReactNode } from "react";

type Props = {
  title: string;
  badge?: string;
  badgeKind?: "ok" | "warn" | "alert" | "info" | "muted";
  children: ReactNode;
  className?: string;
};

const BADGE_CLASS: Record<NonNullable<Props["badgeKind"]>, string> = {
  ok:    "text-[var(--color-ok)]",
  warn:  "text-[var(--color-accent)]",
  alert: "text-[var(--color-alert)]",
  info:  "text-[var(--color-fg-dim)]",
  muted: "text-[var(--color-fg-mute)]",
};

export function Panel({ title, badge, badgeKind = "info", children, className = "" }: Props) {
  return (
    <section className={`panel brackets relative px-5 py-4 ${className}`}>
      <span className="br-tr" />
      <span className="br-br" />
      <header className="flex items-baseline justify-between mb-3 pb-2 border-b border-[var(--color-line)]">
        <h2 className="text-[0.72rem] tracking-[0.2em] uppercase text-[var(--color-accent)] font-semibold">
          /{title}
        </h2>
        {badge && (
          <span className={`text-[0.65rem] tracking-[0.18em] uppercase ${BADGE_CLASS[badgeKind]}`}>
            {badge}
          </span>
        )}
      </header>
      <div className="text-[0.85rem] leading-[1.55]">{children}</div>
    </section>
  );
}
