import { html, nothing } from 'lit'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import '@/elements/components/ui/button'
import styles from 'virtual:tw'

/**
 * @summary The bar that floats over the bottom of a list while rows are selected.
 * @slot - Small secondary buttons: what to do with the selected rows.
 * @fires clear - On the last button.
 */
export class SelectionBar extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="selection-bar"]'))
	static properties = { count: { type: Number }, label: {}, clear: {} }
	/** How many rows are selected. At 0 there is no bar. */
	count = 0
	/** What the group of buttons is for, for assistive tech. */
	label = 'Actions for the selected rows'
	/** The words of the last button. */
	clear = 'Clear selection'

	render() {
		if (!this.count) return nothing
		return html`<div data-ds="selection-bar" class="pointer-events-none absolute inset-x-0 bottom-3 z-30 flex justify-center px-3">
			<div class="pointer-events-auto relative plate-float rim-edge-float paper-surface-overlay flex max-w-full py-1 pr-1 pl-3 text-fg">
				<div role="group" aria-label=${this.label} class="flex min-w-0 items-center gap-2 overflow-x-auto p-1 fade-x" style="scrollbar-width: none">
					<span role="status" class="mr-1 shrink-0 type-ui-strong whitespace-nowrap text-fg-muted tabular-nums">${this.count} selected</span>
					<slot></slot>
					<init-button size="sm" variant="ghost" @click=${() => this.dispatchEvent(new CustomEvent('clear', { bubbles: true, composed: true }))}>${this.clear}</init-button>
				</div>
			</div>
		</div>`
	}
}

define('selection-bar', SelectionBar)
