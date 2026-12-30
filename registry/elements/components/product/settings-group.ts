import { html } from 'lit'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import styles from 'virtual:tw'

/**
 * @summary Settings that belong together, in one card.
 * @slot - <init-settings-row> items.
 * @slot action - A button beside the title.
 */
export class SettingsGroup extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="settings-group"]'))
	static properties = { heading: {} }
	/** The group's name (React's `title`). */
	heading = ''

	render() {
		return html`<section data-ds="settings-group" class="flex w-full flex-col gap-2 text-fg">
			<header class="flex min-h-control-sm items-center justify-between gap-4"><h2 class="type-heading-4">${this.heading}</h2><slot name="action"></slot></header>
			<div class="relative plate-container rim-edge-strong"><slot></slot></div>
		</section>`
	}
}

define('settings-group', SettingsGroup)
