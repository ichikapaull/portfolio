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
          aria-label="ID — Ilyas Dal, home"
        >
          <span>ID</span>
          <small>Product / Code / Systems</small>
        </Link>
        <nav className="desktop-nav" aria-label="Primary navigation">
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
