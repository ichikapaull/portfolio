"use client";

import { useState } from "react";

export function CodeSnippet({
  code,
  language,
  filename,
}: {
  code: string;
  language: string;
  filename?: string;
}) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }
  return (
    <figure className="code-snippet">
      <figcaption>
        <span>{filename ?? "Kod örneği"}</span>
        <span>{language}</span>
        <button type="button" onClick={copy}>
          {copied ? "Kopyalandı" : "Kodu kopyala"}
        </button>
      </figcaption>
      <div
        className="code-scroll"
        role="region"
        aria-label={`${language} kodu${filename ? `, ${filename} dosyasından` : ""}`}
        tabIndex={0}
      >
        <pre>
          <code>{code}</code>
        </pre>
      </div>
      <span className="sr-only" aria-live="polite">
        {copied ? "Kod panoya kopyalandı." : ""}
      </span>
    </figure>
  );
}
