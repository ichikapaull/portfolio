"use client";

import { useEffect } from "react";

export function Analytics() {
  useEffect(() => {
    const src = process.env.NEXT_PUBLIC_UMAMI_SCRIPT_URL;
    const websiteId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;
    if (!src || !websiteId || navigator.doNotTrack === "1") return;
    const scriptSource = src;
    const configuredWebsiteId = websiteId;

    function load() {
      const schedule =
        window.requestIdleCallback ??
        ((callback: IdleRequestCallback) => window.setTimeout(callback, 1));
      schedule(() => {
        if (document.querySelector("script[data-website-id]")) return;
        const script = document.createElement("script");
        script.defer = true;
        script.src = scriptSource;
        script.dataset.websiteId = configuredWebsiteId;
        script.dataset.excludeSearch = "true";
        script.dataset.excludeHash = "true";
        script.dataset.doNotTrack = "true";
        document.head.appendChild(script);
      });
    }

    if (document.readyState === "complete") load();
    else window.addEventListener("load", load, { once: true });
    return () => window.removeEventListener("load", load);
  }, []);

  return null;
}
