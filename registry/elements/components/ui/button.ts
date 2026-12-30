import { html } from 'lit'
import { ifDefined } from 'lit/directives/if-defined.js'
import { DsFormElement, define, HostLayoutController } from '@/elements/lib/element'
import styles from 'virtual:tw'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'inverse'
export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'form'

const MOVED = ['aria-expanded', 'aria-haspopup', 'aria-controls']
const FIELD: Record<string, 'expanded' | 'haspopup' | 'controls'> = { 'aria-expanded': 'expanded', 'aria-haspopup': 'haspopup', 'aria-controls': 'controls' }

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

/** The same class list as Button.tsx's buttonClasses, for elements that draw a link as a button. */
export function buttonClasses({ variant = 'primary', size = 'md', icon = false }: { variant?: ButtonVariant; size?: ButtonSize; icon?: boolean } = {}) {
	return ['inline-flex shrink-0 cursor-pointer items-center justify-center notch-control border whitespace-nowrap select-none transition-[background-color,color,scale] duration-(--ds-duration-micro) ease-out active:not-disabled:scale-[0.97] motion-reduce:active:not-disabled:scale-100 disabled:cursor-not-allowed disabled:rim-transparent disabled:bg-action-disabled disabled:shadow-none disabled:text-action-disabled-fg', SIZES[size], icon ? SQUARE[size] : PADDING[size], VARIANTS[variant]].join(' ')
}

/**
 * @summary An action: primary (the plate) by default, secondary (quiet) or ghost; `icon` for a square icon button.
 * @slot - The label, with a Phosphor icon beside it if any.
 * @fires click - When pressed (the native click, from the inner button).
 * @csspart control - The inner button or link.
 */
export class Button extends DsFormElement {
	static styles = [DsFormElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[part~="control"]'))
	static properties = {
		variant: { reflect: true },
		size: { reflect: true },
		icon: { type: Boolean },
		href: {},
		type: {},
		disabled: { type: Boolean, reflect: true },
		label: { attribute: 'aria-label' },
		description: { attribute: 'aria-description' },
		expanded: { attribute: false },
		haspopup: { attribute: false },
		controls: { attribute: false },
		rootName: { attribute: false },
	}
	static get observedAttributes() {
		return [...super.observedAttributes, ...MOVED]
	}

	/** primary (blue), secondary (a thin line), ghost (bare), danger (a thin line, red words) or inverse (white, for blue and night grounds). */
	variant: ButtonVariant = 'primary'
	/** xs (32px), sm (40px), md (48px), lg (56px) or form (56px, for a field's row). In a product surface: 24, 28, 32, 36 and 36px. */
	size: ButtonSize = 'md'
	/** A square icon button (put the name in aria-label). */
	icon = false
	/** Renders a link, or a disabled button when `disabled` is set. */
	href?: string
	type: 'button' | 'submit' | 'reset' = 'button'
	disabled = false
	/** The name for assistive tech, passed to the inner button (aria-label on the element). */
	label?: string
	/** A description for assistive tech, passed to the inner button (aria-description on the element). */
	description?: string
	/** Whether what it opens is open (the aria-expanded attribute). */
	expanded?: string
	/** What it opens: dialog, menu, listbox (the aria-haspopup attribute). */
	haspopup?: string
	/** The id of what it opens (the aria-controls attribute). */
	controls?: string
	/** The data-ds its box says: button, or the name of an item drawn as a button. */
	rootName = 'button'

	attributeChangedCallback(name: string, old: string | null, value: string | null) {
		const field = FIELD[name]
		if (!field) return super.attributeChangedCallback(name, old, value)
		if (value === null) return
		this[field] = value
		this.removeAttribute(name)
	}
	protected updated(changed: Map<PropertyKey, unknown>) {
		super.updated(changed)
		const inner = this.renderRoot.querySelector('button, a') as (HTMLElement & { ariaControlsElements?: Element[] | null }) | null
		if (inner && changed.has('controls') && 'ariaControlsElements' in inner) {
			const target = this.controls ? (this.getRootNode() as Document | ShadowRoot).getElementById?.(this.controls) : null
			inner.ariaControlsElements = target ? [target] : null
		}
	}

	private onClick() {
		if (this.inactive || this.href) return
		if (this.type === 'submit') this.form?.requestSubmit()
		else if (this.type === 'reset') this.form?.reset()
	}

	render() {
		const size = SIZES[this.size] ? this.size : 'md'
		const classes = [
			'inline-flex shrink-0 cursor-pointer items-center justify-center notch-control border whitespace-nowrap select-none transition-[background-color,color,scale] duration-(--ds-duration-micro) ease-out active:not-disabled:scale-[0.97] motion-reduce:active:not-disabled:scale-100 disabled:cursor-not-allowed disabled:rim-transparent disabled:bg-action-disabled disabled:shadow-none disabled:text-action-disabled-fg',
			SIZES[size],
			this.icon ? SQUARE[size] : PADDING[size],
			VARIANTS[this.variant] ?? VARIANTS.primary,
		].join(' ')
		return this.href && !this.inactive
			? html`<a data-ds="${this.rootName}" part="control" href=${this.href} class=${classes} aria-label=${ifDefined(this.label)} aria-description=${ifDefined(this.description)} aria-expanded=${ifDefined(this.expanded)} aria-haspopup=${ifDefined(this.haspopup as never)}><slot></slot></a>`
			: html`<button data-ds="${this.rootName}" part="control" type="button" ?disabled=${this.inactive} class=${classes} aria-label=${ifDefined(this.label)} aria-description=${ifDefined(this.description)} aria-expanded=${ifDefined(this.expanded)} aria-haspopup=${ifDefined(this.haspopup as never)} @click=${this.onClick}><slot></slot></button>`
	}
}

define('button', Button)
