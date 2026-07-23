'use client'

export function ThemeToggle({ compact = false }: { compact?: boolean }) {
  function toggleTheme() {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    document.documentElement.style.colorScheme = next
    localStorage.setItem('ilyas-theme', next)
    window.dispatchEvent(new CustomEvent('portfolio:theme', { detail: next }))
  }

  return (
    <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label="Switch color theme" title="Switch color theme">
      <span aria-hidden="true" className="theme-toggle__icon">◐</span>
      {!compact && <><span className="theme-toggle__light-label">Use dark theme</span><span className="theme-toggle__dark-label">Use light theme</span></>}
    </button>
  )
}
