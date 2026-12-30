import type { SiteAction } from '@/lib/site'
import { Button } from '@/react/components/ui/Button'
import { Seal, type SealProps } from '@/react/components/visuals/Seal'
import { cn } from '@/react/lib/cn'

const KINDS = ['swirl', 'net', 'rays'] as const

export interface TrustPanelProps {
  title: string
  text?: string
  action?: SiteAction
  /** Up to three seals. Their drawings are picked by place when left out. */
  seals?: Omit<SealProps, 'className'>[]
  className?: string
}

export function TrustPanel({ title, text, action, seals = [], className }: TrustPanelProps) {
  return (
    <section data-ds="trust-panel" className={cn('relative plate-panel flex w-full flex-col gap-10 p-8 text-fg md:p-10 lg:flex-row lg:items-center lg:justify-between lg:gap-16', className)}>
      <div className="flex max-w-140 flex-col items-start">
        <h2 className="type-heading-3">{title}</h2>
        {text && <p className="mt-3 type-ui text-pretty text-fg-soft">{text}</p>}
        {action && <div className="mt-6"><Button href={action.href} variant={action.variant ?? 'secondary'}>{action.label}</Button></div>}
      </div>
      {seals.length > 0 && <div className="flex flex-wrap gap-4 md:gap-6">{seals.map((s, i) => <Seal key={s.title} kind={KINDS[i % 3]} {...s} />)}</div>}
    </section>
  )
}

export default TrustPanel
