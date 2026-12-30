import { html, nothing } from 'lit'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import type { SiteAction, SiteLink } from '@/lib/site'
import '@/elements/components/ui/button'
import '@/elements/components/visuals/logo'
import styles from 'virtual:tw'

/**
 * @summary The site's header: the logo, links and one or two buttons.
 */
export class SiteHeader extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="site-header"]'))
	static properties = { links: { type: Array }, actions: { type: Array }, homeHref: { attribute: 'home-href' }, ground: {} }
	/** [{ label, href }]. */
	links: SiteLink[] = []
	/** One or two buttons on the right: [{ label, href, variant }]. */
	actions: SiteAction[] = []
	homeHref = '/'
	/** solid (sticks to the top of the page) or clear (over the ribbon). */
	ground: 'solid' | 'clear' = 'solid'

	render() {
		const links = this.links ?? [], actions = this.actions ?? []
		return html`<header data-ds="site-header" class=${`w-full ${this.ground === 'solid' ? 'sticky top-0 z-30 border-b border-edge bg-surface' : 'relative z-1'}`}>
			<div class="mx-auto flex h-header w-full max-w-(--ds-layout-page) items-center justify-between gap-6 px-(--ds-layout-gutter)">
				<a href=${this.homeHref} aria-label="Init, home" class="flex h-control-touch items-center"><init-logo height="28"></init-logo></a>
				<div class="flex items-center gap-8">
					${links.length ? html`<nav aria-label="Main" class="hidden items-center gap-8 md:flex">${links.map((l) => html`<a href=${l.href} class="type-ui text-fg-soft transition-[color] duration-160 ease-out hover:text-fg">${l.label}</a>`)}</nav>` : nothing}
					${actions.length ? html`<div class="flex gap-2">${actions.map((a, i) => { const last = i === actions.length - 1; return html`<init-button href=${a.href} size="sm" variant=${a.variant ?? (last ? 'primary' : 'secondary')} class=${last ? '' : 'max-md:hidden'}>${a.label}</init-button>` })}</div>` : nothing}
				</div>
			</div>
		</header>`
	}
}

define('site-header', SiteHeader)
