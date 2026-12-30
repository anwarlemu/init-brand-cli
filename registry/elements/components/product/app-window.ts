import { html, nothing } from 'lit'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import styles from 'virtual:tw'

/**
 * @summary A window of the app, for showing the product on the site.
 * @slot - What the window shows.
 * @slot end - A status or a button at the bar's end.
 * @slot rail - Down the left side (an <init-app-rail>).
 */
export class AppWindow extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="app-window"]'))
	static properties = { heading: {} }
	/** The bar's words, on the left (React's `title`). */
	heading = ''

	render() {
		return html`<div data-ds="app-window" class="w-full lift-float text-fg">
			<div class="flex w-full overflow-hidden notch-panel border rim-edge-strong bg-surface-raised">
				${this.hasSlot('rail') ? html`<div class="shrink-0 border-r border-edge bg-surface-sunken max-md:hidden"><slot name="rail"></slot></div>` : nothing}
				<div class="flex min-w-0 flex-1 flex-col">
					<div class="flex h-header shrink-0 items-center justify-between gap-4 border-b border-edge pr-8 pl-4"><span class="min-w-0 truncate type-ui-strong">${this.heading}</span><slot name="end"></slot></div>
					<div class="flex min-h-0 flex-1 flex-col gap-4 p-6 max-md:p-4"><slot></slot></div>
				</div>
			</div>
		</div>`
	}

	connectedCallback() {
		super.connectedCallback()
		if (!this.dataset.surface) this.dataset.surface = 'window'
	}
}

define('app-window', AppWindow)
