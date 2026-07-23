import type { Locale } from "@/types/content";
import {
  defaultLocale,
  getEnabledLocales,
  supportedLocales,
} from "@/config/site";

export function isSupportedLocale(value: string): value is Locale {
  return supportedLocales.includes(value as Locale);
}

export function isEnabledLocale(value: string): value is Locale {
  return isSupportedLocale(value) && getEnabledLocales().includes(value);
}

export function parseAcceptLanguage(header: string | null) {
  if (!header) return [];

  return header
    .split(",")
    .map((part, index) => {
      const [rawLanguage = "", ...parameters] = part.trim().split(";");
      const language = rawLanguage.toLowerCase().split("-")[0] ?? "";
      const qualityParameter = parameters.find((parameter) =>
        parameter.trim().startsWith("q="),
      );
      const parsedQuality = qualityParameter
        ? Number(qualityParameter.trim().slice(2))
        : 1;
      return {
        language,
        quality: Number.isFinite(parsedQuality)
          ? Math.min(1, Math.max(0, parsedQuality))
          : 0,
        index,
      };
    })
    .filter(({ language, quality }) => language && quality > 0)
    .sort((a, b) => b.quality - a.quality || a.index - b.index)
    .map(({ language }) => language);
}

export function negotiateLocale(
  savedLocale: string | undefined,
  acceptLanguage: string | null,
) {
  const enabled = getEnabledLocales();
  if (savedLocale && isEnabledLocale(savedLocale)) return savedLocale;

  const accepted = parseAcceptLanguage(acceptLanguage);
  const match = accepted.find((language) => isEnabledLocale(language));
  return (
    match ??
    (enabled.includes(defaultLocale)
      ? defaultLocale
      : (enabled[0] ?? defaultLocale))
  );
}

export function localePath(locale: Locale, path = "/") {
  const suffix = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `/${locale}${suffix}`;
}
