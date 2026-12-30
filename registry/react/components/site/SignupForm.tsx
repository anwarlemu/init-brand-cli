'use client'
import { useId, useState, type FormEvent } from 'react'
import { Button } from '@/react/components/ui/Button'
import { Input } from '@/react/components/ui/Input'
import { cn } from '@/react/lib/cn'

export interface SignupFormProps {
  /** The field's label. */
  label?: string
  placeholder?: string
  /** The button's words. */
  action?: string
  /** The line that takes the form's place once it is sent. */
  done?: string
  /** Called with the address. Return a promise that rejects with an Error to show its message. */
  onSubmit?: (email: string) => void | Promise<void>
  className?: string
}

export function SignupForm({ label = 'Work email', placeholder = 'you@company.com', action = 'Request early access', done = 'Thanks. We will write to you soon.', onSubmit, className }: SignupFormProps) {
  const id = useId()
  const [error, setError] = useState('')
  const [state, setState] = useState<'idle' | 'busy' | 'done'>('idle')
  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const email = String(new FormData(event.currentTarget).get('email') ?? '').trim()
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError('Enter a work email, like you@company.com.')
    setError('')
    setState('busy')
    try {
      await onSubmit?.(email)
      setState('done')
    } catch (e) {
      setState('idle')
      setError(e instanceof Error ? e.message : 'That did not go through. Try again.')
    }
  }
  if (state === 'done') return <p data-ds="signup-form" role="status" className={cn('type-body text-fg', className)}>{done}</p>
  return (
    <form data-ds="signup-form" noValidate onSubmit={send} className={cn('flex w-full max-w-100 flex-col items-start gap-6', className)}>
      <div className="flex w-full flex-col gap-2">
        <label htmlFor={id} className="type-caption-strong text-fg">{label}</label>
        <Input id={id} name="email" type="email" size="lg" autoComplete="email" placeholder={placeholder} invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} onInput={() => error && setError('')} />
        {error && <p id={`${id}-error`} role="alert" className="type-caption text-fg-danger">{error}</p>}
      </div>
      <Button type="submit" disabled={state === 'busy'}>{action}</Button>
    </form>
  )
}

export default SignupForm
