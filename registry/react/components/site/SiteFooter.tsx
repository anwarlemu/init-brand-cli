import { useId } from 'react'
import { LINED_WORDMARK as W, type SiteLink } from '@/lib/site'
import { cn } from '@/react/lib/cn'

export interface SiteFooterProps {
  links?: SiteLink[]
  /** The copyright line. */
  legal?: string
  /** The name drawn in lines across the bottom. */
  wordmark?: boolean
  className?: string
}

export function SiteFooter({ links = [], legal, wordmark = true, className }: SiteFooterProps) {
  const id = `ds-lines-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
  return (
    <footer data-ds="site-footer" className={cn('w-full overflow-hidden text-fg', className)}>
      <div className="mx-auto w-full max-w-(--ds-layout-page) px-(--ds-layout-gutter)">
        <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-4 border-t border-edge-strong pt-6">
          {legal && <p className="type-caption text-fg-soft">{legal}</p>}
          <ul role="list" className="flex flex-wrap gap-x-8 gap-y-2">{links.map((l) => <li key={l.label}><a href={l.href} className="type-caption text-fg-soft transition-[color] duration-160 ease-out hover:text-fg">{l.label}</a></li>)}</ul>
        </div>
        {wordmark && (
          <svg aria-hidden="true" viewBox={`0 0 ${W.width} ${W.height}`} className="mt-16 block w-full text-fg-accent">
            <clipPath id={id}><path d={W.letters} /></clipPath>
            <path clipPath={`url(#${id})`} d={W.lines} fill="none" stroke="currentColor" strokeWidth="0.35" />
          </svg>
        )}
      </div>
    </footer>
  )
}

export default SiteFooter
