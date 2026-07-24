"use client";

import { useEffect, useRef, useState } from "react";

import type { PublicChrome } from "@/lib/content/public";
import type { Locale } from "@/types/content";
import { NavLink } from "./NavLink";
import { ThemeToggle } from "./ThemeToggle";

export function MobileMenu({
  locale,
  chrome,
}: {
  locale: Locale;
  chrome: PublicChrome;
}) {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      document.body.dataset.modalOpen = "true";
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  function close() {
    setOpen(false);
    delete document.body.dataset.modalOpen;
    requestAnimationFrame(() => triggerRef.current?.focus());
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="menu-trigger"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="site-menu"
      >
        <span>Menü</span>
        <span aria-hidden="true">＋</span>
      </button>
      <dialog
        ref={dialogRef}
        id="site-menu"
        className="menu-dialog"
        aria-label="Site menüsü"
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
        onClose={() => {
          setOpen(false);
          delete document.body.dataset.modalOpen;
        }}
      >
        <div className="menu-dialog__inner">
          <div className="menu-dialog__top">
            <span className="eyebrow">Navigasyon</span>
            <button
              className="menu-close"
              type="button"
              onClick={close}
              autoFocus
            >
              Kapat <span aria-hidden="true">×</span>
            </button>
          </div>
          <nav aria-label="Mobil ana navigasyon">
            <ol className="menu-primary">
              {chrome.primary.map((item, index) => (
                <li key={item.href}>
                  <span aria-hidden="true">0{index + 1}</span>
                  <NavLink href={`/${locale}${item.href}`} onClick={close}>
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ol>
          </nav>
          <div className="menu-secondary">
            <nav aria-label="Mobil ikincil navigasyon">
              {chrome.secondary.map((item) => (
                <NavLink
                  key={item.href}
                  href={`/${locale}${item.href}`}
                  onClick={close}
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
            <div className="menu-meta">
              <p>{chrome.availability}</p>
              <a href={`mailto:${chrome.email}`}>{chrome.email}</a>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
