'use client'
import { useEffect, useRef } from 'react'
import { mountRibbon, type RibbonPoint, type RibbonRoute } from '@/lib/ribbon'
import { cn } from '@/react/lib/cn'

export interface RibbonProps {
  /** Where the band runs: lead (a page's first screen), side, cross, rise or close; your own points; or page, which follows the sections marked data-ribbon. */
  route?: RibbonRoute | 'page' | RibbonPoint[]
  /** The softer colors of the day sections. */
  day?: boolean
  /** The grain over the color. */
  grain?: boolean
  /** Light runs along the threads from the pointer. */
  interactive?: boolean
  /** Hold still. */
  still?: boolean
  /** How many threads (46 on a wide box, 30 on a narrow one). */
  threads?: number
  /** The band's width against its default. */
  scale?: number
  className?: string
}

export function Ribbon({ route = 'lead', day = false, grain = true, interactive = true, still = false, threads, scale = 1, className }: RibbonProps) {
  const host = useRef<HTMLDivElement | null>(null)
  const key = typeof route === 'string' ? route : JSON.stringify(route)
  useEffect(() => {
    if (!host.current) return
    return mountRibbon(host.current, { route: key.startsWith('[') ? JSON.parse(key) as RibbonPoint[] : key as RibbonRoute | 'page', day, grain, interactive, still, threads, scale })
  }, [key, day, grain, interactive, still, threads, scale])
  return <div data-ds="ribbon" ref={host} aria-hidden="true" className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)} />
}

export default Ribbon
