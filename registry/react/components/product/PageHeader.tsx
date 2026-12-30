import type { ReactNode } from 'react'
import { Logo } from '@/react/components/visuals/Logo'
import { cn } from '@/react/lib/cn'

export interface PageHeaderProps {
  title: string
  /** The page this one is under. */
  parent?: { label: string, href: string }
  /** The words of the button on the right that opens a chat about the page. */
  ask?: string
  onAsk?: () => void
  /** Buttons before it. */
  children?: ReactNode
  className?: string
}

export function PageHeader({ title, parent, ask, onAsk, children, className }: PageHeaderProps) {
  return (
    <header data-ds="page-header" className={cn('flex h-header w-full shrink-0 items-stretch justify-between gap-4 border-b border-edge pr-3.5 pl-5 text-fg max-md:pl-4', className)}>
      <div className="flex min-w-0 items-center gap-2 type-ui">
        {parent && <><a href={parent.href} className="shrink-0 text-fg-muted transition-[color] duration-160 ease-out hover:text-fg">{parent.label}</a><span className="text-fg-faint" aria-hidden="true">/</span></>}
        <h1 className="min-w-0 truncate type-ui-strong">{title}</h1>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        {children}
        {ask ? <button type="button" onClick={onAsk} className="flex h-7.5 cursor-pointer items-center gap-2 notch-control border rim-action-secondary-edge bg-action-secondary px-3 type-ui-strong text-action-secondary-fg shadow-ds-control transition-[background-color] duration-160 ease-out hover:bg-action-secondary-hover max-md:size-control-touch max-md:justify-center max-md:px-0"><Logo variant="mark" height={16} label="" /><span className="max-md:sr-only">{ask}</span></button> : null}
      </div>
    </header>
  )
}

export default PageHeader
