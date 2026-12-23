import "server-only";

/**
 * Sliding-window limiter held in process memory.
 *
 * It needs no external service, which suits a portfolio's traffic. On a
 * serverless host each running instance keeps its own window, so the limit is
 * per instance rather than global. If that ever matters, replace this class
 * with a Redis-backed one that has the same two methods.
 */
export class RateLimiter {
  private hits = new Map<string, number[]>();

  constructor(
    private readonly limit: number,
    private readonly windowMs: number,
    private readonly maxKeys = 5000,
  ) {}

  /** Records a hit. Returns 0 when allowed, otherwise seconds until the next slot. */
  take(key: string, now = Date.now()): number {
    const recent = (this.hits.get(key) ?? []).filter((t) => now - t < this.windowMs);
    if (recent.length >= this.limit) {
      this.hits.set(key, recent);
      return Math.max(1, Math.ceil((recent[0]! + this.windowMs - now) / 1000));
    }
    recent.push(now);
    this.hits.delete(key); // re-insert so Map order stays least-recently-used
    this.hits.set(key, recent);
    if (this.hits.size > this.maxKeys) this.hits.delete(this.hits.keys().next().value!);
    return 0;
  }

  /** Gives back the latest hit, for attempts that failed through no fault of the visitor. */
  refund(key: string): void {
    this.hits.get(key)?.pop();
  }
}
