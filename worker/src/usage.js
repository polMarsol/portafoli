/**
 * Durable Object that counts chat usage exactly.
 *
 * A single instance ("global") handles every request one at a time, so there are
 * no races: the per-minute burst limit, the per-visitor daily cap and the global
 * daily cap are enforced precisely (unlike KV or the Rate Limiting binding, which
 * are approximate). Uses the plain fetch() interface so it has no runtime-only imports.
 */

export const USAGE_LIMITS = {
  perIpPerMinute: 6,
  perIpPerDay: 30,
  globalPerDay: 400,
};

export class UsageCounter {
  constructor(ctx) {
    this.ctx = ctx;
    /** ipHash -> timestamps (ms) of requests in the last minute. In-memory is enough. */
    this.recent = new Map();
  }

  async fetch(request) {
    const { ip } = await request.json();
    const now = Date.now();
    const day = new Date(now).toISOString().slice(0, 10);

    // 1. Burst limit (sliding 60 s window).
    const windowStart = now - 60_000;
    const hits = (this.recent.get(ip) ?? []).filter((t) => t > windowStart);
    if (hits.length >= USAGE_LIMITS.perIpPerMinute) {
      this.recent.set(ip, hits);
      return Response.json({ ok: false, reason: "rate_limited" });
    }

    // 2. Daily caps.
    const key = `day:${day}`;
    const usage = (await this.ctx.storage.get(key)) ?? { total: 0, ips: {} };
    const ipCount = usage.ips[ip] ?? 0;
    if (usage.total >= USAGE_LIMITS.globalPerDay || ipCount >= USAGE_LIMITS.perIpPerDay) {
      return Response.json({ ok: false, reason: "daily_limit" });
    }

    hits.push(now);
    this.recent.set(ip, hits);
    usage.total += 1;
    usage.ips[ip] = ipCount + 1;
    await this.ctx.storage.put(key, usage);

    // Housekeeping: forget previous days and idle visitors.
    if (usage.total === 1) {
      const old = await this.ctx.storage.list({ prefix: "day:" });
      const stale = [...old.keys()].filter((k) => k !== key);
      if (stale.length) await this.ctx.storage.delete(stale);
    }
    if (this.recent.size > 500) {
      for (const [k, v] of this.recent) if (!v.some((t) => t > windowStart)) this.recent.delete(k);
    }

    return Response.json({ ok: true });
  }
}
