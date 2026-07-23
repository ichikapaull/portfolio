import type { Project } from '@/types/content'

export function ProjectVisual({ project, compact = false }: { project: Project; compact?: boolean }) {
  return (
    <div className={`project-visual project-visual--${project.theme}${compact ? ' project-visual--compact' : ''}`} role="img" aria-label={`${project.title} abstract system composition; no product screenshot is available yet.`}>
      <span className="project-visual__label">{project.title} / {String(project.order).padStart(2, '0')}</span>
      <div className="project-visual__path"><i /><i /><i /><i /></div>
      <strong>{project.capabilities[0]}</strong>
      <small>Visual placeholder<br />Real media pending</small>
    </div>
  )
}
