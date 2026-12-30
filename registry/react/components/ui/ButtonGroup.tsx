import type { ReactNode } from 'react'
import { cn } from '@/react/lib/cn'

export interface ButtonGroupProps {
  /** The group's name for assistive tech. */
  label?: string
  /** Stacked. */
  vertical?: boolean
  className?: string
  children?: ReactNode
}

export function ButtonGroup({ label, vertical, className, children }: ButtonGroupProps) {
  return (
    <div data-ds="button-group" className={cn('ds-btngroup', className)} role="group" aria-label={label} data-vertical={vertical || undefined}>
      <style href="ds-button-group" precedence="ds">{css}</style>
      {children}
    </div>
  )
}

export default ButtonGroup

const css = `
.ds-btngroup { display: inline-flex; align-items: stretch; }
.ds-btngroup[data-vertical] { flex-direction: column; }
.ds-btngroup > * { position: relative; }
.ds-btngroup > :is(:hover, :focus-visible, :focus-within) { z-index: 1; }
.ds-btngroup:not([data-vertical]) > :not(:last-child) { --notch: 0px !important; border-start-end-radius: 0 !important; border-end-end-radius: 0 !important; margin-inline-end: -1px; }
.ds-btngroup:not([data-vertical]) > :not(:first-child) { border-start-start-radius: 0 !important; border-end-start-radius: 0 !important; }
.ds-btngroup[data-vertical] > :not(:first-child) { --notch: 0px !important; border-start-start-radius: 0 !important; border-start-end-radius: 0 !important; margin-block-start: -1px; }
.ds-btngroup[data-vertical] > :not(:last-child) { border-end-start-radius: 0 !important; border-end-end-radius: 0 !important; }
`
