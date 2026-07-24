import Link from "next/link";

import type { PublicChrome } from "@/lib/content/public";
import type { Locale } from "@/types/content";
import { NavLink } from "./NavLink";
import { MobileMenu } from "./MobileMenu";
import { ThemeToggle } from "./ThemeToggle";
import { CommandPalette } from "@/components/navigation/CommandPalette";

export function SiteHeader({
  locale,
  chrome,
}: {
  locale: Locale;
  chrome: PublicChrome;
}) {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link
          href={`/${locale}`}
          className="brand-mark"
          aria-label="İlyas Dal — ana sayfa"
        >
          <span className="brand-mark__symbol">İD</span>
          <span className="brand-mark__name">
            <strong>İlyas Dal</strong>
            <small>Ürün · Kod · Sistem</small>
          </span>
        </Link>
        <nav className="desktop-nav" aria-label="Ana navigasyon">
          {chrome.primary.map((item) => (
            <NavLink key={item.href} href={`/${locale}${item.href}`}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="desktop-tools">
          <CommandPalette
            locale={locale}
            email={chrome.email}
            quickLinks={chrome.secondary}
          />
          <ThemeToggle compact />
        </div>
        <MobileMenu locale={locale} chrome={chrome} />
      </div>
    </header>
  );
}
