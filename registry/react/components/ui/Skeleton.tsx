import type { HTMLAttributes } from 'react'
import { cn } from '@/react/lib/cn'
import { imageFit, type ImageSlot } from '@/lib/image'

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement>, ImageSlot {
  /** A circle (an avatar or a logo) in place of the square. */
  circle?: boolean
}

export function Skeleton({ circle, src, alt = '', fit, position, className, ...rest }: SkeletonProps) {
  const shape = circle ? 'rounded-full' : 'rounded-chip'
  if (src) {
    return (
      <div data-ds="skeleton" className={cn('overflow-hidden bg-surface-subtle', shape, className)} {...rest}>
        <img src={src} alt={alt} decoding="async" className="block size-full object-cover" style={imageFit({ fit, position })} />
      </div>
    )
  }
  return (
    <>
      <style href="ds-skeleton" precedence="ds">{css}</style>
      <div data-ds="skeleton" data-ds-placeholder="" aria-hidden="true" className={cn('ds-skeleton bg-surface-subtle', shape, className)} {...rest} />
    </>
  )
}

export default Skeleton

const css = `
.ds-skeleton { animation: ds-skeleton-breathe 2s var(--ds-easing-in-out) infinite; }
@keyframes ds-skeleton-breathe { 50% { opacity: 0.5; } }
@media (prefers-reduced-motion: reduce) { .ds-skeleton { animation: none; } }
`
