import { Stamp, type StampProps } from '@/react/components/visuals/Stamp'
import { cn } from '@/react/lib/cn'

const LEANS = [-2, 1.6, -1, 2.4, -1.6]
const TONES = ['blue', 'cream', 'ink', 'beige', 'blue'] as const

export interface StampRowProps {
  /** Three to five stamps. Tones and leans are picked by place when left out. */
  stamps: Omit<StampProps, 'className'>[]
  /** row (side by side, a scroller on small screens) or pile (one large, two small). */
  layout?: 'row' | 'pile'
  className?: string
}

export function StampRow({ stamps, layout = 'row', className }: StampRowProps) {
  if (layout === 'pile') {
    const [a, b, c] = stamps
    return (
      <div data-ds="stamp-row" className={cn('relative aspect-[9/8] w-full max-w-150', className)}>
        {b && <div className="absolute top-0 right-[2%] w-[36%]"><Stamp tone="cream" lean={3} {...b} /></div>}
        {a && <div className="absolute top-[2%] left-0 w-[62%]"><Stamp tone="blue" lean={-2} {...a} /></div>}
        {c && <div className="absolute right-0 bottom-0 w-[43%]"><Stamp tone="ink" lean={2} {...c} /></div>}
      </div>
    )
  }
  return (
    <ul data-ds="stamp-row" role="list" className={cn('fade-x flex w-full gap-3 overflow-x-auto px-4 pt-6 pb-8 lg:gap-0 lg:overflow-visible lg:px-0', className)} style={{ scrollbarWidth: 'none' }}>
      {stamps.map((s, i) => <li key={s.title} className="relative w-64 shrink-0 md:w-78 lg:-mr-4 lg:w-auto lg:min-w-0 lg:flex-1 lg:last:mr-0"><Stamp tone={TONES[i % 5]} lean={LEANS[i % 5]} {...s} /></li>)}
    </ul>
  )
}

export default StampRow
