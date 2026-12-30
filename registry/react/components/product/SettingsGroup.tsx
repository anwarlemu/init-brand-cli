import type { ReactNode } from 'react'
import { cn } from '@/react/lib/cn'

export interface SettingsGroupProps {
  title: string
  /** A button beside the title. */
  action?: ReactNode
  /** SettingsRow items. */
  children?: ReactNode
  className?: string
}

export function SettingsGroup({ title, action, children, className }: SettingsGroupProps) {
  return (
    <section data-ds="settings-group" className={cn('flex w-full flex-col gap-2 text-fg', className)}>
      <header className="flex min-h-control-sm items-center justify-between gap-4"><h2 className="type-heading-4">{title}</h2>{action}</header>
      <div className="relative plate-container rim-edge-strong [&>*+*]:border-t [&>*+*]:border-edge">{children}</div>
    </section>
  )
}

export default SettingsGroup
