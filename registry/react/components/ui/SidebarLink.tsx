'use client'
import type { AnchorHTMLAttributes, ComponentType, ElementType } from 'react'
import { useSidebarCollapsed } from '@/react/components/ui/Sidebar'
import { cn } from '@/react/lib/cn'

export interface SidebarLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href?: string
  /** The page you are on. */
  active?: boolean
  /** A Phosphor icon. */
  icon?: ComponentType<{ size?: number, 'aria-hidden'?: boolean | 'true' }>
  /** A count at the end of the row. */
  status?: string
  /** A router link component in place of <a>. */
  as?: ElementType
}

export function SidebarLink({ href, active, icon: Icon, status, as: Link = 'a', className, children, ...rest }: SidebarLinkProps) {
  const collapsed = useSidebarCollapsed()
  return (
    <Link
      data-ds="sidebar-link"
      href={href}
      aria-current={active ? 'page' : undefined}
      className={cn(
        'flex h-row shrink-0 cursor-pointer rounded-control items-center gap-3 type-ui -outline-offset-2 transition-[background-color,color] duration-160 ease-standard max-md:h-control-touch',
        collapsed ? 'w-row justify-center px-0' : 'px-3',
        active ? 'bg-surface-selected text-fg-selected' : 'text-fg-soft hover:bg-action-ghost-hover hover:text-fg',
        className,
      )}
      {...rest}
    >
      {Icon && <span className={cn('flex shrink-0', active ? 'text-fg-selected' : 'text-fg-muted')}><Icon size={16} aria-hidden="true" /></span>}
      <span className={collapsed ? 'sr-only' : 'min-w-0 flex-1 truncate'}>{children}</span>
      {status && !collapsed && <span className={cn('type-caption tabular-nums', active ? 'text-fg-selected' : 'text-fg-muted')}>{status}</span>}
    </Link>
  )
}

export default SidebarLink
