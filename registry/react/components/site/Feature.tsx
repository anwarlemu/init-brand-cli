import type { ReactNode } from 'react'
import { cn } from '@/react/lib/cn'

export interface FeatureProps {
  /** A number in a blue tile over the label. */
  number?: number
  /** A word or two over the headline, in blue. */
  label?: string
  title: string
  text?: string
  /** Short lines under the paragraph. */
  points?: string[]
  /** The picture on the left. */
  flip?: boolean
  /** The picture: a window, a stamp, a chat. */
  children?: ReactNode
  className?: string
}

export function Feature({ number, label, title, text, points = [], flip = false, children, className }: FeatureProps) {
  return (
    <div data-ds="feature" className={cn('grid w-full items-center gap-12 lg:gap-16', flip ? 'lg:grid-cols-[3fr_2fr]' : 'lg:grid-cols-[2fr_3fr]', className)}>
      <div className={cn('flex flex-col items-start', flip && 'lg:order-last')}>
        {number !== undefined && <span className="mb-6 flex size-10 items-center justify-center notch-control bg-action-primary type-ui text-action-primary-fg">{number}</span>}
        {label && <p className="mb-4 type-label text-fg-accent">{label}</p>}
        <h2 className="type-heading-2 text-fg">{title}</h2>
        {text && <p className="mt-6 max-w-115 type-body text-pretty text-fg-soft">{text}</p>}
        {points.length > 0 && <ul role="list" className="mt-6 flex flex-col gap-3">{points.map((p) => <li key={p} className="flex items-center gap-3 type-ui text-fg"><span className="size-2 shrink-0 bg-action-primary" aria-hidden="true" />{p}</li>)}</ul>}
      </div>
      <div className="min-w-0">{children}</div>
    </div>
  )
}

export default Feature
