import { html } from 'lit'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import styles from 'virtual:tw'

/**
 * @summary The keys of one shortcut.
 * @slot - <init-kbd> elements.
 */
export class KbdGroup extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('kbd'))

	render() {
		return html`<kbd data-ds="kbd-group" class="inline-flex items-center gap-1"><slot></slot></kbd>`
	}
}

define('kbd-group', KbdGroup)
