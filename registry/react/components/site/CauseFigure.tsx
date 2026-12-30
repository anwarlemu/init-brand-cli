'use client'
import { useEffect, useRef, type CSSProperties } from 'react'
import { CAUSE_BANG, CAUSE_CSS, CAUSE_DRAWINGS, CAUSE_TICK, playCause, type CauseDrawing } from '@/lib/cause'
import { LOGO_PATHS } from '@/lib/logos'
import { cn } from '@/react/lib/cn'

export interface CauseFigureProps {
  /** The words over the first ticket. */
  start?: string
  /** The words over what was found. */
  end?: string
  /** Show the end without the animation. */
  still?: boolean
  className?: string
}

function Sign({ at }: { at: string }) {
  return <g transform={at}><path className="ds-cause-bang" d={CAUSE_BANG} /><path className="ds-cause-tick" d={CAUSE_TICK} /></g>
}

function Drawing({ of: d, className }: { of: CauseDrawing, className: string }) {
  return (
    <svg className={className} viewBox={d.view} aria-hidden="true">
      {['ds-cause-trace', 'ds-cause-live'].map((c) => (
        <g key={c} className={`ds-cause-threads ${c}`}>
          {d.threads.map((t) => <path key={t.d} d={t.d} pathLength={1} style={{ '--far': t.far } as CSSProperties} />)}
          <path className="ds-cause-out" d={d.out} pathLength={1} />
        </g>
      ))}
      {d.tickets.map((t, i) => <g key={t.tile} className={i ? 'ds-cause-ticket' : 'ds-cause-ticket ds-cause-first'} style={{ '--turn': t.turn, '--far': t.far } as CSSProperties}><g className="ds-cause-pop"><path className="ds-cause-tile" d={t.tile} /><Sign at={t.at} /></g></g>)}
      <svg x={d.mark.x} y={d.mark.y} width={d.mark.size} height={d.mark.size} viewBox="0 0 32 32"><path className="fill-(--ds-color-blue)" d={LOGO_PATHS.ground} />{LOGO_PATHS.bars.map((b) => <path key={b} className="fill-(--ds-color-white)" d={b} />)}</svg>
      <g className="ds-cause-found"><g className="ds-cause-pop"><path className="ds-cause-tile" d={d.cause.tile} /><Sign at={d.cause.at} /></g></g>
    </svg>
  )
}

export function CauseFigure({ start = 'One ticket.', end = 'One expired certificate.', still = false, className }: CauseFigureProps) {
  const figure = useRef<HTMLDivElement | null>(null)
  useEffect(() => {
    if (!figure.current || still) return
    return playCause(figure.current)
  }, [still])
  return (
    <>
      <style href="ds-cause" precedence="ds">{CAUSE_CSS}</style>
      <div data-ds="cause-figure" ref={figure} role="img" aria-label={`${start} ${end}`} className={cn('ds-cause', className)}>
        <div className="ds-cause-art">
          <p className="ds-cause-word ds-cause-before">{start}</p>
          <div className="ds-cause-plot"><Drawing of={CAUSE_DRAWINGS.wide} className="ds-cause-wide" /><Drawing of={CAUSE_DRAWINGS.narrow} className="ds-cause-narrow" /></div>
          <p className="ds-cause-word ds-cause-after">{end}</p>
        </div>
      </div>
    </>
  )
}

export default CauseFigure
