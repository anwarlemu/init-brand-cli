import { LINED_WORDMARK as W, type SiteLink } from '@/lib/site'
import { ThemeToggle } from '@/react/components/site/ThemeToggle'
import { cn } from '@/react/lib/cn'

export interface SiteFooterProps {
  links?: SiteLink[]
  /** The copyright line. */
  legal?: string
  /** The button that switches between light and dark. */
  theme?: boolean
  /** The name drawn in lines across the bottom. */
  wordmark?: boolean
  className?: string
}

function Lettering({ lines, className }: { lines: string, className: string }) {
  return (
    <svg aria-hidden="true" viewBox={`0 0 ${W.width} ${W.height}`} preserveAspectRatio="xMidYMin slice" className={className}>
      <path d={lines} fill="none" stroke="currentColor" strokeWidth="1" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

export function SiteFooter({ links = [], legal, theme = false, wordmark = true, className }: SiteFooterProps) {
  return (
    <footer data-ds="site-footer" className={cn('w-full overflow-hidden text-fg', className)}>
      <div className="mx-auto w-full max-w-(--ds-layout-page) px-(--ds-layout-gutter)">
        <div className="flex flex-wrap items-center gap-x-8 border-t border-edge-strong pt-4">
          {legal && <p className="mr-auto flex h-11 items-center type-caption text-fg-soft">{legal}</p>}
          <ul role="list" className="flex flex-wrap gap-x-5 max-lg:order-last max-lg:w-full max-md:grid max-md:grid-cols-[repeat(3,auto)] max-md:justify-start max-md:gap-x-10 lg:gap-x-8">{links.map((l) => <li key={l.label}><a href={l.href} className="inline-flex h-11 items-center type-caption text-fg underline-offset-4 hover:underline">{l.label}</a></li>)}</ul>
          {theme && <ThemeToggle className="-mx-2.5" />}
        </div>
        {wordmark && <Lettering lines={W.phone} className="mx-auto block w-full text-lettering mt-10 aspect-[359/140] [mask-image:linear-gradient(var(--ds-color-night)_48%,transparent_96%)] md:hidden" />}
        {wordmark && <Lettering lines={W.lines} className="mx-auto block w-full text-lettering mt-16 hidden aspect-[359/140] [mask-image:linear-gradient(var(--ds-color-night)_48%,transparent_96%)] md:block lg:mt-8 lg:aspect-[359/100] lg:w-[81%] lg:[mask-image:linear-gradient(var(--ds-color-night)_76%,transparent)]" />}
      </div>
    </footer>
  )
}

export default SiteFooter
