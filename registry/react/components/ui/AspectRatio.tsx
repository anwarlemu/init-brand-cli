import type { HTMLAttributes } from 'react'
import { cn } from '@/react/lib/cn'

export interface AspectRatioProps extends HTMLAttributes<HTMLDivElement> {
  /** Width over height (1 for a post, 4 / 5 for a story, 16 / 9 for a slide). */
  ratio?: number
}

export function AspectRatio({ ratio = 1, className, style, children, ...rest }: AspectRatioProps) {
  return (
    <div data-ds="aspect-ratio" className={cn('relative w-full overflow-hidden', className)} style={{ ...style, aspectRatio: String(ratio) }} {...rest}>
      {children}
    </div>
  )
}

export default AspectRatio
