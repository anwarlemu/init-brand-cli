import type { LabelHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/react/lib/cn'

export interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  /** A muted note after the label, such as "Optional". */
  hint?: string
  children?: ReactNode
}

export function Label({ hint, className, children, ...rest }: LabelProps) {
  return <label data-ds="label" {...rest} className={cn('inline-flex items-baseline gap-1.5 type-label text-fg-soft', className)}>{children}{hint && <span className="text-fg-muted">{hint}</span>}</label>
}

export default Label
