import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '@/react/lib/cn'

export interface KbdProps extends HTMLAttributes<HTMLElement> {
  children?: ReactNode
}

export const kbdClasses = 'inline-flex h-4.5 min-w-4.5 shrink-0 items-center justify-center gap-1 rounded-check border border-kbd-edge bg-kbd px-1 font-code text-small whitespace-nowrap text-fg-soft select-none'

export function Kbd({ className, children, ...rest }: KbdProps) {
  return <kbd data-ds="kbd" className={cn(kbdClasses, className)} {...rest}>{children}</kbd>
}

export default Kbd
