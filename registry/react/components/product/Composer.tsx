'use client'
import { useRef, type KeyboardEvent, type ReactNode } from 'react'
import { useControllable } from '@/react/hooks/useControllable'
import { Button } from '@/react/components/ui/Button'
import { Kbd } from '@/react/components/ui/Kbd'
import { cn } from '@/react/lib/cn'

export interface ComposerProps {
  /** The field's name and its placeholder. */
  label?: string
  /** The button's words. */
  action?: string
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Called with the message on the button or Enter. Shift and Enter makes a new line. */
  onSend?: (message: string) => void
  /** A reply is being written: nothing can be sent. */
  busy?: boolean
  /** Buttons under the field, on the left. */
  children?: ReactNode
  className?: string
}

export function Composer({ label = 'Message Init', action = 'Ask Init', value, defaultValue = '', onValueChange, onSend, busy = false, children, className }: ComposerProps) {
  const [text, setText] = useControllable(value, defaultValue, onValueChange)
  const field = useRef<HTMLTextAreaElement | null>(null)
  const empty = !text.trim()
  function send() {
    if (empty || busy) return
    onSend?.(text.trim())
    setText('')
    field.current?.focus()
  }
  function onKeyDown(event: KeyboardEvent) {
    if (event.key !== 'Enter' || event.shiftKey || event.nativeEvent.isComposing) return
    event.preventDefault()
    send()
  }
  return (
    <div data-ds="composer" className={cn('flex w-full flex-col gap-2', className)}>
      <textarea ref={field} rows={3} aria-label={label} placeholder={label} value={text} onChange={(e) => setText(e.target.value)} onKeyDown={onKeyDown} className="block w-full resize-none notch-container border rim-edge-card bg-surface-raised p-3.5 type-body-lg shadow-ds-rest transition-[box-shadow] duration-160 ease-out text-fg outline-none placeholder:text-fg-muted focus-visible:rim-edge-focus focus-visible:rim-thick focus-visible:shadow-ds-field-focus max-md:text-input" />
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-1">{children}</div>
        <Button size="sm" disabled={empty || busy} onClick={send}>{action} <Kbd>↵</Kbd></Button>
      </div>
    </div>
  )
}

export default Composer
