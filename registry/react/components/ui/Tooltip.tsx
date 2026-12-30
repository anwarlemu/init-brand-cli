'use client'
import { useEffect, useId, useRef, type FocusEvent, type PointerEvent, type ReactNode } from 'react'
import { PopoverPanel } from '@/react/components/ui/PopoverPanel'
import { usePopover, type Align, type Side } from '@/react/hooks/usePopover'

let lastClosed = 0

export interface TooltipProps {
  /** The control's name. */
  text: string
  /** The side it shows on (it flips when there is no room). */
  side?: Side
  align?: Align
  /** One focusable trigger. */
  children?: ReactNode
}

const WAIT = 300

export function Tooltip({ text, side = 'bottom', align = 'center', children }: TooltipProps) {
  const pop = usePopover({ side, align, gap: 4, sticky: true })
  const id = `tip-${useId()}`
  const root = useRef<HTMLSpanElement | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useEffect(() => {
    const trigger = root.current?.firstElementChild as HTMLElement | null
    pop.anchor.current = trigger
    trigger?.setAttribute('aria-describedby', id)
  }, [id]) // eslint-disable-line react-hooks/exhaustive-deps
  const was = useRef(false)
  useEffect(() => {
    if (was.current && !pop.open) lastClosed = Date.now()
    was.current = pop.open
  }, [pop.open])
  useEffect(() => () => clearTimeout(timer.current), [])

  function enter(event: PointerEvent) {
    if (event.pointerType !== 'mouse' || pop.open) return
    clearTimeout(timer.current)
    if (Date.now() - lastClosed < WAIT) return void pop.show({ keyboard: true })
    timer.current = setTimeout(() => void pop.show(), WAIT)
  }
  function leave() {
    clearTimeout(timer.current)
    if (pop.open) lastClosed = Date.now()
    pop.hide()
  }
  function focus(event: FocusEvent) {
    if ((event.target as HTMLElement).matches(':focus-visible')) void pop.show({ keyboard: true })
  }
  return (
    <>
      <span data-ds="tooltip" ref={root} className="inline-flex" onPointerEnter={enter} onPointerLeave={leave} onPointerDown={leave} onFocus={focus} onBlur={leave}>
        {children}
      </span>
      <PopoverPanel data-ds="tooltip" id={id} pop={pop} tip role="tooltip">{text}</PopoverPanel>
    </>
  )
}

export default Tooltip
