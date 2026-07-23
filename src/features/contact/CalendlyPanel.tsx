'use client'

import { useState } from 'react'

export function CalendlyPanel({ url }: { url?: string }) {
  const [active, setActive] = useState(false)
  if (!url) return <div className="calendar-unavailable"><strong>Scheduling link not configured yet.</strong><p>Email is the active way to start a conversation.</p></div>
  return (
    <div className="calendar-panel">
      <p>Calendly is a third-party service. Its page loads only after you choose to open it.</p>
      {!active ? <div className="button-row"><button className="button" type="button" onClick={() => setActive(true)}>Load scheduling calendar</button><a className="button" href={url} target="_blank" rel="noreferrer">Open Calendly in a new tab</a></div> : <iframe title="Schedule a conversation with Ilyas Dal" src={url} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" />}
    </div>
  )
}
