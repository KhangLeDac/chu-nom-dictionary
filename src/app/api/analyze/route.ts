import Anthropic from "@anthropic-ai/sdk";
import { z } from "zod";
import { buildSystemPrompt } from "@/lib/prompts";
import { analyzeRequestSchema, dictionaryEntrySchema } from "@/types/dictionary";

const MODEL = "claude-sonnet-4-5"; // per CLAUDE.md
const TOOL = "record_entry";

// ANTHROPIC_API_KEY is read from the environment here, server-side only.
const client = new Anthropic();
const inputSchema = z.toJSONSchema(dictionaryEntrySchema) as Anthropic.Tool.InputSchema;

// shortcut: per-process memory, resets on restart and is not shared across
// serverless instances; swap for a shared store before real public traffic.
const hits = new Map<string, number[]>();
const LIMIT = 10;
const WINDOW_MS = 60_000;

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > LIMIT;
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "local";
  if (rateLimited(ip)) {
    return Response.json({ error: "Too many requests. Try again in a minute." }, { status: 429 });
  }

  const body = analyzeRequestSchema.safeParse(await request.json().catch(() => null));
  if (!body.success) {
    return Response.json({ error: "Send { query: 1-100 characters, targetLang?: 'en' | 'de' }." }, { status: 400 });
  }
  const { query, targetLang } = body.data;

  try {
    const msg = await client.messages.create({
      model: MODEL,
      max_tokens: 4096,
      system: buildSystemPrompt(targetLang),
      tools: [{ name: TOOL, description: "Record the dictionary entry.", input_schema: inputSchema }],
      tool_choice: { type: "tool", name: TOOL },
      messages: [{ role: "user", content: query }],
    });
    const call = msg.content.find((b) => b.type === "tool_use");
    // Tool use fixes the shape but not the values, so validate before sending.
    const entry = dictionaryEntrySchema.safeParse(call?.input);
    if (!entry.success) {
      return Response.json({ error: "The model returned an invalid entry. Try again." }, { status: 502 });
    }
    return Response.json(entry.data);
  } catch (e) {
    console.error("analyze failed", e);
    return Response.json({ error: "Analysis failed. Try again." }, { status: 502 });
  }
}
