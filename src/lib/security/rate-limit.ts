type Entry = { count: number; resetAt: number }

const buckets = new Map<string, Entry>()
const MAX_KEYS = 3000

export type LimitResult = { allowed: true; remaining: number } | { allowed: false; retryAfter: number }

export function checkRateLimit(key: string, limit: number, windowMs: number, now = Date.now()): LimitResult {
  if (buckets.size > MAX_KEYS) {
    for (const [entryKey, entry] of buckets) {
      if (entry.resetAt <= now) buckets.delete(entryKey)
      if (buckets.size <= MAX_KEYS) break
    }
  }
  const existing = buckets.get(key)
  if (!existing || existing.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs })
    return { allowed: true, remaining: limit - 1 }
  }
  if (existing.count >= limit) return { allowed: false, retryAfter: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)) }
  existing.count += 1
  return { allowed: true, remaining: limit - existing.count }
}

export function canonicalClientAddress(headers: Headers) {
  const trustedHops = Math.max(0, Math.min(3, Number(process.env.TRUSTED_PROXY_HOPS ?? 1) || 1))
  const forwarded = headers.get('x-forwarded-for')?.split(',').map((value) => value.trim()).filter(Boolean) ?? []
  return forwarded[Math.max(0, forwarded.length - trustedHops)] ?? headers.get('x-real-ip') ?? 'unknown'
}
