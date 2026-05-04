"use client";

type StatCardProps = {
  label: string;
  value: string;
  sub?: string;
  color?: "accent" | "secondary" | "ok" | "muted";
};

const COLOR_MAP: Record<NonNullable<StatCardProps["color"]>, string> = {
  accent:    "text-[var(--color-accent)]",
  secondary: "text-[var(--color-accent-bright)]",
  ok:        "text-[var(--color-ok)]",
  muted:     "text-[var(--color-fg-dim)]",
};

export function StatCard({ label, value, sub, color = "accent" }: StatCardProps) {
  return (
    <div className="panel brackets relative px-4 py-3">
      <span className="br-tr" />
      <span className="br-br" />
      <div className="text-[0.6rem] tracking-[0.22em] uppercase text-[var(--color-fg-dim)] mb-1.5">
        /{label}
      </div>
      <div className={`text-[1.6rem] font-semibold tnum leading-none ${COLOR_MAP[color]}`}>
        {value}
      </div>
      {sub && (
        <div className="text-[0.65rem] text-[var(--color-fg-mute)] mt-1 tracking-[0.08em]">{sub}</div>
      )}
    </div>
  );
}
