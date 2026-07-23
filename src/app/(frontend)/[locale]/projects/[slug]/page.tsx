import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { ProjectVisual } from '@/components/projects/ProjectVisual'
import { getProject, projects } from '@/content/projects'
import { isEnabledLocale } from '@/lib/i18n/locale'
import { buildMetadata, getSiteUrl, safeJsonLd } from '@/lib/seo/metadata'
import type { Locale } from '@/types/content'

type Props = { params: Promise<{ locale: string; slug: string }> }

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params
  const project = getProject(slug)
  if (!project) return {}
  const description = project.slug === 'mentora' ? `${project.summary} Currently in development.` : project.summary
  return buildMetadata({ locale: isEnabledLocale(locale) ? locale : 'en', path: `/projects/${project.slug}`, title: `${project.title} case study`, description })
}

export default async function ProjectPage({ params }: Props) {
  const { locale, slug } = await params as { locale: Locale; slug: string }
  const project = getProject(slug)
  if (!project) notFound()
  const index = projects.findIndex((item) => item.slug === project.slug)
  const next = projects[(index + 1) % projects.length]
  const canonical = new URL(`/${locale}/projects/${project.slug}`, getSiteUrl()).toString()
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: new URL(`/${locale}`, getSiteUrl()).toString() },
        { '@type': 'ListItem', position: 2, name: 'Work', item: new URL(`/${locale}/projects`, getSiteUrl()).toString() },
        { '@type': 'ListItem', position: 3, name: project.title, item: canonical },
      ] },
      { '@type': 'WebPage', name: `${project.title} case study`, url: canonical, inLanguage: locale, description: project.summary, about: { '@type': 'CreativeWork', name: project.title, description: project.summary } },
    ],
  }
  const allSections = [...project.overview, ...project.technical]

  return (
    <article className={`case-study case-study--${project.theme}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }} />
      <div className="page-shell">
        <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href={`/${locale}`}>Home</Link><span aria-hidden="true">/</span><Link href={`/${locale}/projects`}>Work</Link><span aria-hidden="true">/</span><span aria-current="page">{project.title}</span></nav>
        <header className="case-hero"><div className="case-hero__copy"><span className="status-pill">{project.stageLabel}</span><p className="eyebrow">Case study / {String(project.order).padStart(2, '0')}</p><h1>{project.title}</h1><p className="case-hero__summary">{project.longSummary}</p><dl><div><dt>Role</dt><dd>{project.role}</dd></div><div><dt>Capabilities</dt><dd>{project.capabilities.join(' · ')}</dd></div><div><dt>Repository</dt><dd>{project.privateRepository ? 'Private repository' : project.repositoryUrl ? 'Public repository' : 'Link not supplied'}</dd></div></dl></div><ProjectVisual project={project} /></header>
      </div>

      <div className="case-nav-wrap"><nav className="case-nav" aria-label="On this case study"><span>Reading modes</span><a href="#overview">Overview</a><a href="#technical-deep-dive">Technical deep dive</a>{allSections.map((section) => <a key={section.id} href={`#${section.id}`}>{section.title}</a>)}</nav></div>

      <div className="page-shell case-body">
        <section id="overview" className="case-section case-overview"><div><span className="eyebrow">Overview</span><h2>The useful problem</h2></div><div><p className="lead">{project.problem}</p><h3>The response</h3><p>{project.solution}</p>{project.evidence?.map((evidence) => <div className="case-evidence" key={evidence.value}><strong>{evidence.value}</strong><span>{evidence.label}</span><p>{evidence.context}</p></div>)}</div></section>
        {project.overview.map((section) => <section id={section.id} className="case-section" key={section.id}><div><span className="eyebrow">Overview / {section.id.replaceAll('-', ' ')}</span><h2>{section.title}</h2></div><div className="prose">{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}{section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}</div></section>)}
        <div id="technical-deep-dive" className="technical-divider"><span className="eyebrow">Technical deep dive</span><h2>Decisions behind the interface.</h2><p>The full content remains in this document. These links are jumps, not hidden tabs.</p></div>
        {project.technical.map((section) => <section id={section.id} className="case-section" key={section.id}><div><span className="eyebrow">Technical / {section.id.replaceAll('-', ' ')}</span><h2>{section.title}</h2></div><div className="prose">{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}{section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}</div></section>)}
        <section className="case-section missing-register"><div><span className="eyebrow">Honest placeholder</span><h2>What is still missing</h2></div><div><p>This case study will grow when the real source material is supplied. Nothing below is represented by a fake asset or guessed value.</p><ul>{project.missing.map((item) => <li key={item}>{item}</li>)}</ul></div></section>
        <section className="case-stack"><span className="eyebrow">Known stack</span><ul>{project.stack.map((item) => <li key={item}>{item}</li>)}</ul></section>
        <nav className="case-next" aria-label="Next project"><span>Next case study</span><Link href={`/${locale}/projects/${next?.slug ?? projects[0]!.slug}`}><strong>{next?.title ?? projects[0]!.title}</strong><span aria-hidden="true">↗</span></Link></nav>
      </div>
    </article>
  )
}
