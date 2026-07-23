import { z } from "zod";

const responseSchema = z.object({
  success: z.boolean(),
  hostname: z.string().optional(),
  action: z.string().optional(),
  challenge_ts: z.string().optional(),
});

export async function verifyTurnstile(
  token: string,
  action: "comment_submit" | "contact_submit",
) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return process.env.NODE_ENV !== "production";
  if (!token || token.length > 2048) return false;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4500);
  try {
    const body = new FormData();
    body.set("secret", secret);
    body.set("response", token);
    body.set("idempotency_key", crypto.randomUUID());
    const response = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      { method: "POST", body, signal: controller.signal, cache: "no-store" },
    );
    const parsed = responseSchema.safeParse(await response.json());
    if (!parsed.success || !parsed.data.success) return false;
    const allowedHostnames = (process.env.TURNSTILE_ALLOWED_HOSTNAMES ?? "")
      .split(",")
      .map((value) => value.trim())
      .filter(Boolean);
    if (process.env.NODE_ENV === "production" && allowedHostnames.length === 0)
      return false;
    if (
      allowedHostnames.length > 0 &&
      (!parsed.data.hostname ||
        !allowedHostnames.includes(parsed.data.hostname))
    )
      return false;
    if (parsed.data.action !== action) return false;
    if (!parsed.data.challenge_ts) return false;
    const challengeTime = new Date(parsed.data.challenge_ts).getTime();
    const age = Date.now() - challengeTime;
    if (!Number.isFinite(challengeTime) || age < -30_000 || age > 5 * 60 * 1000)
      return false;
    return true;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}
