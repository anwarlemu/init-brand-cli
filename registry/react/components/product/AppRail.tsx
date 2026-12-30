import type { ComponentType, ReactNode } from 'react'
import { Logo } from '@/react/components/visuals/Logo'
import { cn } from '@/react/lib/cn'

export interface AppRailItem {
  id: string
  label: string
  href: string
  /** A Phosphor icon. */
  icon: ComponentType<{ size?: number, 'aria-hidden'?: boolean | 'true' }>
  /** A count on the icon's corner. */
  badge?: number
}

export interface AppRailProps {
  items: AppRailItem[]
  /** The id of the page that is open. */
  current?: string
  homeHref?: string
  /** At the bottom: search, the person. */
  children?: ReactNode
  className?: string
}

export function AppRail({ items, current, homeHref = '/', children, className }: AppRailProps) {
  return (
    <nav data-ds="app-rail" aria-label="Main" className={cn('flex h-full w-rail shrink-0 flex-col items-center gap-4 border-r border-edge bg-surface-sunken py-3', className)}>
      <a href={homeHref} aria-label="Init, home" className="flex h-6 items-center"><Logo height={18} /></a>
      <ul role="list" className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto fade-y" style={{ scrollbarWidth: 'none' }}>
        {items.map(({ icon: Icon, ...i }) => {
          const on = i.id === current
          return (
            <li key={i.id}>
              <a href={i.href} aria-current={on ? 'page' : undefined} className="group flex w-16 flex-col items-center gap-1 -outline-offset-2">
                <span className={cn('relative flex size-10 items-center justify-center transition-[background-color,color] duration-160 ease-out', on ? 'bg-action-primary text-action-primary-fg' : 'text-fg-soft group-hover:bg-action-ghost-hover group-hover:text-fg')}>
                  <Icon size={16} aria-hidden="true" />
                  {!!i.badge && <span className={cn('absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center px-1 text-small', on ? 'bg-surface-raised text-fg' : 'bg-surface-subtle text-fg-accent-text')}>{i.badge}</span>}
                </span>
                <span className={cn('type-small', on ? 'text-fg' : 'text-fg-muted')}>{i.label}</span>
              </a>
            </li>
          )
        })}
      </ul>
      {children}
    </nav>
  )
}

export default AppRail
