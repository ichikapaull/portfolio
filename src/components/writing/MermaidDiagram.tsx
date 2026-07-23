'use client'

import { useEffect, useState } from 'react'

export function MermaidDiagram({ source, title, description }: { source: string; title: string; description: string }) {
  const [imageUrl, setImageUrl] = useState<string | null>(null)
  const [failed, setFailed] = useState(source.length > 12000)

  useEffect(() => {
    if (source.length > 12000) return
    let disposed = false
    let objectUrl: string | null = null
    void import('mermaid').then(async ({ default: mermaid }) => {
      mermaid.initialize({ startOnLoad: false, securityLevel: 'strict', htmlLabels: false, logLevel: 'fatal', theme: document.documentElement.dataset.theme === 'dark' ? 'dark' : 'neutral' })
      const id = `mermaid-${crypto.randomUUID()}`
      const rendered = await mermaid.render(id, source)
      if (disposed) return
      objectUrl = URL.createObjectURL(new Blob([rendered.svg], { type: 'image/svg+xml' }))
      setImageUrl(objectUrl)
    }).catch(() => { if (!disposed) setFailed(true) })
    return () => { disposed = true; if (objectUrl) URL.revokeObjectURL(objectUrl) }
  }, [source])

  return (
    <figure className="mermaid-figure">
      <figcaption><strong>{title}</strong><span>{description}</span></figcaption>
      {/* A generated Blob URL cannot use Next Image optimization. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {imageUrl && !failed ? <img src={imageUrl} alt={description} /> : <div className="diagram-fallback"><span>{failed ? 'Diagram unavailable' : 'Preparing diagram…'}</span><pre>{source}</pre></div>}
      <details><summary>View diagram source</summary><pre>{source}</pre></details>
    </figure>
  )
}
