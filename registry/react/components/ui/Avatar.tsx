'use client'
import { useState, type HTMLAttributes } from 'react'
import { cn } from '@/react/lib/cn'

export type AvatarSize = 'sm' | 'md' | 'lg'

const SIZES: Record<AvatarSize, string> = { sm: 'size-6 text-small', md: 'size-8 text-caption', lg: 'size-10 text-label' }

export interface AvatarProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** Whose it is: its initials, and the name for assistive tech. */
  name?: string
  /** A picture, cropped round. */
  src?: string
  /** sm (24px), md (32px) or lg (40px). */
  size?: AvatarSize
}

/** The first letters of the first two words. */
export function initials(name = '') {
  return name.trim().split(/\s+/).slice(0, 2).map((w) => w[0] ?? '').join('').toUpperCase()
}

export function Avatar({ name, src, size = 'md', className, ...rest }: AvatarProps) {
  const [failed, setFailed] = useState(false)
  return (
    <span
      data-ds="avatar"
      className={cn('inline-flex shrink-0 items-center justify-center overflow-hidden rounded-pill border border-edge bg-surface-subtle leading-none font-medium text-fg-accent-text select-none', SIZES[size] ?? SIZES.md, className)}
      role={name ? 'img' : undefined}
      aria-label={name}
      aria-hidden={name ? undefined : 'true'}
      {...rest}
    >
      {src && !failed ? <img src={src} alt="" className="size-full object-cover" onError={() => setFailed(true)} /> : initials(name)}
    </span>
  )
}

export default Avatar
