import Anthropic from "@anthropic-ai/sdk";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import type * as z from "zod";

export const MODEL = "claude-opus-5-5";
// USD per token for MODEL. A fallback model is billed at its own rates, so a
// cost for a call it served is approximate (flagged in the report).
const PRICE = { input: 4 / 1e6, output: 20 / 1e6 };

export const EFFORTS = ["low", "medium", "high", "xhigh", "max"] as const;
export type Effort = (typeof EFFORTS)[number];

export interface CallMeta {
  servedBy: string;
  fallbackUsed: boolean;
  stopReason: string | null;
  inputTokens: number;
  outputTokens: number;
  costUsd: number;
  durationMs: number;
}

export class CallFailed extends Error {
  constructor(
    message: string,
    readonly meta?: CallMeta,
    readonly rawText?: string,
  ) {
    super(message);
  }
}

export interface StructuredRequest<S extends z.ZodType> {
  system: string;
  user: string;
  schema: S;
  effort: Effort;
}

/**
 * One Messages API call with no tools, its answer constrained to `schema`.
 * Refusals fall back server-side (a security review can trip the cyber
 * classifier); which model served the answer is reported, since a fallback
 * changes what is being measured.
 */
export async function structuredCall<S extends z.ZodType>(
  client: Anthropic,
  req: StructuredRequest<S>,
): Promise<{ output: z.infer<S>; meta: CallMeta; rawText: string }> {
  const started = Date.now();
  const stream = client.beta.messages.stream({
    model: MODEL,
    max_tokens: 64000,
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    thinking: { type: "adaptive" },
    output_config: { effort: req.effort, format: zodOutputFormat(req.schema) },
    system: req.system,
    messages: [{ role: "user", content: req.user }],
  });
  const message = await stream.finalMessage();

  const fallbackUsed = (message.usage.iterations ?? []).some((it) => it.type === "fallback_message");
  const meta: CallMeta = {
    servedBy: message.model,
    fallbackUsed,
    stopReason: message.stop_reason,
    inputTokens: message.usage.input_tokens,
    outputTokens: message.usage.output_tokens,
    costUsd: message.usage.input_tokens * PRICE.input + message.usage.output_tokens * PRICE.output,
    durationMs: Date.now() - started,
  };
  const rawText = message.content.flatMap((b) => (b.type === "text" ? [b.text] : [])).join("");

  if (message.stop_reason === "refusal") {
    const category = message.stop_details?.category ?? "no category";
    throw new CallFailed(`refused by every model in the fallback chain (${category})`, meta, rawText);
  }
  if (message.stop_reason === "max_tokens") {
    throw new CallFailed("hit max_tokens before finishing", meta, rawText);
  }

  let json: unknown;
  try {
    json = JSON.parse(rawText);
  } catch {
    throw new CallFailed("answer is not valid JSON", meta, rawText);
  }
  const parsed = req.schema.safeParse(json);
  if (!parsed.success) {
    throw new CallFailed(`answer does not match the schema: ${parsed.error.message}`, meta, rawText);
  }
  return { output: parsed.data, meta, rawText };
}
