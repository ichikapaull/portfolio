"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { cycleThemePreference } from "@/features/theme/client";
import { trackEvent } from "@/lib/analytics/client";
import type { Locale } from "@/types/content";

type SearchItem = {
  type: "page" | "project" | "writing";
  title: string;
  description: string;
  url: string;
  meta?: string;
};

function isEditableTarget(target: EventTarget | null) {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable ||
      ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
  );
}

export function CommandPalette({
  locale,
  email,
  quickLinks,
}: {
  locale: Locale;
  email: string;
  quickLinks: { href: string; label: string }[];
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchItem[]>([]);
  const [status, setStatus] = useState(
    "Start typing to search work and writing.",
  );
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === "k" &&
        !isEditableTarget(event.target)
      ) {
        event.preventDefault();
        setOpen(true);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    document.documentElement.dataset.commandPaletteReady = "true";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      delete document.documentElement.dataset.commandPaletteReady;
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      requestAnimationFrame(() => inputRef.current?.focus());
    } else if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const controller = new AbortController();
    const timer = window.setTimeout(
      async () => {
        setStatus("Searching…");
        try {
          const response = await fetch(
            `/api/search?locale=${locale}&q=${encodeURIComponent(query)}`,
            { signal: controller.signal },
          );
          if (!response.ok) throw new Error("Search unavailable");
          const payload = (await response.json()) as { results: SearchItem[] };
          setResults(payload.results);
          setStatus(
            payload.results.length === 1
              ? "1 result."
              : `${payload.results.length} results.`,
          );
        } catch (error) {
          if ((error as Error).name !== "AbortError") {
            setResults([]);
            setStatus(
              "Search is temporarily unavailable. Page links still work below.",
            );
          }
        }
      },
      query ? 160 : 0,
    );
    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [locale, open, query]);

  function close() {
    setOpen(false);
    setQuery("");
    requestAnimationFrame(() => triggerRef.current?.focus());
  }

  async function copyEmail() {
    await navigator.clipboard.writeText(email);
    setStatus("Email copied.");
    trackEvent("Email copied", { surface: "command-palette" });
  }

  function switchTheme() {
    const { preference } = cycleThemePreference();
    setStatus(`Color theme set to ${preference}.`);
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="command-trigger"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
      >
        <span>Search</span>
        <kbd>⌘ K</kbd>
      </button>
      <dialog
        ref={dialogRef}
        className="command-dialog"
        aria-labelledby="command-title"
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
      >
        <div className="command-panel">
          <div className="command-topline">
            <div>
              <span className="eyebrow">Quick access</span>
              <h2 id="command-title">Where do you want to go?</h2>
            </div>
            <button type="button" className="command-close" onClick={close}>
              Close <kbd>Esc</kbd>
            </button>
          </div>
          <label className="command-search">
            <span className="sr-only">Search pages, projects, and writing</span>
            <span aria-hidden="true">⌕</span>
            <input
              ref={inputRef}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search pages, projects, and writing"
              autoComplete="off"
            />
          </label>
          <p className="sr-only" aria-live="polite">
            {status}
          </p>
          <div className="command-results">
            {results.map((result) => (
              <Link
                key={`${result.type}-${result.url}`}
                href={result.url}
                onClick={close}
                data-umami-event={
                  result.type === "project"
                    ? "Project opened"
                    : result.type === "writing"
                      ? "Writing article opened"
                      : "Page opened"
                }
                data-umami-event-title={result.title}
              >
                <span>
                  <strong>{result.title}</strong>
                  <small>{result.description}</small>
                </span>
                <span className="command-result__meta">
                  {result.meta ?? result.type}
                </span>
              </Link>
            ))}
          </div>
          <div className="command-actions" aria-label="Quick actions">
            <button type="button" onClick={copyEmail}>
              Copy email
            </button>
            <button type="button" onClick={switchTheme}>
              Switch color theme
            </button>
            <a href={`mailto:${email}`}>Start an email</a>
            {quickLinks.slice(0, 4).map((item) => (
              <Link
                key={item.href}
                href={`/${locale}${item.href}`}
                onClick={close}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </dialog>
    </>
  );
}
