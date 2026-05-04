"use client";

import { profile } from "@/lib/data";

export function SystemBar() {
  return (
    <header className="border-b border-[var(--color-line)] sticky top-0 z-30"
      style={{ background: "rgba(0, 8, 20, 0.9)", backdropFilter: "blur(10px)" }}>
      <div className="max-w-[1600px] mx-auto px-6 py-3 flex items-center justify-between text-[0.7rem] tracking-[0.16em] uppercase">
        <div className="flex items-center gap-6">
          <span className="text-[var(--color-accent)] font-bold tracking-[0.22em]">
            MONISH//OS
          </span>
          <span className="text-[var(--color-fg-mute)] hidden sm:inline">
            {profile.kernel}
          </span>
        </div>
        <div className="flex items-center gap-4 sm:gap-6">
          <span className="hidden md:inline text-[var(--color-fg-dim)]">
            uptime <span className="text-[var(--color-fg)] tnum">{profile.uptimeYears}y {profile.uptimeMonths}m</span>
          </span>
          <span className="hidden lg:inline text-[var(--color-fg-dim)]">
            uplink <span className="text-[var(--color-accent)]">claude-opus-4-7</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-ok)]" />
            <span className="text-[var(--color-ok)]">nominal</span>
          </span>
        </div>
      </div>
    </header>
  );
}
