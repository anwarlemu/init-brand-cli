import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/react/lib/cn'

export interface NavigationMenuLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'title'> {
  href?: string
  /** The link's title. */
  title: string
  /** A line under it. */
  description?: string
  children?: ReactNode
}

export function NavigationMenuLink({ href, title, description, className, ...rest }: NavigationMenuLinkProps) {
  return (
    <a data-ds="navigation-menu-link" href={href} className={cn('rounded-control flex flex-col gap-1 p-3 -outline-offset-2 transition-[background-color] duration-160 ease-standard hover:bg-action-ghost-hover focus-visible:bg-action-ghost-hover', className)} {...rest}>
      <span className="type-ui-strong text-fg">{title}</span>
      {description && <span className="type-caption text-fg-muted">{description}</span>}
    </a>
  )
}

export default NavigationMenuLink
