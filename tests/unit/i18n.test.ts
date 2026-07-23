import { afterEach, describe, expect, it } from "vitest";

import {
  localePath,
  negotiateLocale,
  parseAcceptLanguage,
} from "@/lib/i18n/locale";

const previousLocales = process.env.ENABLED_LOCALES;

afterEach(() => {
  if (previousLocales === undefined) delete process.env.ENABLED_LOCALES;
  else process.env.ENABLED_LOCALES = previousLocales;
});

describe("locale routing", () => {
  it("orders accepted languages by quality and normalizes regional tags", () => {
    expect(parseAcceptLanguage("tr-TR;q=0.8, en-GB;q=1, de;q=0")).toEqual([
      "en",
      "tr",
    ]);
  });

  it("never selects a locale that is not enabled", () => {
    process.env.ENABLED_LOCALES = "en";
    expect(negotiateLocale("tr", "tr-TR,tr;q=0.9,en;q=0.4")).toBe("en");
  });

  it("can preserve an enabled saved preference", () => {
    process.env.ENABLED_LOCALES = "en,tr";
    expect(negotiateLocale("tr", "en-US")).toBe("tr");
    expect(localePath("tr", "/projects/mentora")).toBe("/tr/projects/mentora");
  });
});
