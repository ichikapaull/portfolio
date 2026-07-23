import type { Metadata } from 'next'
import Link from 'next/link'

import { isEnabledLocale } from '@/lib/i18n/locale'
import { buildMetadata } from '@/lib/seo/metadata'
import type { Locale } from '@/types/content'

type Props = { params: Promise<{ locale: string }> }
export async function generateMetadata({ params }: Props): Promise<Metadata> { const { locale } = await params; return buildMetadata({ locale: isEnabledLocale(locale) ? locale : 'en', path: '/now', title: 'Now', description: 'What Ilyas Dal is building, learning, reading, and available for now—maintained manually without location tracking.', noIndex: true }) }

export default async function NowPage({ params }: Props) { const { locale } = await params as { locale: Locale }; return <div className="page-shell now-page"><header className="page-intro"><div><span className="eyebrow">Now / Manually maintained</span><h1>A current working note.</h1></div><div className="page-intro__aside"><p>This page never uses geolocation. Location and dates appear only when Ilyas enters them manually.</p><p><strong>Last updated:</strong> date not supplied yet.</p></div></header><section className="section now-grid"><article><span>01</span><h2>Building</h2><p>Mentora, the systems around this portfolio and publication, and selected software work through StackON.</p></article><article><span>02</span><h2>Learning</h2><p>Current learning notes have not been supplied. This field is ready for a specific, manually maintained update.</p></article><article><span>03</span><h2>Reading</h2><p>No current reading list has been supplied. The site does not invent one.</p></article><article><span>04</span><h2>Current city</h2><p>Not supplied. The location will always be manually entered and will never be inferred.</p></article><article><span>05</span><h2>Availability</h2><p>Available for selected freelance projects and relevant remote opportunities.</p><Link href={`/${locale}/contact`}>Start a conversation</Link></article></section></div> }
