import { html, nothing } from 'lit'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import styles from 'virtual:tw'

/**
 * @summary One setting: its name, what it does and its control.
 * @slot - The control: a button, a switch, a select, a value.
 */
export class SettingsRow extends DsElement {
	static styles = [DsElement.styles, styles]
	static properties = { label: {}, text: {} }
	label = ''
	/** What the setting does. */
	text?: string

	render() {
		return html`<div data-ds="settings-row" class="row flex min-h-14 w-full items-center justify-between gap-6 px-4 py-3 text-fg max-sm:flex-wrap">
			<div class="flex min-w-0 flex-col"><span class="type-ui-strong">${this.label}</span>${this.text ? html`<span class="type-caption text-fg-muted">${this.text}</span>` : nothing}</div>
			<div class="flex shrink-0 items-center gap-3 type-ui text-fg-soft"><slot></slot></div>
		</div>`
	}
}

define('settings-row', SettingsRow)
