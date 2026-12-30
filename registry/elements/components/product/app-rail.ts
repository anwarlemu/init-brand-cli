import { html, nothing } from 'lit'
import { ifDefined } from 'lit/directives/if-defined.js'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import '@/elements/components/visuals/logo'
import styles from 'virtual:tw'

export interface AppRailItem { id: string; label: string; href: string; badge?: number }

/**
 * @summary The narrow bar of pages down the left of the app.
 * @slot - At the bottom: search, the person.
 * @slot icon-<id> - The 16px Phosphor icon of the page with that id.
 */
export class AppRail extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="app-rail"]'))
	static properties = { items: { type: Array }, current: {}, homeHref: { attribute: 'home-href' } }
	/** [{ id, label, href, badge }]. */
	items: AppRailItem[] = []
	/** The id of the page that is open. */
	current?: string
	homeHref = '/'

	render() {
		return html`<nav data-ds="app-rail" aria-label="Main" class="flex h-full w-rail shrink-0 flex-col items-center gap-4 border-r border-edge bg-surface-sunken py-3">
			<a href=${this.homeHref} aria-label="Init, home" class="flex h-6 items-center"><init-logo height="18"></init-logo></a>
			<ul role="list" class="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto fade-y" style="scrollbar-width: none">
				${(this.items ?? []).map((i) => {
					const on = i.id === this.current
					return html`<li><a href=${i.href} aria-current=${ifDefined(on ? 'page' : undefined)} class="group flex w-16 flex-col items-center gap-1 -outline-offset-2">
						<span class=${`relative flex size-10 items-center justify-center transition-[background-color,color] duration-160 ease-out ${on ? 'bg-action-primary text-action-primary-fg' : 'text-fg-soft group-hover:bg-action-ghost-hover group-hover:text-fg'}`}><slot name=${`icon-${i.id}`}></slot>${i.badge ? html`<span class=${`absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center px-1 text-small ${on ? 'bg-surface-raised text-fg' : 'bg-surface-subtle text-fg-accent-text'}`}>${i.badge}</span>` : nothing}</span>
						<span class=${`type-small ${on ? 'text-fg' : 'text-fg-muted'}`}>${i.label}</span>
					</a></li>`
				})}
			</ul>
			<slot></slot>
		</nav>`
	}
}

define('app-rail', AppRail)
