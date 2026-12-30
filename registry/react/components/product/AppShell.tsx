import type { ReactNode } from 'react'
import { cn } from '@/react/lib/cn'

export interface AppShellProps {
  /** Down the left side, on the wash (an AppRail). Hidden on a phone. */
  rail?: ReactNode
  /** The page, on the glass pane. */
  children?: ReactNode
  className?: string
}

export function AppShell({ rail, children, className }: AppShellProps) {
  return (
    <div data-ds="app-shell" data-surface="product" className={cn('relative wash flex h-full w-full overflow-hidden text-fg md:gap-2 md:py-2 md:pr-2', className)}>
      {rail && <div className="shrink-0 max-md:hidden">{rail}</div>}
      <div className="relative pane flex min-h-0 min-w-0 flex-1 overflow-hidden">{children}</div>
    </div>
  )
}

export default AppShell
