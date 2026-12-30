import type { ReactNode } from 'react'
import type { SiteAction } from '@/lib/site'
import type { RibbonRoute } from '@/lib/ribbon'
import { Button } from '@/react/components/ui/Button'
import { Ribbon } from '@/react/components/visuals/Ribbon'
import { cn } from '@/react/lib/cn'

export interface HeroProps {
  /** The headline. A line break in it is kept. */
  title: string
  /** The paragraph. */
  text?: string
  /** One or two buttons: the first is filled, the second a thin line. */
  actions?: SiteAction[]
  /** Where the ribbon runs, or false for none. */
  ribbon?: RibbonRoute | false
  /** No ground of its own, when a page's ribbon runs behind it. */
  clear?: boolean
  /** Above the words, at the top of the section (a header). */
  children?: ReactNode
  className?: string
}

export function Hero({ title, text, actions = [], ribbon = 'lead', clear = false, children, className }: HeroProps) {
  return (
    <section data-ds="hero" className={cn('relative isolate flex min-h-160 w-full flex-col overflow-hidden text-fg md:min-h-225', clear ? 'z-1' : 'bg-surface bg-lead', className)}>
      {ribbon && <Ribbon route={ribbon} className="-z-1" />}
      {children}
      <div className="mx-auto mt-auto flex w-full max-w-(--ds-layout-page) flex-col items-start px-(--ds-layout-gutter) pt-64 pb-16">
        <h1 className="type-hero whitespace-pre-line">{title}</h1>
        {text && <p className="mt-8 max-w-(--ds-layout-measure) type-body-lg text-pretty text-fg-soft">{text}</p>}
        {actions.length > 0 && <div className="mt-8 flex flex-wrap gap-3">{actions.map((a, i) => <Button key={a.label} href={a.href} variant={a.variant ?? (i ? 'secondary' : 'primary')}>{a.label}</Button>)}</div>}
      </div>
    </section>
  )
}

export default Hero
