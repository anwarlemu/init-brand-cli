import { html, nothing } from 'lit'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import { LINED_WORDMARK as W, type SiteLink } from '@/lib/site'
import '@/elements/components/site/theme-toggle'
import styles from 'virtual:tw'

const lettering = (lines: string, look: string) => html`<svg aria-hidden="true" viewBox=${`0 0 ${W.width} ${W.height}`} preserveAspectRatio="xMidYMin slice" class=${look}><path d=${lines} fill="none" stroke="currentColor" stroke-width="1" stroke-linejoin="round" vector-effect="non-scaling-stroke"></path></svg>`

/**
 * @summary The site's footer: the copyright line, links and the name drawn in lines.
 */
export class SiteFooter extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="site-footer"]'))
	static properties = { links: { type: Array }, legal: {}, theme: { type: Boolean }, wordmark: { converter: { fromAttribute: (v: string | null) => v !== 'false' } } }
	/** [{ label, href }]. */
	links: SiteLink[] = []
	/** The copyright line. */
	legal?: string
	/** The button that switches between light and dark. */
	theme = false
	/** The name drawn in lines across the bottom. */
	wordmark = true

	render() {
		return html`<footer data-ds="site-footer" class="w-full overflow-hidden text-fg">
			<div class="mx-auto w-full max-w-(--ds-layout-page) px-(--ds-layout-gutter)">
				<div class="flex flex-wrap items-center gap-x-8 border-t border-edge-strong pt-4">
					${this.legal ? html`<p class="mr-auto flex h-11 items-center type-caption text-fg-soft">${this.legal}</p>` : nothing}
					<ul role="list" class="flex flex-wrap gap-x-5 max-lg:order-last max-lg:w-full max-md:grid max-md:grid-cols-[repeat(3,auto)] max-md:justify-start max-md:gap-x-10 lg:gap-x-8">${(this.links ?? []).map((l) => html`<li><a href=${l.href} class="inline-flex h-11 items-center type-caption text-fg underline-offset-4 hover:underline">${l.label}</a></li>`)}</ul>
					${this.theme ? html`<init-theme-toggle class="-mx-2.5"></init-theme-toggle>` : nothing}
				</div>
				${this.wordmark ? html`${lettering(W.phone, 'mx-auto block w-full text-lettering mt-10 aspect-[359/140] [mask-image:linear-gradient(var(--ds-color-night)_48%,transparent_96%)] md:hidden')}${lettering(W.lines, 'mx-auto block w-full text-lettering mt-16 hidden aspect-[359/140] [mask-image:linear-gradient(var(--ds-color-night)_48%,transparent_96%)] md:block lg:mt-8 lg:aspect-[359/100] lg:w-[81%] lg:[mask-image:linear-gradient(var(--ds-color-night)_76%,transparent)]')}` : nothing}
			</div>
		</footer>`
	}
}

define('site-footer', SiteFooter)
