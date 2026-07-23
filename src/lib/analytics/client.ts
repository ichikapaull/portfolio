type EventData = Record<string, string | number | boolean>;

declare global {
  interface Window {
    umami?: { track: (name: string, data?: EventData) => void };
  }
}

export function trackEvent(name: string, data?: EventData) {
  if (typeof window === "undefined" || window.navigator.doNotTrack === "1")
    return;
  window.umami?.track(name, data);
}
