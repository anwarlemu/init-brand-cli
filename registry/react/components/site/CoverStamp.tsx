import type { SiteAction } from '@/lib/site'
import { Button } from '@/react/components/ui/Button'
import { Logo } from '@/react/components/visuals/Logo'
import { ThreadArt } from '@/react/components/visuals/ThreadArt'
import { cn } from '@/react/lib/cn'

export interface CoverStampProps {
  /** The last line of the page. A line break in it is kept. */
  title: string
  action?: SiteAction
  /** Hold the threads still. */
  still?: boolean
  className?: string
}

export function CoverStamp({ title, action, still, className }: CoverStampProps) {
  return (
    <section data-ds="cover-stamp" data-thread-area="" className={cn('relative aspect-[4/5] w-full bg-(--ds-color-scrim) p-4 text-(--ds-color-white) md:aspect-[12/5] md:p-8', className)}>
      <div className="relative size-full">
        <span className="absolute inset-0 stamp-edge bg-stamp-ink" aria-hidden="true" />
        <div className="absolute inset-1 overflow-hidden"><ThreadArt art="curl" still={still} /></div>
        <div className="absolute inset-0 flex flex-col items-start p-8 md:p-16">
          <Logo tone="white" height={36} />
          <h2 className="mt-auto type-heading-1 whitespace-pre-line">{title}</h2>
          {action && <div className="mt-8"><Button href={action.href} variant={action.variant ?? 'inverse'}>{action.label}</Button></div>}
        </div>
      </div>
    </section>
  )
}

export default CoverStamp
