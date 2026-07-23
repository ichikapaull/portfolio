import { getPayload } from "payload";

import config from "@payload-config";

export async function GET() {
  if (process.env.CONTENT_SOURCE !== "cms")
    return Response.json(
      { status: "ready", source: "repository" },
      { headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" } },
    );
  try {
    const payload = await getPayload({ config });
    await payload.find({
      collection: "projects",
      limit: 1,
      depth: 0,
      overrideAccess: false,
      draft: false,
    });
    return Response.json(
      { status: "ready" },
      { headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" } },
    );
  } catch {
    return Response.json(
      { status: "unavailable" },
      {
        status: 503,
        headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" },
      },
    );
  }
}
