import { html, nothing } from 'lit'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import type { SiteAction } from '@/lib/site'
import type { SealKind } from '@/lib/threads'
import '@/elements/components/ui/button'
import '@/elements/components/visuals/seal'
import styles from 'virtual:tw'

const KINDS = ['swirl', 'net', 'rays'] as const
export interface TrustSeal { title: string; note?: string; kind?: SealKind; turning?: boolean }

/**
 * @summary A panel about security, with up to three seals.
 */
export class TrustPanel extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="trust-panel"]'))
	static properties = { heading: {}, text: {}, action: { type: Object }, seals: { type: Array } }
	/** The headline (React's `title`). */
	heading = ''
	text?: string
	/** { label, href, variant }. */
	action?: SiteAction
	/** Up to three seals: [{ title, note, kind }]. Their drawings are picked by place when left out. */
	seals: TrustSeal[] = []

	render() {
		const seals = this.seals ?? [], a = this.action
		return html`<section data-ds="trust-panel" class="relative plate-panel flex w-full flex-col gap-10 p-8 text-fg md:p-10 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
			<div class="flex max-w-140 flex-col items-start">
				<h2 class="type-heading-3">${this.heading}</h2>
				${this.text ? html`<p class="mt-3 type-ui text-pretty text-fg-soft">${this.text}</p>` : nothing}
				${a ? html`<div class="mt-6"><init-button href=${a.href} variant=${a.variant ?? 'secondary'}>${a.label}</init-button></div>` : nothing}
			</div>
			${seals.length ? html`<div class="flex flex-wrap gap-4 md:gap-6">${seals.map((s, i) => html`<init-seal kind=${s.kind ?? KINDS[i % 3]!} heading=${s.title} .note=${s.note} .turning=${s.turning ?? true}></init-seal>`)}</div>` : nothing}
		</section>`
	}
}

define('trust-panel', TrustPanel)
