import { sealPaths, type SealKind } from '@/lib/threads'
import { cn } from '@/react/lib/cn'

export interface SealProps {
  /** swirl, net or rays. */
  kind?: SealKind
  /** The name in the middle. */
  title: string
  /** A word or two under it. */
  note?: string
  /** Turn slowly. */
  turning?: boolean
  className?: string
}

export function Seal({ kind = 'swirl', title, note, turning = true, className }: SealProps) {
  const s = sealPaths(kind)
  return (
    <>
      <style href="ds-seal" precedence="ds">{css}</style>
      <div data-ds="seal" className={cn('relative flex size-36 shrink-0 flex-col items-center justify-center text-center text-fg-accent', className)}>
        <svg aria-hidden="true" viewBox="-1000 -1000 2000 2000" className="absolute inset-0 size-full">
          <g className={turning ? 'ds-seal-turn' : undefined} fill={s.fill ? 'currentColor' : 'none'} stroke={s.fill ? 'none' : 'currentColor'} strokeWidth={s.width}>
            {s.turns.map((a) => <path key={a} d={s.d} transform={`rotate(${a})`} />)}
          </g>
        </svg>
        <strong className="relative type-label">{title}</strong>
        {note && <span className="relative type-small">{note}</span>}
      </div>
    </>
  )
}

export default Seal

const css = `
@media (prefers-reduced-motion: no-preference) { .ds-seal-turn { animation: ds-seal-turn 90s linear infinite; } }
@keyframes ds-seal-turn { to { transform: rotate(360deg); } }
`
