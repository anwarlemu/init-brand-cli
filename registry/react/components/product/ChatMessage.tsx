import type { ReactNode } from 'react'
import { Avatar } from '@/react/components/ui/Avatar'
import { Logo } from '@/react/components/visuals/Logo'
import { cn } from '@/react/lib/cn'

export interface ChatMessageProps {
  /** init or person. A person's message sits on a soft fill. */
  from?: 'init' | 'person'
  /** Who wrote it. */
  name?: string
  time?: string
  /** Init is still writing: its mark moves. */
  writing?: boolean
  /** The message, and buttons or a card under it. */
  children?: ReactNode
  className?: string
}

export function ChatMessage({ from = 'init', name, time, writing = false, children, className }: ChatMessageProps) {
  const init = from === 'init'
  return (
    <article data-ds="chat-message" className={cn('flex w-full items-start gap-3 text-fg', className)}>
      {init ? <Logo variant="mark" height={24} label="" loop={writing ? 'typing' : undefined} /> : <Avatar name={name} size="sm" />}
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <p className="flex h-6 items-center gap-2"><span className="type-ui-strong">{name ?? 'Init'}</span>{time && <time className="type-caption text-fg-muted">{time}</time>}</p>
        <div className={cn('flex flex-col items-start gap-3 type-body text-fg', !init && 'rounded-container rounded-tl-check bg-surface-subtle px-3 py-2')}>{writing && !children ? <span role="status" className="text-fg-muted">Writing…</span> : children}</div>
      </div>
    </article>
  )
}

export default ChatMessage
