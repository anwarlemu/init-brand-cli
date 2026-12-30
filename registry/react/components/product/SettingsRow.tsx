import type { ReactNode } from 'react'
import { cn } from '@/react/lib/cn'

export interface SettingsRowProps {
  label: string
  /** What the setting does. */
  text?: string
  /** The control: a button, a switch, a select, a value. */
  children?: ReactNode
  className?: string
}

export function SettingsRow({ label, text, children, className }: SettingsRowProps) {
  return (
    <div data-ds="settings-row" className={cn('flex min-h-14 w-full items-center justify-between gap-6 px-4 py-3 text-fg max-sm:flex-wrap', className)}>
      <div className="flex min-w-0 flex-col"><span className="type-ui-strong">{label}</span>{text && <span className="type-caption text-fg-muted">{text}</span>}</div>
      <div className="flex shrink-0 items-center gap-3 type-ui text-fg-soft">{children}</div>
    </div>
  )
}

export default SettingsRow
