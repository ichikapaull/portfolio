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
    "Proje ve yazılarda aramak için yazmaya başla.",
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
        setStatus("Aranıyor…");
        try {
          const response = await fetch(
            `/api/search?locale=${locale}&q=${encodeURIComponent(query)}`,
            { signal: controller.signal },
          );
          if (!response.ok) throw new Error("Arama kullanılamıyor");
          const payload = (await response.json()) as { results: SearchItem[] };
          setResults(payload.results);
          setStatus(
            payload.results.length === 1
              ? "1 sonuç."
              : `${payload.results.length} sonuç.`,
          );
        } catch (error) {
          if ((error as Error).name !== "AbortError") {
            setResults([]);
            setStatus(
              "Arama geçici olarak kullanılamıyor. Aşağıdaki sayfa bağlantıları çalışmaya devam ediyor.",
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
    setStatus("E-posta adresi kopyalandı.");
    trackEvent("Email copied", { surface: "command-palette" });
  }

  function switchTheme() {
    const { preference } = cycleThemePreference();
    setStatus(`Renk teması ${preference} olarak ayarlandı.`);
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
        <span>Ara</span>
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
              <span className="eyebrow">Hızlı erişim</span>
              <h2 id="command-title">Nereye gitmek istersin?</h2>
            </div>
            <button type="button" className="command-close" onClick={close}>
              Kapat <kbd>Esc</kbd>
            </button>
          </div>
          <label className="command-search">
            <span className="sr-only">Sayfa, proje ve yazılarda ara</span>
            <span aria-hidden="true">⌕</span>
            <input
              ref={inputRef}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Sayfa, proje ve yazılarda ara"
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
          <div className="command-actions" aria-label="Hızlı işlemler">
            <button type="button" onClick={copyEmail}>
              E-postayı kopyala
            </button>
            <button type="button" onClick={switchTheme}>
              Renk temasını değiştir
            </button>
            <a href={`mailto:${email}`}>E-posta gönder</a>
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
