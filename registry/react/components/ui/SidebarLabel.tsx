'use client'
import type { ReactNode } from 'react'
import { useSidebarCollapsed } from '@/react/components/ui/Sidebar'

export interface SidebarLabelProps {
  /** The group's name. */
  children?: ReactNode
}

export function SidebarLabel({ children }: SidebarLabelProps) {
  const collapsed = useSidebarCollapsed()
  return (
    <div data-ds="sidebar-label" className="pt-4 pb-2 first:pt-1">
      {collapsed ? <div className="mx-2 border-t border-edge" aria-hidden="true" /> : null}
      <p className={collapsed ? 'sr-only' : 'px-3 type-label text-fg-muted'}>{children}</p>
    </div>
  )
}

export default SidebarLabel
