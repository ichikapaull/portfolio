import Link from "next/link";

import type { PublicChrome } from "@/lib/content/public";
import type { Locale } from "@/types/content";
import { TerminalEgg } from "./TerminalEgg";

export function SiteFooter({
  locale,
  chrome,
}: {
  locale: Locale;
  chrome: PublicChrome;
}) {
  return (
    <footer className="site-footer">
      <div className="site-footer__signal">
        <span>Çözülmeye değer bir problemin mi var?</span>
        <a href={`mailto:${chrome.email}`}>
          {chrome.contactPrompt || "Henüz neyin çalışmadığını anlat"}{" "}
          <span aria-hidden="true">↗</span>
        </a>
      </div>
      <div className="site-footer__grid">
        <div>
          <strong>{chrome.name}</strong>
          <p>
            {chrome.title}
            <br />
            Uzaktan, doğrudan ve ürün odaklı çalışır.
          </p>
        </div>
        <nav aria-label="İkincil navigasyon">
          {chrome.secondary.map((item) => (
            <Link key={item.href} href={`/${locale}${item.href}`}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="site-footer__meta">
          <a href={`mailto:${chrome.email}`}>{chrome.email}</a>
          <span>
            © {new Date().getFullYear()} {chrome.name}
          </span>
          <span
            className="terminal-hint"
            aria-hidden="true"
            title="There may be more here."
          >
            ⌁
          </span>
        </div>
      </div>
      <TerminalEgg />
    </footer>
  );
}
