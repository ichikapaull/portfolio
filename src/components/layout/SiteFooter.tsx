import Link from 'next/link'

import { secondaryNavigation, siteConfig } from '@/config/site'
import type { Locale } from '@/types/content'
import { TerminalEgg } from './TerminalEgg'

export function SiteFooter({ locale }: { locale: Locale }) {
  return (
    <footer className="site-footer">
      <div className="site-footer__signal"><span>Have a problem worth solving?</span><a href={`mailto:${siteConfig.email}`}>Tell me what is not working yet <span aria-hidden="true">↗</span></a></div>
      <div className="site-footer__grid">
        <div><strong>Ilyas Dal</strong><p>{siteConfig.title}<br />Working remotely across locations.</p></div>
        <nav aria-label="Secondary navigation">{secondaryNavigation.map((item) => <Link key={item.href} href={`/${locale}${item.href}`}>{item.label}</Link>)}</nav>
        <div className="site-footer__meta"><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a><span>© {new Date().getFullYear()} Ilyas Dal</span><span className="terminal-hint" aria-hidden="true" title="There may be more here.">⌁</span></div>
      </div>
      <TerminalEgg />
    </footer>
  )
}
