import type { AnchorHTMLAttributes, ButtonHTMLAttributes, Ref } from 'react'
import { cn } from '@/react/lib/cn'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'inverse'
export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'form'

const VARIANTS: Record<ButtonVariant, string> = {
	primary: 'rim-action-primary-edge bg-action-primary text-action-primary-fg hover:not-disabled:bg-action-primary-hover active:not-disabled:bg-action-primary-press',
	secondary: 'rim-action-secondary-edge bg-action-secondary text-action-secondary-fg shadow-ds-control hover:not-disabled:rim-action-secondary-edge-hover hover:not-disabled:bg-action-secondary-hover',
	ghost: 'rim-transparent bg-transparent text-fg-soft hover:not-disabled:bg-action-ghost-hover hover:not-disabled:text-fg',
	danger: 'rim-action-secondary-edge bg-action-secondary text-fg-danger shadow-ds-control hover:not-disabled:rim-edge-danger hover:not-disabled:bg-surface-danger',
	inverse: 'rim-transparent bg-(--ds-color-white) text-(--ds-color-night) hover:not-disabled:bg-(--ds-color-tint)',
}
const SIZES: Record<ButtonSize, string> = {
	xs: 'h-control-xs gap-1.5 type-label-sm',
	sm: 'h-control-sm gap-1.5 type-label-sm',
	md: 'h-control-md gap-2 type-label',
	lg: 'h-control-lg gap-2 type-label',
	form: 'h-control-form gap-2 type-label',
}
const PADDING: Record<ButtonSize, string> = { xs: 'px-(--ds-pad-xs)', sm: 'px-(--ds-pad-sm)', md: 'px-(--ds-pad-md)', lg: 'px-(--ds-pad-lg)', form: 'px-(--ds-pad-md)' }
const SQUARE: Record<ButtonSize, string> = { xs: 'w-control-xs px-0', sm: 'w-control-sm px-0', md: 'w-control-md px-0', lg: 'w-control-lg px-0', form: 'w-control-form px-0' }

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
  /** primary (blue), secondary (a thin line), ghost (bare), danger (a thin line, red words) or inverse (white, for blue and night grounds). */
  variant?: ButtonVariant
  /** xs (32px), sm (40px), md (48px), lg (56px) or form (56px, for a field's row). In a product surface: 24, 28, 32, 36 and 36px. */
  size?: ButtonSize
  /** A square icon button: put its name in aria-label. */
  icon?: boolean
  /** Renders a link, or a disabled button when `disabled` is set. */
  href?: string
  type?: 'button' | 'submit' | 'reset'
  ref?: Ref<HTMLButtonElement & HTMLAnchorElement>
}

export function buttonClasses({ variant = 'primary', size = 'md', icon }: Pick<ButtonProps, 'variant' | 'size' | 'icon'> = {}) {
  return cn('inline-flex shrink-0 cursor-pointer items-center justify-center notch-control border whitespace-nowrap select-none transition-[background-color,color,scale] duration-(--ds-duration-micro) ease-out active:not-disabled:scale-[0.97] motion-reduce:active:not-disabled:scale-100 disabled:cursor-not-allowed disabled:rim-transparent disabled:bg-action-disabled disabled:shadow-none disabled:text-action-disabled-fg', SIZES[size], icon ? SQUARE[size] : PADDING[size], VARIANTS[variant])
}

export function Button({ variant = 'primary', size = 'md', icon, href, type = 'button', disabled, className, children, ref, ...rest }: ButtonProps) {
  const classes = cn(buttonClasses({ variant, size, icon }), className)
  if (href && !disabled) return <a data-ds="button" ref={ref} href={href} className={classes} {...(rest as unknown as AnchorHTMLAttributes<HTMLAnchorElement>)}>{children}</a>
  return <button data-ds="button" ref={ref} type={type} disabled={disabled} className={classes} {...rest}>{children}</button>
}

export default Button
