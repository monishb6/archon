"use client";

import { useEffect, useState } from "react";
import { useScramble } from "@/lib/scramble";

type LineKind = "ok" | "loading" | "alert" | "info";

type Line = {
  kind: LineKind;
  text: string;
  delay: number; // ms before this line appears
};

const LINES: Line[] = [
  { kind: "ok",      text: "POST · cpu=apple-silicon · mem=16gb · uplink=anthropic",            delay: 200 },
  { kind: "ok",      text: "loading kernel · monish-os v2.4.1",                                 delay: 380 },
  { kind: "loading", text: "mounting /life · academic · career · health · finance · projects",  delay: 560 },
  { kind: "ok",      text: "context loaded · 540 lines · 24,599 chars",                          delay: 740 },
  { kind: "ok",      text: "syncing UMD calendar · 3 active courses · 2026-05-15 end",           delay: 920 },
  { kind: "ok",      text: "socart · 142 users · $2.8k mrr · +18% mom · socart.app",             delay: 1100 },
  { kind: "ok",      text: "internship pipeline · 5 apps · 1 OA · 1 phone · 1 onsite",           delay: 1280 },
  { kind: "alert",   text: "1 critical alert · capital one OA expires 23:59 today",              delay: 1460 },
  { kind: "ok",      text: "all systems nominal · welcome back, monish",                         delay: 1640 },
];

// Pause briefly on the prompt so the user actually sees the finished boot
// screen before the dashboard takes over.
const PROMPT_DELAY = 1900;
const HANDOFF_DELAY = 3400;

const KIND_PREFIX: Record<LineKind, { tag: string; color: string }> = {
  ok:      { tag: "[OK]", color: "text-[var(--color-ok)]" },
  loading: { tag: "[..]", color: "text-[var(--color-fg-dim)]" },
  alert:   { tag: "[!!]", color: "text-[var(--color-alert)]" },
  info:    { tag: "[i ]", color: "text-[var(--color-fg-dim)]" },
};

function BootLine({ line, visibleAt }: { line: Line; visibleAt: number }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), visibleAt);
    return () => clearTimeout(t);
  }, [visibleAt]);

  const scrambled = useScramble(line.text, { speed: 220, trigger: visible });
  if (!visible) return <div className="h-[1.6em]" aria-hidden />;

  const meta = KIND_PREFIX[line.kind];
  return (
    <div className="boot-line whitespace-pre">
      <span className={`${meta.color} glow`}>{meta.tag}</span>
      <span className="text-[var(--color-fg-mute)]"> </span>
      <span className={line.kind === "alert" ? "text-[var(--color-alert)]" : "text-[var(--color-fg)]"}>
        {scrambled}
      </span>
    </div>
  );
}

export default function BootSequence({ onComplete }: { onComplete: () => void }) {
  const [showPrompt, setShowPrompt] = useState(false);

  useEffect(() => {
    const p = setTimeout(() => setShowPrompt(true), PROMPT_DELAY);
    const h = setTimeout(onComplete, HANDOFF_DELAY);
    return () => {
      clearTimeout(p);
      clearTimeout(h);
    };
  }, [onComplete]);

  const titleScrambled = useScramble("M O N I S H   / /   O S", { speed: 18 });

  return (
    <main className="min-h-screen px-6 sm:px-12 py-12 sm:py-20 flex flex-col">
      <div className="max-w-4xl mx-auto w-full">
        <h1 className="text-3xl sm:text-5xl font-bold tracking-[0.18em] text-[var(--color-accent)] mb-10 sm:mb-14">
          {titleScrambled}
        </h1>
        <div className="text-sm sm:text-base leading-[1.7]">
          {LINES.map((line, i) => (
            <BootLine key={i} line={line} visibleAt={line.delay} />
          ))}
          {showPrompt && (
            <div className="boot-line mt-4 text-[var(--color-accent)]">
              <span>kernel&gt; </span>
              <span className="cursor" />
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
