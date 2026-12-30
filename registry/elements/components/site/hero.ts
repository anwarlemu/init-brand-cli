import { html, nothing } from 'lit'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import type { SiteAction } from '@/lib/site'
import type { RibbonRoute } from '@/lib/ribbon'
import '@/elements/components/ui/button'
import '@/elements/components/visuals/logo'
import '@/elements/components/visuals/ribbon'
import styles from 'virtual:tw'

/**
 * @summary A page's first screen: the ribbon, a headline, a paragraph and buttons.
 * @slot - Above the words, at the top of the section (a header).
 */
export class Hero extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="hero"]'))
	static properties = { heading: {}, text: {}, actions: { type: Array }, logo: { type: Boolean }, ribbon: {}, clear: { type: Boolean } }
	/** The headline (React's `title`). A line break in it is kept. */
	heading = ''
	/** The paragraph. */
	text?: string
	/** One or two buttons: [{ label, href, variant }]. The first is filled, the second a thin line. */
	actions: SiteAction[] = []
	/** The lettering above the headline, in place of a header. */
	logo = false
	/** Where the ribbon runs, or none. */
	ribbon: RibbonRoute | 'none' = 'lead'
	/** No ground of its own, when a page's ribbon runs behind it. */
	clear = false

	render() {
		const actions = this.actions ?? []
		return html`<section data-ds="hero" class=${`relative isolate flex min-h-160 w-full flex-col overflow-hidden text-fg md:min-h-225 ${this.clear ? 'z-1' : 'bg-surface bg-lead'}`}>
			${this.ribbon === 'none' ? nothing : html`<init-ribbon route=${this.ribbon} class="-z-1"></init-ribbon>`}
			<slot></slot>
			<div class="mx-auto mt-auto flex w-full max-w-(--ds-layout-page) flex-col items-start px-(--ds-layout-gutter) pt-64 pb-16">
				${this.logo ? html`<div class="mb-6 md:hidden"><init-logo height="32"></init-logo></div><div class="mb-8 max-md:hidden"><init-logo height="40"></init-logo></div>` : nothing}
				<h1 class="type-hero whitespace-pre-line">${this.heading}</h1>
				${this.text ? html`<p class="mt-8 max-w-(--ds-layout-measure) type-body-lg text-pretty text-fg-soft">${this.text}</p>` : nothing}
				${actions.length ? html`<div class="mt-8 flex flex-wrap gap-3">${actions.map((a, i) => html`<init-button href=${a.href} variant=${a.variant ?? (i ? 'secondary' : 'primary')}>${a.label}</init-button>`)}</div>` : nothing}
			</div>
		</section>`
	}
}

define('hero', Hero)
