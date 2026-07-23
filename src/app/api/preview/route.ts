import { draftMode } from "next/headers";
import { getPayload } from "payload";

import config from "@payload-config";
import { isEnabledLocale } from "@/lib/i18n/locale";

const previewPath = /^\/(en|tr)\/(projects|writing)\/[a-z0-9]+(?:-[a-z0-9]+)*$/;

export async function GET(request: Request) {
  const payload = await getPayload({ config });
  const authenticated = await payload.auth({ headers: request.headers });
  if ((authenticated.user as { role?: string } | null)?.role !== "admin") {
    return Response.json(
      { message: "Administrator authentication is required." },
      {
        status: 401,
        headers: {
          "Cache-Control": "private, no-store",
          "X-Robots-Tag": "noindex, nofollow",
        },
      },
    );
  }

  const path = new URL(request.url).searchParams.get("path") ?? "";
  const match = previewPath.exec(path);
  if (!match || !match[1] || !isEnabledLocale(match[1])) {
    return Response.json(
      { message: "The preview path is not allowed." },
      {
        status: 400,
        headers: {
          "Cache-Control": "private, no-store",
          "X-Robots-Tag": "noindex, nofollow",
        },
      },
    );
  }

  (await draftMode()).enable();
  const response = Response.redirect(new URL(path, request.url), 307);
  response.headers.set("Cache-Control", "private, no-store");
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}
