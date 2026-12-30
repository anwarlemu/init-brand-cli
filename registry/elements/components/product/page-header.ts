import { html, nothing } from 'lit'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import '@/elements/components/visuals/logo'
import styles from 'virtual:tw'

/**
 * @summary The bar over an app page: its name, buttons and the tab that asks Init about it.
 * @slot - Buttons before the tab.
 * @fires ask - When the tab is pressed.
 */
export class PageHeader extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="page-header"]'))
	static properties = { heading: {}, parent: { type: Object }, ask: {} }
	/** The page's name (React's `title`). */
	heading = ''
	/** The page this one is under: { label, href }. */
	parent?: { label: string; href: string }
	/** The words of the tab on the right that opens a chat about the page. */
	ask?: string

	render() {
		const p = this.parent
		return html`<header data-ds="page-header" class="flex h-header w-full shrink-0 items-stretch justify-between gap-4 border-b border-edge bg-surface pl-4 text-fg">
			<div class="flex min-w-0 items-center gap-2 type-ui">
				${p ? html`<a href=${p.href} class="shrink-0 text-fg-muted transition-[color] duration-160 ease-out hover:text-fg">${p.label}</a><span class="text-fg-faint" aria-hidden="true">/</span>` : nothing}
				<h1 class="min-w-0 truncate type-ui-strong">${this.heading}</h1>
			</div>
			<div class="flex shrink-0 items-center gap-2">
				<slot></slot>
				${this.ask ? html`<button type="button" @click=${() => this.dispatchEvent(new CustomEvent('ask', { bubbles: true, composed: true }))} class="flex h-full cursor-pointer items-center gap-2 border-l border-edge bg-surface-sunken px-4 type-ui -outline-offset-2 transition-[background-color] duration-160 ease-out hover:bg-action-ghost-hover"><init-logo variant="mark" height="16" aria-label=""></init-logo>${this.ask}</button>` : html`<span class="w-2"></span>`}
			</div>
		</header>`
	}
}

define('page-header', PageHeader)
