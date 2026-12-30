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
    <section data-ds="cover-stamp" data-thread-area="" className={cn('@container relative aspect-[4/5] w-full bg-cover-frame p-4 text-cover-fg shadow-ds-cover md:aspect-video lg:aspect-[36/13] md:p-8', className)}>
      <div className="relative size-full">
        <div className="absolute inset-0 stamp-edge bg-cover-paper [--pitch:4cqw] md:[--pitch:2.5cqw]" aria-hidden="true">
          <div className="absolute inset-[calc(var(--edge)*-1)] text-cover-thread"><ThreadArt art="curl" still={still} /></div>
        </div>
        <div className="absolute inset-0 flex flex-col items-start p-8 pb-7 md:p-12 md:pb-10 lg:px-16">
          <Logo tone="text" height={26} />
          <h2 className="mt-auto type-heading-1 leading-10 whitespace-pre-line md:leading-16">{title}</h2>
          {action && <div className="mt-8"><Button href={action.href} variant={action.variant ?? 'primary'}>{action.label}</Button></div>}
        </div>
      </div>
    </section>
  )
}

export default CoverStamp
