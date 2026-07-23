"use client";

import type { ComponentType } from "react";
import { useEffect, useState } from "react";

type ConnectionNavigator = Navigator & {
  connection?: { saveData?: boolean; effectiveType?: string };
};

export function HeroEnhancement({ enabled }: { enabled: boolean }) {
  const [Scene, setScene] = useState<ComponentType | null>(null);

  useEffect(() => {
    if (!enabled) return;
    const navigatorWithConnection = navigator as ConnectionNavigator;
    const eligible =
      window.matchMedia(
        "(min-width: 1024px) and (hover: hover) and (pointer: fine)",
      ).matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
      !navigatorWithConnection.connection?.saveData &&
      navigatorWithConnection.connection?.effectiveType !== "2g";
    if (!eligible) return;

    let cancelled = false;
    const load = () => {
      if (document.visibilityState !== "visible") return;
      void import("./ThreeScene").then((module) => {
        if (!cancelled) setScene(() => module.ThreeScene);
      });
    };
    const idle =
      window.requestIdleCallback?.(load, { timeout: 2500 }) ??
      window.setTimeout(load, 1800);
    return () => {
      cancelled = true;
      if (typeof idle === "number") {
        if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
        else window.clearTimeout(idle);
      }
    };
  }, [enabled]);

  return Scene ? (
    <div className="hero-canvas" aria-hidden="true">
      <Scene />
    </div>
  ) : null;
}
