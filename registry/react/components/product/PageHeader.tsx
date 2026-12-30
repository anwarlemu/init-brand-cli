import type { ReactNode } from 'react'
import { Logo } from '@/react/components/visuals/Logo'
import { cn } from '@/react/lib/cn'

export interface PageHeaderProps {
  title: string
  /** The page this one is under. */
  parent?: { label: string, href: string }
  /** The words of the tab on the right that opens a chat about the page. */
  ask?: string
  onAsk?: () => void
  /** Buttons before the tab. */
  children?: ReactNode
  className?: string
}

export function PageHeader({ title, parent, ask, onAsk, children, className }: PageHeaderProps) {
  return (
    <header data-ds="page-header" className={cn('flex h-header w-full shrink-0 items-stretch justify-between gap-4 border-b border-edge bg-surface pl-4 text-fg', className)}>
      <div className="flex min-w-0 items-center gap-2 type-ui">
        {parent && <><a href={parent.href} className="shrink-0 text-fg-muted transition-[color] duration-160 ease-out hover:text-fg">{parent.label}</a><span className="text-fg-faint" aria-hidden="true">/</span></>}
        <h1 className="min-w-0 truncate type-ui-strong">{title}</h1>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        {children}
        {ask ? <button type="button" onClick={onAsk} className="flex h-full cursor-pointer items-center gap-2 border-l border-edge bg-surface-sunken px-4 type-ui -outline-offset-2 transition-[background-color] duration-160 ease-out hover:bg-action-ghost-hover"><Logo variant="mark" height={16} label="" />{ask}</button> : <span className="w-2" />}
      </div>
    </header>
  )
}

export default PageHeader
