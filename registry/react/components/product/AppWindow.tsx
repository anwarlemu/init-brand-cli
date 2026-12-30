import type { ReactNode } from 'react'
import { cn } from '@/react/lib/cn'

export interface AppWindowProps {
  /** The bar's words, on the left. */
  title: string
  /** A status or a button at the bar's end. */
  end?: ReactNode
  /** Down the left side (an AppRail). */
  rail?: ReactNode
  children?: ReactNode
  className?: string
}

export function AppWindow({ title, end, rail, children, className }: AppWindowProps) {
  return (
    <div data-ds="app-window" data-surface="window" className={cn('w-full lift-float text-fg', className)}>
      <div className="flex w-full overflow-hidden notch-panel border rim-edge-strong bg-surface-raised">
        {rail && <div className="shrink-0 border-r border-edge bg-surface-sunken max-md:hidden">{rail}</div>}
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex h-header shrink-0 items-center justify-between gap-4 border-b border-edge pr-8 pl-4"><span className="min-w-0 truncate type-ui-strong">{title}</span>{end}</div>
          <div className="flex min-h-0 flex-1 flex-col gap-4 p-6 max-md:p-4">{children}</div>
        </div>
      </div>
    </div>
  )
}

export default AppWindow
