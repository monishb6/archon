"use client";

import { useEffect, useState } from "react";
import BootSequence from "@/components/BootSequence";
import { Dashboard } from "@/components/Dashboard";

export default function Home() {
  const [booted, setBooted] = useState(false);
  const [skipBoot, setSkipBoot] = useState(false);

  // ?skip=1 jumps straight to the dashboard for dev iteration.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    if (params.get("skip") === "1") setSkipBoot(true);
  }, []);

  // Any keypress or click during boot skips the rest.
  useEffect(() => {
    if (booted || skipBoot) return;
    const handler = () => setSkipBoot(true);
    window.addEventListener("keydown", handler);
    window.addEventListener("click", handler);
    return () => {
      window.removeEventListener("keydown", handler);
      window.removeEventListener("click", handler);
    };
  }, [booted, skipBoot]);

  if (!booted && !skipBoot) {
    return <BootSequence onComplete={() => setBooted(true)} />;
  }

  return <Dashboard />;
}
