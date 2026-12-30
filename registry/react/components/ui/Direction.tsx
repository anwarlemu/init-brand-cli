'use client'
import type { ReactNode } from 'react'
import { DirectionContext, type Dir } from '@/react/hooks/useDirection'

export interface DirectionProps {
  /** ltr or rtl. */
  dir?: Dir
  children?: ReactNode
}

export function Direction({ dir = 'ltr', children }: DirectionProps) {
  return (
    <DirectionContext.Provider value={dir}>
      <style href="ds-direction" precedence="ds">{css}</style>
      <div data-ds="direction" className="ds-dir" dir={dir}>{children}</div>
    </DirectionContext.Provider>
  )
}

export default Direction

const css = `
.ds-dir :is(pre, code, kbd) { direction: ltr; unicode-bidi: isolate; }
`
