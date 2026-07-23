type Entry = { count: number; resetAt: number };

const buckets = new Map<string, Entry>();
const globalBuckets = new Map<string, Entry>();
const MAX_KEYS = 3000;
const MAX_GLOBAL_KEYS = 32;

export type LimitResult =
  { allowed: true; remaining: number } | { allowed: false; retryAfter: number };

export function checkRateLimit(
  key: string,
  limit: number,
  windowMs: number,
  now = Date.now(),
): LimitResult {
  const isGlobal = key.endsWith(":global");
  const selectedBuckets = isGlobal ? globalBuckets : buckets;
  const capacity = isGlobal ? MAX_GLOBAL_KEYS : MAX_KEYS;

  if (selectedBuckets.size >= capacity && !selectedBuckets.has(key)) {
    for (const [entryKey, entry] of selectedBuckets) {
      if (entry.resetAt <= now) selectedBuckets.delete(entryKey);
    }
    while (selectedBuckets.size >= capacity) {
      const oldestKey = selectedBuckets.keys().next().value as
        string | undefined;
      if (!oldestKey) break;
      selectedBuckets.delete(oldestKey);
    }
  }
  const existing = selectedBuckets.get(key);
  if (!existing || existing.resetAt <= now) {
    selectedBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, remaining: limit - 1 };
  }
  if (existing.count >= limit)
    return {
      allowed: false,
      retryAfter: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  existing.count += 1;
  return { allowed: true, remaining: limit - existing.count };
}

export function canonicalClientAddress(headers: Headers) {
  const configured = Number(process.env.TRUSTED_PROXY_HOPS ?? 1);
  const trustedHops = Number.isInteger(configured)
    ? Math.max(0, Math.min(3, configured))
    : 1;

  if (trustedHops === 0) return "unknown";

  const forwarded =
    headers
      .get("x-forwarded-for")
      ?.split(",")
      .map((value) => value.trim())
      .filter(Boolean) ?? [];
  const boundary = forwarded.length - trustedHops;

  if (boundary >= 0) return forwarded[boundary]!;
  if (trustedHops === 1) return headers.get("x-real-ip") ?? "unknown";
  return "unknown";
}
