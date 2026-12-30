import type { HTMLAttributes } from 'react'
import { cn } from '@/react/lib/cn'

export type BadgeVariant = 'default' | 'info' | 'success' | 'caution' | 'danger'

const VARIANTS: Record<BadgeVariant, string> = {
	default: 'border-edge-strong text-fg-soft',
	info: 'border-fg-info/(--ds-tint-ring) bg-surface-info text-fg-info',
	success: 'border-fg-success/(--ds-tint-ring) bg-surface-success text-fg-success',
	caution: 'border-fg-caution/(--ds-tint-ring) bg-surface-caution text-fg-caution',
	danger: 'border-fg-danger/(--ds-tint-ring) bg-surface-danger text-fg-danger',
}

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** default (a thin line), info, success, caution or danger (a soft fill). */
  variant?: BadgeVariant
  /** A small dot in the same color before the word. */
  dot?: boolean
}

export function Badge({ variant = 'default', dot, className, children, ...rest }: BadgeProps) {
  return (
    <span data-ds="badge" className={cn('inline-flex h-5 shrink-0 items-center gap-1.5 rounded-chip border px-1.75 type-caption-strong whitespace-nowrap', VARIANTS[variant] ?? VARIANTS.default, className)} {...rest}>
      {dot && <span className="size-1.5 shrink-0 rounded-full bg-current" aria-hidden="true" />}
      {children}
    </span>
  )
}

export default Badge
