import type { CSSProperties } from 'react'
import type { ThreadArtKind } from '@/lib/thread-art'
import type { ThreadPart } from '@/lib/threads'
import { ThreadArt } from '@/react/components/visuals/ThreadArt'
import { cn } from '@/react/lib/cn'

export type StampTone = 'blue' | 'cream' | 'ink' | 'beige'

const TONES: Record<StampTone, { sheet: string; paper: string; ink: string }> = {
  blue: { sheet: 'bg-stamp-blue', paper: 'paper-stamp-blue', ink: 'text-(--ds-color-white)' },
  cream: { sheet: 'bg-stamp-cream', paper: 'paper-stamp-cream', ink: 'text-(--ds-color-night)' },
  ink: { sheet: 'bg-stamp-ink', paper: 'paper-stamp-ink', ink: 'text-(--ds-color-white)' },
  beige: { sheet: 'bg-stamp-beige', paper: 'paper-stamp-beige', ink: 'text-(--ds-color-night)' },
}
const OBJECTS = ['lock', 'key', 'laptop', 'licenses', 'servers']

export interface StampProps {
  /** One or two words at the top. */
  title: string
  /** A short sentence at the bottom. */
  text?: string
  /** The drawing: an object, a wave or your own parts. */
  art?: ThreadArtKind | ThreadPart[]
  /** blue, cream, ink or beige. */
  tone?: StampTone
  /** How far it leans, in degrees. It straightens under the pointer. */
  lean?: number
  /** Hold the drawing still. */
  still?: boolean
  className?: string
}

export function Stamp({ title, text, art = 'lock', tone = 'blue', lean = 0, still, className }: StampProps) {
  const t = TONES[tone] ?? TONES.blue
  const object = typeof art !== 'string' || OBJECTS.includes(art)
  return (
    <>
      <style href="ds-stamp" precedence="ds">{css}</style>
      <article data-ds="stamp" data-thread-area="" className={cn('ds-stamp relative aspect-[428/548] w-full', t.ink, className)} style={{ '--lean': `${lean}deg` } as CSSProperties}>
        <div className="ds-stamp-card absolute inset-0">
          <span className="ds-stamp-sheet absolute inset-0" aria-hidden="true"><span className={cn('absolute inset-0 stamp-edge', t.sheet)} /></span>
          <div className={cn('absolute overflow-hidden', object ? 'inset-x-1 top-14 bottom-17' : 'inset-1')}><ThreadArt art={art} still={still} className={t.paper} /></div>
          <h3 className="absolute inset-x-6 top-6 type-heading-4">{title}</h3>
          {text && <p className="absolute right-8 bottom-6 left-6 type-ui text-balance">{text}</p>}
        </div>
      </article>
    </>
  )
}

export default Stamp

const css = `
.ds-stamp-card { rotate: var(--lean, 0deg); transition: translate var(--ds-duration-lift) var(--ds-easing-out), rotate var(--ds-duration-lift) var(--ds-easing-out); }
.ds-stamp-sheet { filter: drop-shadow(0 1px 1px var(--ds-color-stamp-shade)) drop-shadow(0 6px 12px var(--ds-color-stamp-shade)); }
@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) { .ds-stamp:hover .ds-stamp-card { rotate: 0deg; translate: 0 -12px; } }
`
