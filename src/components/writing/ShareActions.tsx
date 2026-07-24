"use client";

import { useState } from "react";

import { trackEvent } from "@/lib/analytics/client";

export function ShareActions({ title, url }: { title: string; url: string }) {
  const [copied, setCopied] = useState(false);
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);
  async function copy() {
    await navigator.clipboard.writeText(url);
    trackEvent("Writing link copied", { title });
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }
  return (
    <div className="share-actions" aria-label="Bu yazıyı paylaş">
      <span>Paylaş</span>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
        target="_blank"
        rel="noreferrer"
      >
        LinkedIn
      </a>
      <a
        href={`https://x.com/intent/post?url=${encodedUrl}&text=${encodedTitle}`}
        target="_blank"
        rel="noreferrer"
      >
        X
      </a>
      <button type="button" onClick={copy}>
        {copied ? "Kopyalandı" : "Bağlantıyı kopyala"}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? "Yazı bağlantısı kopyalandı." : ""}
      </span>
    </div>
  );
}
