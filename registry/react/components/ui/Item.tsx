import { CaretRightIcon } from '@phosphor-icons/react/ssr'
import type { ReactNode } from 'react'
import { cn } from '@/react/lib/cn'

export type ItemVariant = 'default' | 'outline' | 'muted'
export type ItemSize = 'default' | 'sm'

const VARIANTS: Record<ItemVariant, string> = {
  default: 'rounded-container bg-transparent',
  outline: 'rounded-container border border-edge',
  muted: 'relative rounded-container plate-container rim-edge-card',
}
const SIZES: Record<ItemSize, string> = { default: 'gap-4 p-4', sm: 'gap-3 px-4 py-3' }

export interface ItemProps {
  /** The title. */
  title?: string
  /** A muted line under the title (two lines at most). */
  description?: string
  /** default (no fill), outline (a thin line box) or muted (the card's fill). */
  variant?: ItemVariant
  /** default or sm (tighter). */
  size?: ItemSize
  /** The whole row opens this. */
  href?: string
  /** A chevron at the end of a link row. */
  arrow?: boolean
  /** Before the title: an icon, a logo, a thumbnail. */
  media?: ReactNode
  /** At the end, on a row without href: buttons, a tag, a time. */
  actions?: ReactNode
  className?: string
  /** The title, in place of `title`. */
  children?: ReactNode
}

export function Item({ title, description, variant = 'default', size = 'default', href, arrow, media, actions, className, children }: ItemProps) {
  const classes = cn('group/item flex min-w-0 items-center', VARIANTS[variant] ?? VARIANTS.default, SIZES[size] ?? SIZES.default)
  const body = (
    <>
      {media && <span className="flex shrink-0 items-center justify-center text-fg-soft">{media}</span>}
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="truncate type-ui-strong text-fg">{children ?? title}</span>
        {description && <span className="line-clamp-2 type-ui text-fg-muted">{description}</span>}
      </span>
    </>
  )
  if (href) {
    return (
      <a data-ds="item" href={href} className={cn(classes, 'cursor-pointer transition-[background-color] duration-160 ease-standard hover:bg-action-ghost-hover', className)}>
        {body}
        {arrow && <CaretRightIcon size={16} className="shrink-0 text-fg-muted transition-[color] duration-160 ease-standard group-hover/item:text-fg" aria-hidden="true" />}
      </a>
    )
  }
  return (
    <div data-ds="item" className={cn(classes, className)}>
      {body}
      {actions && <span className="flex shrink-0 items-center gap-2">{actions}</span>}
    </div>
  )
}

export default Item
