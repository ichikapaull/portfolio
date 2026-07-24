"use client";

import { useSyncExternalStore } from "react";

import {
  cycleThemePreference,
  getThemePreference,
  resolveTheme,
  type ThemePreference,
} from "@/features/theme/client";

export function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const preference = useSyncExternalStore(
    subscribeToTheme,
    getThemePreference,
    getServerThemePreference,
  );

  function toggleTheme() {
    cycleThemePreference();
  }

  const nextLabel =
    preference === "system"
      ? "Sabit bir temaya geç"
      : preference === "light"
        ? "Koyu temaya geç"
        : "Sistem temasını kullan";

  return (
    <button
      className="theme-toggle"
      type="button"
      onClick={toggleTheme}
      aria-label={`Renk teması: ${themeLabel(preference)}. ${nextLabel}.`}
      title={nextLabel}
    >
      <span aria-hidden="true" className="theme-toggle__icon">
        ◐
      </span>
      {!compact && <span>Tema: {themeLabel(preference)}</span>}
    </button>
  );
}

function subscribeToTheme(onStoreChange: () => void) {
  if (typeof window === "undefined") return () => undefined;
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const sync = () => {
    const next = getThemePreference();
    if (next === "system") {
      const resolved = resolveTheme(next);
      document.documentElement.dataset.theme = resolved;
      document.documentElement.style.colorScheme = resolved;
    }
    onStoreChange();
  };
  window.addEventListener("portfolio:theme", sync);
  media.addEventListener("change", sync);
  return () => {
    window.removeEventListener("portfolio:theme", sync);
    media.removeEventListener("change", sync);
  };
}

function getServerThemePreference(): ThemePreference {
  return "system";
}

function themeLabel(preference: ThemePreference) {
  if (preference === "light") return "Açık";
  if (preference === "dark") return "Koyu";
  return "Sistem";
}
