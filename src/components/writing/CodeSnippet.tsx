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
        <span>{filename ?? "Code example"}</span>
        <span>{language}</span>
        <button type="button" onClick={copy}>
          {copied ? "Copied" : "Copy code"}
        </button>
      </figcaption>
      <div
        className="code-scroll"
        role="region"
        aria-label={`${language} code${filename ? ` from ${filename}` : ""}`}
        tabIndex={0}
      >
        <pre>
          <code>{code}</code>
        </pre>
      </div>
      <span className="sr-only" aria-live="polite">
        {copied ? "Code copied to clipboard." : ""}
      </span>
    </figure>
  );
}
