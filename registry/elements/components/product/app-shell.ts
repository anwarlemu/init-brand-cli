import { html, nothing } from 'lit'
import { ifDefined } from 'lit/directives/if-defined.js'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import { ThemeController } from '@/elements/lib/theme'
import styles from 'virtual:tw'

/**
 * @summary The app's frame: the rail on a soft wash and the page on a glass pane.
 * @slot - The page, on the glass pane.
 * @slot rail - Down the left side, on the wash (an <init-app-rail>). Hidden on a phone.
 */
export class AppShell extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="app-shell"]'))
	protected readonly theme = new ThemeController(this)

	render() {
		return html`<div data-ds="app-shell" data-surface="product" data-theme=${ifDefined(this.theme.value)} class="relative wash flex h-full w-full overflow-hidden text-fg md:gap-2 md:py-2 md:pr-2">
			${this.hasSlot('rail') ? html`<div class="shrink-0 max-md:hidden"><slot name="rail"></slot></div>` : nothing}
			<div class="relative pane flex min-h-0 min-w-0 flex-1 overflow-hidden"><slot></slot></div>
		</div>`
	}
}

define('app-shell', AppShell)
