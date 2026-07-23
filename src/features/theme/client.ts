export type ThemePreference = "system" | "light" | "dark";

export function getThemePreference(): ThemePreference {
  const stored = window.localStorage.getItem("ilyas-theme");
  return stored === "light" || stored === "dark" || stored === "system"
    ? stored
    : "system";
}

export function resolveTheme(preference: ThemePreference) {
  if (preference !== "system") return preference;
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export function applyThemePreference(preference: ThemePreference) {
  const resolved = resolveTheme(preference);
  document.documentElement.dataset.theme = resolved;
  document.documentElement.dataset.themePreference = preference;
  document.documentElement.style.colorScheme = resolved;
  window.localStorage.setItem("ilyas-theme", preference);
  window.dispatchEvent(
    new CustomEvent("portfolio:theme", { detail: { preference, resolved } }),
  );
  trackEvent("Theme changed", { preference });
  return { preference, resolved };
}

export function cycleThemePreference() {
  const current = getThemePreference();
  const resolved = resolveTheme(current);
  const next: ThemePreference =
    current === "system"
      ? resolved === "dark"
        ? "light"
        : "dark"
      : current === "light"
        ? "dark"
        : "system";
  return applyThemePreference(next);
}
import { trackEvent } from "@/lib/analytics/client";
