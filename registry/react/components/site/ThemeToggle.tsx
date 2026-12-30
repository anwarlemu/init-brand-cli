'use client'
import { useEffect, useState } from 'react'
import { flipTheme, THEME_BUTTON, THEME_FACE, THEME_MOON, THEME_SUN, watchTheme, type ThemeMode } from '@/lib/theme-mode'
import { cn } from '@/react/lib/cn'

export interface ThemeToggleProps {
  className?: string
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const [theme, setTheme] = useState<ThemeMode | null>(null)
  useEffect(() => watchTheme(setTheme), [])
  return (
    <button data-ds="theme-toggle" type="button" aria-label={theme ? `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode` : 'Switch between light and dark mode'} className={cn(THEME_BUTTON, className)} onClick={(event) => flipTheme(event.detail > 0)}>
      <span className={THEME_FACE}>
        <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path className="hidden [[data-theme=dark]_&]:block" d={THEME_SUN} />
          <path className="[[data-theme=dark]_&]:hidden" d={THEME_MOON} />
        </svg>
      </span>
    </button>
  )
}

export default ThemeToggle
