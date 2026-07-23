import { describe, expect, it } from "vitest";

import { readBoundedJson, RequestBodyError } from "@/lib/security/body";

describe("bounded JSON request reader", () => {
  it("accepts JSON without relying on a content-length header", async () => {
    const request = new Request("https://example.test/api", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ message: "hello" }),
    });
    request.headers.delete("content-length");
    await expect(readBoundedJson(request, 100)).resolves.toEqual({
      message: "hello",
    });
  });

  it("rejects an actual streamed body larger than the byte ceiling", async () => {
    const request = new Request("https://example.test/api", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ message: "too large" }),
    });
    request.headers.delete("content-length");
    await expect(readBoundedJson(request, 8)).rejects.toMatchObject({
      status: 413,
    } satisfies Partial<RequestBodyError>);
  });

  it("rejects unsupported content types and encodings", async () => {
    const wrongType = new Request("https://example.test/api", {
      method: "POST",
      headers: { "content-type": "text/plain" },
      body: "{}",
    });
    const encoded = new Request("https://example.test/api", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "content-encoding": "gzip",
      },
      body: "{}",
    });
    await expect(readBoundedJson(wrongType, 100)).rejects.toMatchObject({
      status: 415,
    } satisfies Partial<RequestBodyError>);
    await expect(readBoundedJson(encoded, 100)).rejects.toMatchObject({
      status: 415,
    } satisfies Partial<RequestBodyError>);
  });
});
