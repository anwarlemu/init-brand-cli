'use client'
import { Fragment, type ElementType, type MouseEvent } from 'react'
import { CaretRightIcon } from '@phosphor-icons/react/ssr'
import { cn } from '@/react/lib/cn'

export interface Crumb {
  label: string
  href?: string
}
export interface BreadcrumbProps {
  /** The steps, the page last. */
  items: Crumb[]
  /** The trail's name for assistive tech. */
  label?: string
  /** A router link component for the steps back. */
  as?: ElementType
  onNavigate?: (crumb: Crumb, event: MouseEvent) => void
  className?: string
}

export function Breadcrumb({ items, label = 'Breadcrumb', as: Link = 'a', onNavigate, className }: BreadcrumbProps) {
  return (
    <nav data-ds="breadcrumb" className={cn('flex min-w-0 items-center gap-1.5 overflow-hidden type-ui', className)} aria-label={label}>
      {items.map((crumb, i) => (
        <Fragment key={i}>
          {i > 0 && <CaretRightIcon size={14} className="shrink-0 text-fg-faint rtl:-scale-x-100" aria-hidden="true" />}
          {i < items.length - 1
            ? <Link href={crumb.href ?? '#'} to={Link === 'a' ? undefined : crumb.href} className="shrink-0 text-fg-muted transition-[color] duration-160 ease-standard hover:text-fg" onClick={(event: MouseEvent) => onNavigate?.(crumb, event)}>{crumb.label}</Link>
            : <span className="min-w-0 truncate text-fg" aria-current="page">{crumb.label}</span>}
        </Fragment>
      ))}
    </nav>
  )
}

export default Breadcrumb
