"use client";

import { useEffect, useRef, useState } from "react";

type Msg = { role: "user" | "assistant"; content: string };

const KICKOFF_LINES = [
  "[OK] kernel handoff complete · context=540 lines · ttl=session",
  "[i ] hello, monish. ask me anything — calendar, courses, code, careers.",
  "[i ] try: what should I focus on today?",
];

const SUGGESTIONS = [
  "what should I focus on today?",
  "summarize my career pipeline.",
  "what's my biggest risk this week?",
  "help me prep the capital one OA.",
];

export function Assistant() {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [streamBuf, setStreamBuf] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Autoscroll on new content
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
  }, [messages, streamBuf]);

  // Focus on mount, but don't scroll the dashboard.
  useEffect(() => {
    inputRef.current?.focus({ preventScroll: true });
  }, []);

  // Keyboard shortcut: "/" focuses the assistant input from anywhere.
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key !== "/") return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) return;
      e.preventDefault();
      inputRef.current?.focus({ preventScroll: true });
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  async function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || streaming) return;

    const next: Msg[] = [...messages, { role: "user", content: trimmed }];
    setMessages(next);
    setInput("");
    setStreaming(true);
    setStreamBuf("");

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });

      if (!res.ok || !res.body) {
        const errText = await res.text().catch(() => "unknown error");
        setMessages((m) => [
          ...m,
          { role: "assistant", content: `[!!] ${errText}` },
        ]);
        setStreaming(false);
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let acc = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        acc += chunk;
        setStreamBuf(acc);
      }
      setMessages((m) => [...m, { role: "assistant", content: acc }]);
      setStreamBuf("");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "network error";
      setMessages((m) => [...m, { role: "assistant", content: `[!!] ${msg}` }]);
    } finally {
      setStreaming(false);
      // Refocus on next tick
      setTimeout(() => inputRef.current?.focus(), 0);
    }
  }

  return (
    <section className="panel brackets relative h-[640px] lg:h-full flex flex-col">
      <span className="br-tr" />
      <span className="br-br" />
      <header className="flex items-center justify-between px-4 py-2 border-b border-[var(--color-line)] bg-[rgba(8,12,14,0.4)]">
        <div className="flex items-center gap-2 text-[0.72rem] tracking-[0.2em] uppercase text-[var(--color-accent)]">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]" />
          /assistant
        </div>
        <div className="text-[0.62rem] tracking-[0.16em] uppercase text-[var(--color-fg-mute)]">
          claude · opus 4.7 · streaming
        </div>
      </header>

      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-3 text-[0.86rem] leading-[1.55] space-y-2">
        {KICKOFF_LINES.map((l, i) => (
          <KernelLine key={i} text={l} />
        ))}

        {messages.map((m, i) => (
          <Bubble key={i} msg={m} />
        ))}

        {streaming && (
          <div>
            <Prefix role="assistant" />
            <span className="text-[var(--color-fg)] whitespace-pre-wrap">{streamBuf}</span>
            <span className="stream-cursor" />
          </div>
        )}

        {messages.length === 0 && !streaming && (
          <div className="pt-2">
            <div className="text-[0.66rem] tracking-[0.18em] uppercase text-[var(--color-fg-dim)] mb-1.5">
              suggestions
            </div>
            <div className="flex flex-wrap gap-1.5">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="text-left text-[0.74rem] px-2 py-1 border border-[var(--color-line)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] text-[var(--color-fg-dim)] transition-colors"
                >
                  &gt; {s}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="border-t border-[var(--color-line)] px-4 py-2.5 bg-[rgba(8,12,14,0.5)] flex items-center gap-2"
      >
        <span className="text-[var(--color-accent)] text-[0.86rem] select-none shrink-0">kernel&gt;</span>
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={streaming}
          placeholder={streaming ? "processing..." : "ask anything..."}
          className="flex-1 bg-transparent outline-none text-[var(--color-fg)] text-[0.86rem] placeholder:text-[var(--color-fg-mute)] disabled:opacity-50"
          autoComplete="off"
          spellCheck={false}
        />
      </form>
    </section>
  );
}

function Prefix({ role }: { role: "user" | "assistant" }) {
  if (role === "user") {
    return <span className="text-[var(--color-accent)] mr-2">monish&gt;</span>;
  }
  return <span className="text-[var(--color-ok)] mr-2">kernel&gt;</span>;
}

function Bubble({ msg }: { msg: Msg }) {
  return (
    <div className="whitespace-pre-wrap">
      <Prefix role={msg.role} />
      <span className={msg.role === "user" ? "text-[var(--color-fg)]" : "text-[var(--color-fg)]"}>
        {msg.content}
      </span>
    </div>
  );
}

function KernelLine({ text }: { text: string }) {
  // Split [TAG] prefix from rest, color the tag.
  const m = text.match(/^\[(.+?)\]\s*(.*)$/);
  if (!m) return <div>{text}</div>;
  const [, tag, rest] = m;
  const cls = tag === "OK" ? "text-[var(--color-ok)]" : tag === "!!" ? "text-[var(--color-alert)]" : "text-[var(--color-fg-dim)]";
  return (
    <div>
      <span className={`${cls} glow`}>[{tag}]</span>
      <span className="text-[var(--color-fg-dim)]"> {rest}</span>
    </div>
  );
}
