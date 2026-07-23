import Link from 'next/link'

import { primaryNavigation } from '@/config/site'
import type { Locale } from '@/types/content'
import { NavLink } from './NavLink'
import { MobileMenu } from './MobileMenu'
import { ThemeToggle } from './ThemeToggle'
import { CommandPalette } from '@/components/navigation/CommandPalette'

export function SiteHeader({ locale }: { locale: Locale }) {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link href={`/${locale}`} className="brand-mark" aria-label="Ilyas Dal, home"><span>ID</span><small>Product / Code / Systems</small></Link>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {primaryNavigation.map((item) => <NavLink key={item.href} href={`/${locale}${item.href}`}>{item.label}</NavLink>)}
        </nav>
        <div className="desktop-tools"><CommandPalette locale={locale} /><ThemeToggle compact /></div>
        <MobileMenu locale={locale} />
      </div>
    </header>
  )
}
