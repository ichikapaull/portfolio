import { describe, expect, it } from "vitest";

import {
  canonicalClientAddress,
  checkRateLimit,
} from "@/lib/security/rate-limit";
import {
  escapeEmailText,
  isSafeCommentText,
  normalizePlainText,
} from "@/lib/security/text";

describe("public input boundaries", () => {
  it("normalizes plain text without turning markup into content", () => {
    expect(normalizePlainText("  Hello  \r\nworld  \n")).toBe("Hello\nworld");
    expect(isSafeCommentText("<script>alert(1)</script>")).toBe(false);
    expect(isSafeCommentText("visit https://example.com")).toBe(false);
    expect(isSafeCommentText("A specific, respectful comment.")).toBe(true);
    expect(escapeEmailText("<unsafe>")).toBe("‹unsafe›");
  });

  it("enforces a fixed-window limit and resets after the window", () => {
    const key = `test-${crypto.randomUUID()}`;
    expect(checkRateLimit(key, 2, 1_000, 10_000)).toEqual({
      allowed: true,
      remaining: 1,
    });
    expect(checkRateLimit(key, 2, 1_000, 10_001)).toEqual({
      allowed: true,
      remaining: 0,
    });
    expect(checkRateLimit(key, 2, 1_000, 10_002)).toMatchObject({
      allowed: false,
    });
    expect(checkRateLimit(key, 2, 1_000, 11_001)).toEqual({
      allowed: true,
      remaining: 1,
    });
  });

  it("uses the configured trusted proxy boundary without trusting spoofed prefixes", () => {
    process.env.TRUSTED_PROXY_HOPS = "1";
    const headers = new Headers({
      "x-forwarded-for": "198.51.100.9, 203.0.113.2",
    });
    expect(canonicalClientAddress(headers)).toBe("203.0.113.2");

    process.env.TRUSTED_PROXY_HOPS = "2";
    expect(
      canonicalClientAddress(
        new Headers({
          "x-forwarded-for": "203.0.113.2, 10.0.0.4",
        }),
      ),
    ).toBe("203.0.113.2");

    process.env.TRUSTED_PROXY_HOPS = "0";
    expect(canonicalClientAddress(headers)).toBe("unknown");
  });

  it("preserves endpoint-wide buckets under client-key churn", () => {
    const prefix = crypto.randomUUID();
    const globalKey = `${prefix}:global`;
    expect(checkRateLimit(globalKey, 2, 60_000, 20_000)).toEqual({
      allowed: true,
      remaining: 1,
    });

    for (let index = 0; index < 3_010; index += 1) {
      checkRateLimit(`${prefix}:client:${index}`, 2, 60_000, 20_001);
    }

    expect(checkRateLimit(globalKey, 2, 60_000, 20_002)).toEqual({
      allowed: true,
      remaining: 0,
    });
  });
});
