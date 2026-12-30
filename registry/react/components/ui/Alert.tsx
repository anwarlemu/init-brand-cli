import type { ReactNode } from 'react'
import { cn } from '@/react/lib/cn'

export type AlertVariant = 'default' | 'destructive'

const VARIANTS: Record<AlertVariant, string> = {
  default: 'text-fg',
  destructive: 'text-fg-danger',
}

const EDGES: Record<AlertVariant, string> = { default: 'rim-edge-card', destructive: 'tint-fg-danger' }

export interface AlertProps {
  /** The subject, in DM Sans. */
  title: ReactNode
  /** default, or destructive (red) for what broke. */
  variant?: AlertVariant
  /** A 16px Phosphor icon before it. */
  icon?: ReactNode
  /** A button at the end. */
  action?: ReactNode
  /** alert (read out at once) or status (polite). */
  role?: 'alert' | 'status'
  className?: string
  /** The line under the subject. */
  children?: ReactNode
}

export function Alert({ title, variant = 'default', icon, action, role = 'alert', className, children }: AlertProps) {
  return (
    <div data-ds="alert" role={role} className={cn('flex w-full items-start gap-3 relative plate-container p-4 max-sm:flex-wrap', EDGES[variant] ?? EDGES.default, className)}>
      {icon && <span className={cn('mt-0.5 flex shrink-0', VARIANTS[variant] ?? VARIANTS.default)} aria-hidden="true">{icon}</span>}
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <p className={cn('type-ui-strong', VARIANTS[variant] ?? VARIANTS.default)}>{title}</p>
        {children && <div className="type-ui text-fg-muted">{children}</div>}
      </div>
      {action && <div className="shrink-0 self-center max-sm:basis-full max-sm:pl-7">{action}</div>}
    </div>
  )
}

export default Alert
