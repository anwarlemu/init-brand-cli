import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '@/react/lib/cn'

export interface EmptyProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** What is missing. */
  title: string
  /** One muted line on how to fill it. */
  description?: string
  /** A 20px Phosphor icon. */
  icon?: ReactNode
}

export function Empty({ title, description, icon, className, children, ...rest }: EmptyProps) {
  return (
    <div data-ds="empty" className={cn('flex w-full flex-col items-center gap-2 relative plate-container rim-edge px-6 py-12 text-center', className)} {...rest}>
      {icon && <span className="mb-2 flex size-10 items-center justify-center notch-control bg-surface-subtle text-fg-accent" aria-hidden="true">{icon}</span>}
      <p className="type-heading-4 text-fg">{title}</p>
      {description && <p className="max-w-sm type-ui text-fg-muted">{description}</p>}
      {children && <div className="mt-4 flex flex-wrap justify-center gap-3">{children}</div>}
    </div>
  )
}

export default Empty
