'use client'

import { useState } from 'react'

export function ShareActions({ title }: { title: string }) {
  const [copied, setCopied] = useState(false)
  const encodedUrl = typeof window === 'undefined' ? '' : encodeURIComponent(window.location.href)
  const encodedTitle = encodeURIComponent(title)
  async function copy() { await navigator.clipboard.writeText(window.location.href); setCopied(true); window.setTimeout(() => setCopied(false), 1800) }
  return (
    <div className="share-actions" aria-label="Share this piece"><span>Share</span><a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`} target="_blank" rel="noreferrer">LinkedIn</a><a href={`https://x.com/intent/post?url=${encodedUrl}&text=${encodedTitle}`} target="_blank" rel="noreferrer">X</a><button type="button" onClick={copy}>{copied ? 'Copied' : 'Copy link'}</button><span className="sr-only" aria-live="polite">{copied ? 'Article link copied.' : ''}</span></div>
  )
}
