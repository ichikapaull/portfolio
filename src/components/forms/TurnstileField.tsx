"use client";

import { useEffect, useRef } from "react";

declare global {
  interface Window {
    turnstile?: {
      render: (
        element: HTMLElement,
        options: Record<string, unknown>,
      ) => string;
      remove: (id: string) => void;
    };
  }
}

let scriptPromise: Promise<void> | null = null;

function loadTurnstile() {
  if (scriptPromise) return scriptPromise;
  scriptPromise = new Promise((resolve, reject) => {
    if (window.turnstile) {
      resolve();
      return;
    }
    const script = document.createElement("script");
    script.src =
      "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Turnstile unavailable"));
    document.head.appendChild(script);
  });
  return scriptPromise;
}

export function TurnstileField({
  active,
  action,
  onToken,
  onError,
}: {
  active: boolean;
  action: "comment_submit" | "contact_submit";
  onToken: (token: string) => void;
  onError: () => void;
}) {
  const container = useRef<HTMLDivElement>(null);
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  useEffect(() => {
    if (!active || !siteKey || !container.current) return;
    let widgetId: string | null = null;
    void loadTurnstile()
      .then(() => {
        if (!container.current || !window.turnstile) return;
        widgetId = window.turnstile.render(container.current, {
          sitekey: siteKey,
          action,
          callback: onToken,
          "expired-callback": () => onToken(""),
          "error-callback": onError,
          theme: "auto",
        });
      })
      .catch(onError);
    return () => {
      if (widgetId && window.turnstile) window.turnstile.remove(widgetId);
    };
  }, [action, active, onError, onToken, siteKey]);

  if (!siteKey)
    return (
      <p className="form-error" role="status">
        Online form verification is not configured. Use the direct email option.
      </p>
    );
  return (
    <div
      ref={container}
      className="turnstile-field"
      aria-label="Bot protection challenge"
    />
  );
}
