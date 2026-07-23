import type { Metadata, Viewport } from 'next'
import { IBM_Plex_Mono, Manrope, Newsreader } from 'next/font/google'
import { notFound } from 'next/navigation'

import '@/styles/globals.css'
import { Analytics } from '@/components/analytics/Analytics'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { ThemeScript } from '@/components/layout/ThemeScript'
import { getEnabledLocales } from '@/config/site'
import { isEnabledLocale } from '@/lib/i18n/locale'
import { getSiteUrl } from '@/lib/seo/metadata'

const manrope = Manrope({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-sans',
  display: 'swap',
  preload: true,
})

const newsreader = Newsreader({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-display',
  display: 'swap',
  preload: false,
  weight: ['500'],
})

const plexMono = IBM_Plex_Mono({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-mono',
  display: 'swap',
  preload: false,
  weight: ['500'],
})

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  applicationName: 'Ilyas Dal',
  authors: [{ name: 'Ilyas Dal' }],
  creator: 'Ilyas Dal',
  formatDetection: { address: false, email: false, telephone: false },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f2eee5' },
    { media: '(prefers-color-scheme: dark)', color: '#1b1c1c' },
  ],
}

export function generateStaticParams() {
  return getEnabledLocales().map((locale) => ({ locale }))
}

export default async function FrontendLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isEnabledLocale(locale)) notFound()

  return (
    <html lang={locale} suppressHydrationWarning className={`${manrope.variable} ${newsreader.variable} ${plexMono.variable}`}>
      <head><ThemeScript /></head>
      <body>
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <SiteHeader locale={locale} />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <SiteFooter locale={locale} />
        <Analytics />
      </body>
    </html>
  )
}
