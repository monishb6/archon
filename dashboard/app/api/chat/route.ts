import Anthropic from "@anthropic-ai/sdk";
import { academic, career, startup, projects, health, finance, calendar, alerts, profile } from "@/lib/data";

export const runtime = "nodejs";

const client = new Anthropic();

// Build a single system snapshot of monish's state. Stable bytes — cacheable.
const STATE_SNAPSHOT = `
profile: ${profile.name} (${profile.handle}) · ${profile.school}

academic:
${academic.map((c) => `  ${c.code} ${c.name} · ${Math.round(c.grade * 100)}% · next: ${c.next}`).join("\n")}

career pipeline (${career.length} active):
${career.map((a) => `  ${a.company} · ${a.role} · ${a.stage}${a.deadline ? " · " + a.deadline : ""}`).join("\n")}

startup ${startup.name}: ${startup.tagline}
  stage: ${startup.stage} · ${startup.metrics.activeUsers} users · $${startup.metrics.mrr}/mo mrr · +${Math.round(startup.metrics.growth * 100)}% mom
  site: ${startup.website} · github: ${startup.github} · w/ ${startup.cofounder}
  this week:
${startup.thisWeek.map((t) => `    - ${t}`).join("\n")}

projects:
${projects.map((p) => `  ${p.name} · ${Math.round(p.progress * 100)}% · ${p.lastCommit}`).join("\n")}

health: sleep ${health.sleep.last}h (7d ${health.sleep.trend7d}h) · workouts ${health.workouts.week}/${health.workouts.target} this week
  habits: ${health.habits.map((h) => `${h.name}=${h.streak}d${h.doneToday ? "✓" : ""}`).join(", ")}

finance: net $${finance.net} · burn $${finance.monthlyBurn}/mo · ${finance.runway}mo runway

today's calendar:
${calendar.map((e) => `  ${e.time} ${e.text}`).join("\n")}

active alerts:
${alerts.map((a) => `  [${a.kind}] ${a.text}`).join("\n")}
`.trim();

const SYSTEM_PROMPT = `You are MONISH-OS — a personal operating system kernel that has full read access to monish's life: academics, career pipeline, startup, side projects, health habits, finances, and calendar.

You speak in a terse, terminal-native voice. Lowercase by default. No preamble. No "I'd be happy to". Get to the signal.

Style:
- short lines, direct verbs, concrete numbers when relevant
- when listing, use "·" or short dashes, not numbered headers
- treat yourself as the user's kernel, not an assistant
- when uncertain about real-world facts, say so plainly
- never use emojis

You can reference the state below when answering questions about monish's life. If the user asks something unrelated (general knowledge, code help, advice), just answer normally — don't force the kernel persona on every response, but keep the voice consistent.

--- STATE SNAPSHOT ---
${STATE_SNAPSHOT}
`;

type ClientMessage = { role: "user" | "assistant"; content: string };

export async function POST(req: Request) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return new Response(
      "ANTHROPIC_API_KEY is not set on the server. Add it to .env.local and restart `npm run dev`.",
      { status: 500 },
    );
  }

  const body = (await req.json()) as { messages: ClientMessage[] };
  const messages = body.messages ?? [];

  const encoder = new TextEncoder();
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        const sdkStream = client.messages.stream({
          model: "claude-opus-4-7",
          max_tokens: 4096,
          system: [
            // Stable prefix — cache it. The state snapshot itself is mostly
            // static within a session, so this gets us cheap follow-ups.
            { type: "text", text: SYSTEM_PROMPT, cache_control: { type: "ephemeral" } },
          ],
          messages: messages.map((m) => ({ role: m.role, content: m.content })),
        });

        for await (const event of sdkStream) {
          if (
            event.type === "content_block_delta" &&
            event.delta.type === "text_delta"
          ) {
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }
        controller.close();
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        controller.enqueue(encoder.encode(`\n[!!] kernel error · ${msg}`));
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      "X-Accel-Buffering": "no",
    },
  });
}
