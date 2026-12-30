import type { CSSProperties } from 'react'
import { LOGO_PATHS, LOGO_SIZE, type LogoVariant } from '@/lib/logos'
import { cn } from '@/react/lib/cn'

export type LogoTone = 'auto' | 'color' | 'ink' | 'white' | 'text'
export type LogoLoop = 'scan' | 'typing'

export interface LogoProps {
  /** mark (the n in its square) or horizontal (the lettering). */
  variant?: LogoVariant
  /** auto (the lettering in the text color, the mark in blue), color (blue), ink (night), white, or text (the color of the words around it). */
  tone?: LogoTone
  /** Height in px (28 is the site header's size). */
  height?: number
  /** Move the mark's three bars: scan while loading, typing while a reply is written. */
  loop?: LogoLoop
  /** The accessible name. */
  label?: string
  className?: string
}

const TONES: Record<LogoTone, { ground: string; bars: string; letters: string }> = {
  auto: { ground: 'fill-(--ds-color-blue)', bars: 'fill-(--ds-color-white)', letters: 'fill-fg' },
  color: { ground: 'fill-(--ds-color-blue)', bars: 'fill-(--ds-color-white)', letters: 'fill-(--ds-color-blue)' },
  ink: { ground: 'fill-(--ds-color-night)', bars: 'fill-(--ds-color-white)', letters: 'fill-(--ds-color-night)' },
  white: { ground: 'fill-(--ds-color-white)', bars: 'fill-(--ds-color-night)', letters: 'fill-(--ds-color-white)' },
  text: { ground: 'fill-current', bars: 'fill-surface', letters: 'fill-current' },
}

export function Logo({ variant = 'horizontal', tone = 'auto', height = 28, loop, label = 'Init', className }: LogoProps) {
  const size = LOGO_SIZE[variant] ?? LOGO_SIZE.horizontal
  const t = TONES[tone] ?? TONES.auto
  const style: CSSProperties = { height: `${height}px`, width: `${Math.round(((height * size.width) / size.height) * 100) / 100}px` }
  return (
    <>
      {loop && <style href="ds-logo" precedence="ds">{css}</style>}
      <svg data-ds="logo" data-loop={loop} role="img" aria-label={label} viewBox={`0 0 ${size.width} ${size.height}`} style={style} className={cn('block shrink-0', variant === 'mark' && '[clip-path:inset(0_round_var(--ds-radius-mark))]', className)}>
        {variant === 'mark'
          ? <><path className={t.ground} d={LOGO_PATHS.ground} />{LOGO_PATHS.bars.map((d) => <path key={d} className={cn('ds-logo-bar', t.bars)} d={d} />)}</>
          : <path className={t.letters} d={LOGO_PATHS.letters} />}
      </svg>
    </>
  )
}

export default Logo

const css = `
.ds-logo-bar { transform-box: fill-box; transform-origin: 50% 100%; }
.ds-logo-bar:nth-of-type(3) { transform-origin: 50% 50%; }
[data-loop='scan'] .ds-logo-bar { animation: ds-logo-scan 1800ms var(--ds-easing-in-out) infinite; }
[data-loop='scan'] .ds-logo-bar:nth-of-type(3) { animation-delay: 160ms; }
[data-loop='scan'] .ds-logo-bar:nth-of-type(4) { animation-delay: 320ms; }
@media (prefers-reduced-motion: no-preference) {
  [data-loop='typing'] .ds-logo-bar { animation: ds-logo-typing 2400ms var(--ds-easing-in-out) infinite; }
  [data-loop='typing'] .ds-logo-bar:nth-of-type(3) { animation-name: ds-logo-typing-arch; animation-delay: 80ms; }
  [data-loop='typing'] .ds-logo-bar:nth-of-type(4) { animation-delay: 160ms; }
}
@keyframes ds-logo-scan { 0%, 60%, 100% { opacity: 0.4; } 12%, 32% { opacity: 1; } }
@keyframes ds-logo-typing { 0%, 100% { transform: none; } 12%, 46%, 88% { transform: scaleY(0.22); } 30% { transform: translateY(-3.5px) scaleY(0.22); } }
@keyframes ds-logo-typing-arch { 0%, 100% { transform: none; } 12%, 46%, 88% { transform: translateY(14px) scaleX(0.364); } 30% { transform: translateY(10.5px) scaleX(0.364); } }
`
