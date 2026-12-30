import type { ReactNode } from 'react'
import { Button } from '@/react/components/ui/Button'
import { cn } from '@/react/lib/cn'

export interface SelectionBarProps {
  /** How many rows are selected. At 0 there is no bar. */
  count: number
  /** What the group of buttons is for, for assistive tech. */
  label?: string
  /** The words of the last button. */
  clear?: string
  onClear?: () => void
  /** Small secondary buttons: what to do with the selected rows. */
  children?: ReactNode
  className?: string
}

export function SelectionBar({ count, label = 'Actions for the selected rows', clear = 'Clear selection', onClear, children, className }: SelectionBarProps) {
  if (!count) return null
  return (
    <div data-ds="selection-bar" className={cn('pointer-events-none absolute inset-x-0 bottom-3 z-30 flex justify-center px-3', className)}>
      <div className="pointer-events-auto relative plate-float rim-edge-float paper-surface-overlay flex max-w-full py-1 pr-1 pl-3 text-fg">
        <div role="group" aria-label={label} className="flex min-w-0 items-center gap-2 overflow-x-auto p-1 fade-x" style={{ scrollbarWidth: 'none' }}>
          <span role="status" className="mr-1 shrink-0 type-ui-strong whitespace-nowrap text-fg-muted tabular-nums">{count} selected</span>
          {children}
          <Button size="sm" variant="ghost" onClick={onClear}>{clear}</Button>
        </div>
      </div>
    </div>
  )
}

export default SelectionBar
