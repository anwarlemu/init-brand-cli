'use client'
import { createContext, useContext, type HTMLAttributes, type ReactNode } from 'react'
import { SidebarSimpleIcon } from '@phosphor-icons/react/ssr'
import { useControllable } from '@/react/hooks/useControllable'
import { cn } from '@/react/lib/cn'

export interface SidebarProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /** The navigation's name for assistive tech. */
  label?: string
  /** The logo or workspace, at the top. */
  head?: ReactNode
  /** The account, at the foot. */
  foot?: ReactNode
  /** Shows the button that folds it to icons. */
  collapsible?: boolean
  /** Folded to icons (with onCollapsedChange). */
  collapsed?: boolean
  defaultCollapsed?: boolean
  onCollapsedChange?: (collapsed: boolean) => void
  className?: string
  children?: ReactNode
}

/** Whether the sidebar around a link or label is folded to icons. */
export const SidebarContext = createContext(false)
export const useSidebarCollapsed = () => useContext(SidebarContext)

export function Sidebar({ label = 'Main', head, foot, collapsible, collapsed: given, defaultCollapsed = false, onCollapsedChange, className, children, ...rest }: SidebarProps) {
  const [collapsed, setCollapsed] = useControllable(given, defaultCollapsed, onCollapsedChange)
  const Icon = collapsed ? SidebarSimpleIcon : SidebarSimpleIcon
  return (
    <nav data-ds="sidebar" aria-label={label} data-collapsed={collapsed || undefined} className={cn('flex h-full shrink-0 flex-col border-r border-edge bg-surface', collapsed ? 'w-16' : 'w-(--ds-layout-rail)', className)} {...rest}>
      {(head || collapsible) && (
        <div className={cn('flex h-14 shrink-0 items-center gap-2 border-b border-edge px-3', collapsed ? 'justify-center' : 'justify-between')}>
          {head && !collapsed && <div className="flex min-w-0 flex-1 items-center pl-1">{head}</div>}
          {collapsible && (
            <button type="button" className="rounded-control inline-flex size-control-md shrink-0 cursor-pointer items-center justify-center text-fg-muted transition-[background-color,color] duration-160 ease-standard hover:bg-action-ghost-hover hover:text-fg" aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} aria-expanded={!collapsed} onClick={() => setCollapsed(!collapsed)}>
              <Icon size={16} aria-hidden="true" />
            </button>
          )}
        </div>
      )}
      <SidebarContext.Provider value={collapsed}>
        <div className="flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto p-3 fade-y">{children}</div>
      </SidebarContext.Provider>
      {foot && <div className={cn('shrink-0 border-t border-edge p-3', collapsed && 'hidden')}>{foot}</div>}
    </nav>
  )
}

export default Sidebar
