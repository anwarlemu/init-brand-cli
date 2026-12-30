import type { Ref, TextareaHTMLAttributes } from 'react'
import { cn } from '@/react/lib/cn'

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** A red line (with the message under it). */
  invalid?: boolean
  /** Visible lines before it scrolls (4). */
  rows?: number
  ref?: Ref<HTMLTextAreaElement>
}

export function Textarea({ invalid, rows = 4, className, ...rest }: TextareaProps) {
  return (
    <textarea
      data-ds="textarea"
      {...rest}
      rows={rows}
      aria-invalid={invalid || undefined}
      className={cn('block w-full min-w-0 resize-y notch-field border rim-edge-strong bg-surface-field px-3 py-2.5 type-ui text-fg outline-none transition-[background-color,box-shadow] duration-160 ease-out placeholder:text-fg-muted hover:not-disabled:not-focus-visible:bg-surface-hover focus-visible:rim-edge-focus focus-visible:rim-thick focus-visible:shadow-ds-field-focus aria-invalid:rim-edge-danger aria-invalid:bg-surface-danger disabled:cursor-not-allowed disabled:text-fg-faint max-md:text-input pointer-coarse:text-input', className)}
    />
  )
}

export default Textarea
