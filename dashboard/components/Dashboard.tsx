"use client";

import React from "react";
import { SystemBar } from "./SystemBar";
import { AcademicPanel } from "./panels/Academic";
import { CareerPanel } from "./panels/Career";
import { StartupPanel } from "./panels/Startup";
import { ProjectsPanel } from "./panels/Projects";
import { HealthPanel } from "./panels/Health";
import { CalendarPanel } from "./panels/Calendar";
import { AlertsPanel } from "./panels/Alerts";
import { Assistant } from "./Assistant";
import { StatCard } from "./StatCard";
import { career, health, finance } from "@/lib/data";

function stagger(i: number) {
  return { animationDelay: `${i * 55}ms` } as React.CSSProperties;
}

export function Dashboard() {
  const activeApps = career.filter((a) => a.stage !== "rejected").length;

  return (
    <div className="min-h-screen flex flex-col">
      <SystemBar />

      <main className="flex-1 max-w-[1600px] w-full mx-auto px-4 sm:px-6 py-5">
        <div className="grid grid-cols-12 gap-4">

          {/* Left rail — life state */}
          <div className="col-span-12 lg:col-span-7 flex flex-col gap-4">

            {/* Stat cards row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 panel-in" style={stagger(0)}>
              <StatCard label="pipeline" value={String(activeApps)} sub="active apps" color="accent" />
              <StatCard label="gpa" value="3.86" sub="cumulative" color="accent" />
              <StatCard label="sleep" value={`${health.sleep.last}h`} sub={`7d avg ${health.sleep.trend7d}h`} color="secondary" />
              <StatCard label="runway" value={`${finance.runway}mo`} sub={`$${(finance.net / 1000).toFixed(0)}k net`} color="ok" />
            </div>

            {/* Panel grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2 panel-in" style={stagger(1)}>
                <CareerPanel />
              </div>
              <div className="panel-in" style={stagger(2)}>
                <AcademicPanel />
              </div>
              <div className="panel-in" style={stagger(3)}>
                <HealthPanel />
              </div>
              <div className="panel-in" style={stagger(4)}>
                <StartupPanel />
              </div>
              <div className="panel-in" style={stagger(5)}>
                <ProjectsPanel />
              </div>
              <div className="panel-in" style={stagger(6)}>
                <AlertsPanel />
              </div>
              <div className="panel-in" style={stagger(7)}>
                <CalendarPanel />
              </div>
            </div>
          </div>

          {/* Right rail — assistant */}
          <div className="col-span-12 lg:col-span-5 panel-in" style={stagger(1)}>
            <div className="lg:sticky lg:top-[60px] lg:h-[calc(100vh-80px)]">
              <Assistant />
            </div>
          </div>
        </div>

        <footer className="mt-6 pb-4 text-[0.65rem] tracking-[0.18em] uppercase text-[var(--color-fg-mute)] flex flex-wrap gap-x-6 gap-y-1 justify-between">
          <span>monish-os v2.4.1 · build 2026.04.25</span>
          <span>kernel handoff · stable · 540 lines indexed</span>
          <span className="text-[var(--color-accent-dim)]">esc to clear · / to focus assistant</span>
        </footer>
      </main>
    </div>
  );
}
