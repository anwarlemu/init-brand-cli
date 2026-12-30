import { html, nothing } from 'lit'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import '@/elements/components/visuals/logo'
import styles from 'virtual:tw'

/**
 * @summary The bar over an app page: its name, buttons and the one that asks Init about it.
 * @slot - Buttons before it.
 * @fires ask - When that button is pressed.
 */
export class PageHeader extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="page-header"]'))
	static properties = { heading: {}, parent: { type: Object }, ask: {} }
	/** The page's name (React's `title`). */
	heading = ''
	/** The page this one is under: { label, href }. */
	parent?: { label: string; href: string }
	/** The words of the button on the right that opens a chat about the page. */
	ask?: string

	render() {
		const p = this.parent
		return html`<header data-ds="page-header" class="flex h-header w-full shrink-0 items-stretch justify-between gap-4 border-b border-edge pr-3.5 pl-5 text-fg max-md:pl-4">
			<div class="flex min-w-0 items-center gap-2 type-ui">
				${p ? html`<a href=${p.href} class="shrink-0 text-fg-muted transition-[color] duration-160 ease-out hover:text-fg">${p.label}</a><span class="text-fg-faint" aria-hidden="true">/</span>` : nothing}
				<h1 class="min-w-0 truncate type-ui-strong">${this.heading}</h1>
			</div>
			<div class="flex shrink-0 items-center gap-2">
				<slot></slot>
				${this.ask ? html`<button type="button" @click=${() => this.dispatchEvent(new CustomEvent('ask', { bubbles: true, composed: true }))} class="flex h-7.5 cursor-pointer items-center gap-2 notch-control border rim-action-secondary-edge bg-action-secondary px-3 type-ui-strong text-action-secondary-fg shadow-ds-control transition-[background-color] duration-160 ease-out hover:bg-action-secondary-hover max-md:size-control-touch max-md:justify-center max-md:px-0"><init-logo variant="mark" height="16" aria-label=""></init-logo><span class="max-md:sr-only">${this.ask}</span></button>` : nothing}
			</div>
		</header>`
	}
}

define('page-header', PageHeader)
