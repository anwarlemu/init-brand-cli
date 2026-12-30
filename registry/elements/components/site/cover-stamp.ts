import { html, nothing } from 'lit'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import type { SiteAction } from '@/lib/site'
import '@/elements/components/ui/button'
import '@/elements/components/visuals/logo'
import '@/elements/components/visuals/thread-art'
import styles from 'virtual:tw'

/**
 * @summary The wide stamp that closes a page: the logo, one line and a curl of threads.
 */
export class CoverStamp extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="cover-stamp"]'))
	static properties = { heading: {}, action: { type: Object }, still: { type: Boolean } }
	/** The last line of the page (React's `title`). A line break in it is kept. */
	heading = ''
	/** { label, href, variant }. */
	action?: SiteAction
	/** Hold the threads still. */
	still = false

	render() {
		const a = this.action
		return html`<section data-ds="cover-stamp" data-thread-area="" class="relative aspect-[4/5] w-full bg-(--ds-color-scrim) p-4 text-(--ds-color-white) md:aspect-[12/5] md:p-8">
			<div class="relative size-full">
				<span class="absolute inset-0 stamp-edge bg-stamp-ink" aria-hidden="true"></span>
				<div class="absolute inset-1 overflow-hidden"><init-thread-art art="curl" ?still=${this.still}></init-thread-art></div>
				<div class="absolute inset-0 flex flex-col items-start p-8 md:p-16">
					<init-logo tone="white" height="36"></init-logo>
					<h2 class="mt-auto type-heading-1 whitespace-pre-line">${this.heading}</h2>
					${a ? html`<div class="mt-8"><init-button href=${a.href} variant=${a.variant ?? 'inverse'}>${a.label}</init-button></div>` : nothing}
				</div>
			</div>
		</section>`
	}
}

define('cover-stamp', CoverStamp)
