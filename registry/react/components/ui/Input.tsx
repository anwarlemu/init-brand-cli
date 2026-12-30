import type { InputHTMLAttributes, Ref } from 'react'
import { cn } from '@/react/lib/cn'

export type InputSize = 'sm' | 'md' | 'lg'

const SIZES: Record<InputSize, string> = { sm: 'h-control-sm px-2.5', md: 'h-control-md px-3', lg: 'h-control-lg px-4' }

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** sm (40px), md (48px) or lg (56px); 28, 32 and 36px in a product surface. */
  size?: InputSize
  /** A red line (with the message beside it). */
  invalid?: boolean
  ref?: Ref<HTMLInputElement>
}

export function Input({ size = 'md', invalid, className, ...rest }: InputProps) {
  return (
    <input
      data-ds="input"
      {...rest}
      aria-invalid={invalid || undefined}
      className={cn('w-full min-w-0 notch-field border rim-edge-strong bg-surface-field type-ui text-fg outline-none transition-[background-color,box-shadow] duration-160 ease-out placeholder:text-fg-muted hover:not-disabled:not-focus-visible:bg-surface-hover focus-visible:rim-edge-focus focus-visible:rim-thick focus-visible:shadow-ds-field-focus aria-invalid:rim-edge-danger aria-invalid:bg-surface-danger disabled:cursor-not-allowed disabled:text-fg-faint max-md:text-input pointer-coarse:text-input', SIZES[size], className)}
    />
  )
}

export default Input
