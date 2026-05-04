"use client";

import { useEffect, useRef, useState } from "react";

const GLYPHS = "█▓▒░ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%&*<>/-_=+";

function randomGlyph() {
  return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
}

/**
 * Scrambles toward a target string by revealing one character at a time.
 * Each unsettled position cycles through random glyphs every frame.
 *
 * speed: characters per second to settle. Higher = faster reveal.
 */
export function useScramble(target: string, opts?: { speed?: number; trigger?: unknown }) {
  const speed = opts?.speed ?? 40;
  const [output, setOutput] = useState("");
  const frameRef = useRef<number | null>(null);
  const startRef = useRef<number>(0);

  useEffect(() => {
    startRef.current = performance.now();

    const tick = (now: number) => {
      const elapsed = (now - startRef.current) / 1000;
      const settled = Math.min(target.length, Math.floor(elapsed * speed));
      let out = target.slice(0, settled);
      // Add a small "edge" of cycling glyphs after the settled portion.
      const tail = Math.min(target.length - settled, 4);
      for (let i = 0; i < tail; i++) {
        const ch = target[settled + i];
        if (ch === " " || ch === "\n") out += ch;
        else out += randomGlyph();
      }
      setOutput(out);
      if (settled < target.length) {
        frameRef.current = requestAnimationFrame(tick);
      } else {
        setOutput(target);
      }
    };

    frameRef.current = requestAnimationFrame(tick);
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target, speed, opts?.trigger]);

  return output;
}
