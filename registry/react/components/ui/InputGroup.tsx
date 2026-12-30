import type { InputHTMLAttributes, ReactNode, Ref } from 'react'
import { cn } from '@/react/lib/cn'

export type InputGroupSize = 'sm' | 'md' | 'lg'

const SIZES: Record<InputGroupSize, string> = { sm: 'h-control-sm gap-1.5 px-2.5', md: 'h-control-md gap-2 px-3', lg: 'h-control-lg gap-2 px-4' }
const END: Record<InputGroupSize, string> = { sm: 'has-[button]:-mr-1.5', md: 'has-[button]:-mr-2', lg: 'has-[button]:-mr-3' }

export interface InputGroupProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** What sits before the text: an icon, a prefix. */
  start?: ReactNode
  /** What sits after the text: a unit, a count, a small button. */
  end?: ReactNode
  /** sm (40px), md (48px) or lg (56px); 28, 32 and 36px in a product surface. */
  size?: InputGroupSize
  /** A red line (with the message beside it). */
  invalid?: boolean
  ref?: Ref<HTMLInputElement>
}

export function InputGroup({ start, end, size = 'md', invalid, className, ...rest }: InputGroupProps) {
  return (
    <div
      data-ds="input-group"
      data-invalid={invalid || undefined}
      className={cn('flex w-full min-w-0 items-center notch-field border rim-edge-strong bg-surface-field text-fg transition-[background-color,box-shadow] duration-160 ease-out hover:not-has-[input:disabled]:bg-surface-hover has-[input:focus-visible]:rim-edge-focus has-[input:focus-visible]:rim-thick has-[input:focus-visible]:shadow-ds-field-focus data-invalid:rim-edge-danger data-invalid:bg-surface-danger has-[input:disabled]:cursor-not-allowed', SIZES[size], className)}
    >
      {start && <span className="flex shrink-0 items-center gap-1.5 type-ui text-fg-muted">{start}</span>}
      <input {...rest} aria-invalid={invalid || undefined} className="h-full w-full min-w-0 flex-1 bg-transparent type-ui text-fg outline-none placeholder:text-fg-muted disabled:cursor-not-allowed disabled:text-fg-faint max-md:text-input pointer-coarse:text-input" />
      {end && <span className={cn('flex shrink-0 items-center gap-1.5 type-ui text-fg-muted', END[size])}>{end}</span>}
    </div>
  )
}

export default InputGroup
