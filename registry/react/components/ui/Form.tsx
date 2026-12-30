'use client'
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'

export interface FormProps {
  /** A failure from the server, shown above the actions. */
  failure?: string
  /** The form's name for assistive tech. */
  label?: string
  /** It was sent (a submit button or Enter in a field). */
  onSubmit?: () => void
  /** The buttons at the end, the main one last. */
  actions?: ReactNode
  children?: ReactNode
  className?: string
}

export function Form({ failure, label, onSubmit, actions, children, className }: FormProps) {
  const form = useRef<HTMLFormElement | null>(null)
  const [sent, setSent] = useState(0)
  useEffect(() => {
    if (sent) form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
  }, [sent])
  function send(event: FormEvent) {
    event.preventDefault()
    onSubmit?.()
    setSent(n => n + 1)
  }
  return (
    <form data-ds="form" ref={form} className={className ? `flex flex-col gap-6 ${className}` : 'flex flex-col gap-6'} noValidate aria-label={label} onSubmit={send}>
      {children}
      {failure && <p className="rounded-container border border-edge-danger bg-surface-danger px-4 py-3 type-ui text-fg-danger" role="alert">{failure}</p>}
      {actions && <div className="flex flex-wrap items-center justify-end gap-2">{actions}</div>}
    </form>
  )
}

export default Form
