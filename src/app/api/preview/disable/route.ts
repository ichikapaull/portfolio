import { draftMode } from "next/headers";

export async function GET(request: Request) {
  (await draftMode()).disable();
  const response = Response.redirect(new URL("/en", request.url), 307);
  response.headers.set("Cache-Control", "private, no-store");
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}
