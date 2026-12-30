import { html } from 'lit'
import { DsElement, define } from '@/elements/lib/element'
import styles from 'virtual:tw'

/**
 * @summary Rows of one list, a thin line between each.
 * @slot - <li> elements, each holding a <init-item>.
 */
export class ItemGroup extends DsElement {
	static styles = [DsElement.styles, styles]

	render() {
		return html`<ul class="contents"><slot></slot></ul>`
	}
}

define('item-group', ItemGroup)
