import type { Metadata } from 'next'

import { isEnabledLocale } from '@/lib/i18n/locale'
import { buildMetadata } from '@/lib/seo/metadata'

type Props = { params: Promise<{ locale: string }> }
export async function generateMetadata({ params }: Props): Promise<Metadata> { const { locale } = await params; return buildMetadata({ locale: isEnabledLocale(locale) ? locale : 'en', path: '/uses', title: 'Uses', description: 'The operating systems, editors, development stack, AI tools, and daily software currently known in Ilyas Dal’s working setup.' }) }

const groups = [
  { title: 'Hardware', note: 'Specific hardware models have not been supplied and are intentionally omitted.', items: [] },
  { title: 'Operating systems', note: 'A Linux-first working environment.', items: ['Arch Linux', 'Linux infrastructure'] },
  { title: 'Editor and terminal', note: 'Different tools for different editing distances.', items: ['VS Code', 'Neovim / NVChad', 'Terminal-based workflows'] },
  { title: 'Development stack', note: 'A practical full-stack product toolkit.', items: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS', 'Node.js', 'PostgreSQL', 'Supabase', 'Docker', 'GitHub Actions'] },
  { title: 'AI development tools', note: 'Used as tools inside a broader engineering process.', items: ['Codex', 'Other AI development tools — details pending'] },
  { title: 'Daily applications', note: 'A verified application list has not been supplied yet.', items: [] },
]
export default function UsesPage() { return <div className="page-shell uses-page"><header className="page-intro"><div><span className="eyebrow">Uses / Working setup</span><h1>Tools that help the work disappear.</h1></div><div className="page-intro__aside"><p>A useful setup is not a technology-logo collection. This page names what is known and leaves hardware or daily-tool specifics empty until they are real.</p></div></header><section className="section uses-grid" aria-label="Tools by category">{groups.map((group, index) => <article key={group.title}><span>0{index + 1}</span><h2>{group.title}</h2><p>{group.note}</p>{group.items.length > 0 ? <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul> : <div className="honest-empty">Details pending — no placeholder models added.</div>}</article>)}</section></div> }
