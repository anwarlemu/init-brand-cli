import type { HTMLAttributes } from 'react'
import { cn } from '@/react/lib/cn'

export type BadgeVariant = 'default' | 'info' | 'success' | 'caution' | 'danger'

const VARIANTS: Record<BadgeVariant, string> = {
	default: 'border-edge-strong text-fg-soft',
	info: 'border-transparent bg-surface-info text-fg-info',
	success: 'border-transparent bg-surface-success text-fg-success',
	caution: 'border-transparent bg-surface-caution text-fg-caution',
	danger: 'border-transparent bg-surface-danger text-fg-danger',
}

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** default (a thin line), info, success, caution or danger (a soft fill). */
  variant?: BadgeVariant
  /** A small dot in the same color before the word. */
  dot?: boolean
}

export function Badge({ variant = 'default', dot, className, children, ...rest }: BadgeProps) {
  return (
    <span data-ds="badge" className={cn('inline-flex h-5 shrink-0 items-center gap-1.5 border px-1.75 type-caption-strong whitespace-nowrap', VARIANTS[variant] ?? VARIANTS.default, className)} {...rest}>
      {dot && <span className="size-1.5 shrink-0 rounded-full bg-current" aria-hidden="true" />}
      {children}
    </span>
  )
}

export default Badge
