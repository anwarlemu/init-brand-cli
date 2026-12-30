import { html } from 'lit'
import { ifDefined } from 'lit/directives/if-defined.js'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import styles from 'virtual:tw'

export type AvatarSize = 'sm' | 'md' | 'lg'
const SIZES: Record<AvatarSize, string> = { sm: 'size-6 text-small', md: 'size-8 text-caption', lg: 'size-10 text-label' }

const initials = (name = '') => name.trim().split(/\s+/).slice(0, 2).map((w) => w[0] ?? '').join('').toUpperCase()

/**
 * @summary Who or what something belongs to: a picture or initials in a circle.
 */
export class Avatar extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="avatar"]'))
	static properties = { name: {}, src: {}, size: { reflect: true }, failed: { state: true } }

	/** Whose it is: its initials, and the name for assistive tech. */
	name?: string
	/** A picture, cropped round. */
	src?: string
	/** sm (24px), md (32px) or lg (40px). */
	size: AvatarSize = 'md'
	private failed = false

	render() {
		const classes = ['inline-flex shrink-0 items-center justify-center overflow-hidden rounded-pill border border-edge bg-surface-subtle leading-none font-medium text-fg-accent-text select-none', SIZES[this.size] ?? SIZES.md].join(' ')
		return html`<span data-ds="avatar" class=${classes} role=${ifDefined(this.name ? 'img' : undefined)} aria-label=${ifDefined(this.name)} aria-hidden=${ifDefined(this.name ? undefined : 'true')}>${this.src && !this.failed ? html`<img src=${this.src} alt="" class="size-full object-cover" @error=${() => { this.failed = true }}>` : initials(this.name)}</span>`
	}
}

define('avatar', Avatar)
