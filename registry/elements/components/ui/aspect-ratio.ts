import { html, type PropertyValues } from 'lit'
import { DsElement, define } from '@/elements/lib/element'
import styles from 'virtual:tw'

/**
 * @summary A box that keeps its shape as it grows.
 * @slot - What fills it (position it absolutely to fill the box).
 */
export class AspectRatio extends DsElement {
	static styles = [DsElement.styles, styles]
	static properties = { ratio: { type: Number } }

	/** Width over height. */
	ratio = 1

	protected updated(changed: PropertyValues) {
		super.updated(changed)
		if (changed.has('ratio')) this.style.aspectRatio = String(this.ratio)
	}

	render() {
		return html`<slot></slot>`
	}
}

define('aspect-ratio', AspectRatio)
