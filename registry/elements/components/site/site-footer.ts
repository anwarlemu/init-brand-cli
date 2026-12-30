import { html, nothing } from 'lit'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import { LINED_WORDMARK as W, type SiteLink } from '@/lib/site'
import styles from 'virtual:tw'

/**
 * @summary The site's footer: the copyright line, links and the name drawn in lines.
 */
export class SiteFooter extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="site-footer"]'))
	static properties = { links: { type: Array }, legal: {}, wordmark: { converter: { fromAttribute: (v: string | null) => v !== 'false' } } }
	/** [{ label, href }]. */
	links: SiteLink[] = []
	/** The copyright line. */
	legal?: string
	/** The name drawn in lines across the bottom. */
	wordmark = true

	render() {
		return html`<footer data-ds="site-footer" class="w-full overflow-hidden text-fg">
			<div class="mx-auto w-full max-w-(--ds-layout-page) px-(--ds-layout-gutter)">
				<div class="flex flex-wrap items-start justify-between gap-x-8 gap-y-4 border-t border-edge-strong pt-6">
					${this.legal ? html`<p class="type-caption text-fg-soft">${this.legal}</p>` : nothing}
					<ul role="list" class="flex flex-wrap gap-x-8 gap-y-2">${(this.links ?? []).map((l) => html`<li><a href=${l.href} class="type-caption text-fg-soft transition-[color] duration-160 ease-out hover:text-fg">${l.label}</a></li>`)}</ul>
				</div>
				${this.wordmark ? html`<svg aria-hidden="true" viewBox=${`0 0 ${W.width} ${W.height}`} class="mt-16 block w-full text-fg-accent"><clipPath id="ds-lines"><path d=${W.letters}></path></clipPath><path clip-path="url(#ds-lines)" d=${W.lines} fill="none" stroke="currentColor" stroke-width="0.35"></path></svg>` : nothing}
			</div>
		</footer>`
	}
}

define('site-footer', SiteFooter)
