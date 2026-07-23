import { createHmac } from "node:crypto";

export function createAbuseDigest(
  address: string,
  epoch = new Date().toISOString().slice(0, 7),
) {
  const secret = process.env.ABUSE_HASH_SECRET;
  if (!secret) return null;
  return {
    digest: createHmac("sha256", secret)
      .update(`${epoch}:${address}`)
      .digest("hex"),
    version: `v1:${epoch}`,
  };
}
