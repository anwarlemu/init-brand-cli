import { type PropertyValues } from 'lit'
import { DsElement, define } from '@/elements/lib/element'
import styles from 'virtual:tw'

/** @summary The thin line, across or down. */
export class Separator extends DsElement {
	static styles = [DsElement.styles, styles]
	static properties = { orientation: { reflect: true }, semantic: { type: Boolean } }

	/** horizontal (across) or vertical (down). */
	orientation: 'horizontal' | 'vertical' = 'horizontal'
	/** A real separator for assistive tech, not only a line. */
	semantic = false

	protected updated(changed: PropertyValues) {
		super.updated(changed)
		this.setAttribute('role', this.semantic ? 'separator' : 'none')
		if (this.semantic) this.setAttribute('aria-orientation', this.orientation)
		else this.removeAttribute('aria-orientation')
	}

	render() {
		return null
	}
}

define('separator', Separator)
