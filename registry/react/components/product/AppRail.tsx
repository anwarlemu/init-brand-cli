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
    <nav data-ds="app-rail" aria-label="Main" className={cn('flex h-full w-rail shrink-0 flex-col items-center gap-2 pt-1 pb-1 pl-2', className)}>
      <a href={homeHref} aria-label="Init, home" className="flex h-6 shrink-0 items-center"><Logo height={20} /></a>
      <span className="h-px w-6 shrink-0 bg-edge" aria-hidden="true" />
      <ul role="list" className="flex min-h-0 w-full flex-1 flex-col items-center gap-1.5 overflow-x-hidden overflow-y-auto pt-0.5 fade-y" style={{ scrollbarWidth: 'none' }}>
        {items.map(({ icon: Icon, ...i }) => {
          const on = i.id === current
          return (
            <li key={i.id}>
              <a href={i.href} aria-current={on ? 'page' : undefined} className="group flex w-16 flex-col items-center gap-0.5 rounded-frame -outline-offset-2">
                <span className={cn('relative flex size-10 items-center justify-center rounded-frame transition-[background-color,color] duration-160 ease-out', on ? 'bg-tile text-action-primary-fg shadow-ds-tile frost-tile' : 'text-fg-soft group-hover:bg-action-ghost-hover group-hover:text-fg')}>
                  <Icon size={20} aria-hidden="true" />
                  {!!i.badge && <span className="absolute top-0.5 right-0 flex h-4 min-w-4 items-center justify-center rounded-pill border border-kbd-edge bg-surface-solid px-1 text-small font-medium text-fg tabular-nums">{i.badge}</span>}
                </span>
                <span className={cn('type-small font-medium', on ? 'text-fg' : 'text-fg-muted group-hover:text-fg')}>{i.label}</span>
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
