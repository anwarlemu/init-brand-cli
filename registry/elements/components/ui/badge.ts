import { html, nothing } from 'lit'
import { DsElement, define } from '@/elements/lib/element'
import styles from 'virtual:tw'

export type BadgeVariant = 'default' | 'info' | 'success' | 'caution' | 'danger'
const VARIANTS: Record<BadgeVariant, string> = {
	default: 'border-edge-strong text-fg-soft',
	info: 'border-fg-info/(--ds-tint-ring) bg-surface-info text-fg-info',
	success: 'border-fg-success/(--ds-tint-ring) bg-surface-success text-fg-success',
	caution: 'border-fg-caution/(--ds-tint-ring) bg-surface-caution text-fg-caution',
	danger: 'border-fg-danger/(--ds-tint-ring) bg-surface-danger text-fg-danger',
}

/**
 * @summary A short label for a state or a kind.
 * @slot - The word.
 */
export class Badge extends DsElement {
	static styles = [DsElement.styles, styles]
	static properties = { variant: { reflect: true }, dot: { type: Boolean } }

	/** default (a thin line), info, success, caution or danger (a soft fill). */
	variant: BadgeVariant = 'default'
	/** A small dot in the same color before the word. */
	dot = false

	render() {
		return html`<span data-ds="badge" class=${['inline-flex h-5 shrink-0 items-center gap-1.5 rounded-chip border px-1.75 type-caption-strong whitespace-nowrap', VARIANTS[this.variant] ?? VARIANTS.default].join(' ')}>${this.dot ? html`<span class="size-1.5 shrink-0 rounded-full bg-current" aria-hidden="true"></span>` : nothing}<slot></slot></span>`
	}
}

define('badge', Badge)
