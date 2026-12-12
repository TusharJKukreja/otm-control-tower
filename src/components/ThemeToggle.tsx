'use client'

import { useEffect, useState } from 'react'
import { Monitor, Moon, Sun } from 'lucide-react'

type Theme = 'light' | 'dark' | 'system'

function applyTheme(theme: Theme) {
  const dark = theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)
  document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  document.documentElement.style.colorScheme = dark ? 'dark' : 'light'
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>('system')

  useEffect(() => {
    const saved = window.localStorage.getItem('otm-control-tower-theme') as Theme | null
    const initial: Theme = saved === 'light' || saved === 'dark' || saved === 'system' ? saved : 'system'
    setTheme(initial)
    applyTheme(initial)
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const update = () => { if (initial === 'system') applyTheme('system') }
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  function cycleTheme() {
    const next: Theme = theme === 'light' ? 'dark' : theme === 'dark' ? 'system' : 'light'
    setTheme(next)
    window.localStorage.setItem('otm-control-tower-theme', next)
    applyTheme(next)
  }

  const Icon = theme === 'light' ? Sun : theme === 'dark' ? Moon : Monitor
  return (
    <button className="theme-toggle" type="button" onClick={cycleTheme} aria-label={`Theme: ${theme}. Click to change theme.`} title={`Theme: ${theme} (click to change)`}>
      <Icon size={16} />
      <span>{theme === 'system' ? 'System' : theme === 'dark' ? 'Dark' : 'Light'}</span>
    </button>
  )
}
