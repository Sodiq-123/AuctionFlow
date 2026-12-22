// Limits for the app's public routes. Caddy caps bodies too, but the app
// shouldn't depend on what sits in front of it.

/**
 * The request's body, or null if it's longer than `maxBytes`. Stops reading at
 * the limit, so an endless upload can't fill the server's memory.
 */
export async function readBody(request: Request, maxBytes: number): Promise<Uint8Array<ArrayBuffer> | null> {
  if (Number(request.headers.get("content-length") ?? 0) > maxBytes) return null;
  if (!request.body) return new Uint8Array();

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let length = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    length += value.length;
    if (length > maxBytes) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }

  const body = new Uint8Array(length);
  let offset = 0;
  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.length;
  }
  return body;
}

/** The client's address. Caddy replaces any X-Forwarded-For the client sent. */
export function clientIp(request: Request): string {
  return request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
}

/** At most `max` requests per client in each window. In memory: enough for one server, and it resets on restart. */
export class RateLimiter {
  private readonly clients = new Map<string, { count: number; resetsAt: number }>();
  private nextSweep = 0;

  constructor(
    private readonly max: number,
    private readonly windowMs: number,
    private readonly now: () => number = Date.now
  ) {}

  get size(): number {
    return this.clients.size;
  }

  limited(client: string): boolean {
    const now = this.now();
    // Without this, every address ever seen would stay in memory.
    if (now >= this.nextSweep) {
      for (const [key, entry] of this.clients) if (now >= entry.resetsAt) this.clients.delete(key);
      this.nextSweep = now + this.windowMs;
    }
    const entry = this.clients.get(client);
    if (!entry || now >= entry.resetsAt) {
      this.clients.set(client, { count: 1, resetsAt: now + this.windowMs });
      return false;
    }
    if (entry.count >= this.max) return true;
    entry.count += 1;
    return false;
  }
}
