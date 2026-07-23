import { NextRequest, NextResponse } from "next/server";

import {
  defaultLocale,
  getEnabledLocales,
  supportedLocales,
} from "@/config/site";
import { negotiateLocale } from "@/lib/i18n/locale";

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  if (pathname !== "/") {
    const [, requestedLocale, ...rest] = pathname.split("/");
    const knownLocale = supportedLocales.find(
      (locale) => locale === requestedLocale,
    );

    if (knownLocale && !getEnabledLocales().includes(knownLocale)) {
      const replacement = `/${defaultLocale}${rest.length > 0 ? `/${rest.join("/")}` : ""}`;
      const response = NextResponse.redirect(
        new URL(replacement, request.url),
        307,
      );
      response.headers.set("Cache-Control", "private, no-store");
      response.headers.set("Vary", "Cookie, Accept-Language");
      return response;
    }

    return NextResponse.next();
  }

  const locale = negotiateLocale(
    request.cookies.get("ilyas-locale")?.value,
    request.headers.get("accept-language"),
  );

  const response = NextResponse.redirect(
    new URL(`/${locale}`, request.url),
    307,
  );
  response.headers.set("Cache-Control", "private, no-store");
  response.headers.set("Vary", "Cookie, Accept-Language");
  return response;
}

export const config = {
  matcher: ["/", "/en/:path*", "/tr/:path*"],
};
