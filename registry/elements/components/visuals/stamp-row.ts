import { html, nothing } from 'lit'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import type { ThreadArtKind } from '@/lib/thread-art'
import type { StampTone } from '@/elements/components/visuals/stamp'
import '@/elements/components/visuals/stamp'
import styles from 'virtual:tw'

export interface StampRowItem { title: string; text?: string; art?: ThreadArtKind; tone?: StampTone; lean?: number; still?: boolean }

const LEANS = [-2, 1.6, -1, 2.4, -1.6]
const TONES = ['blue', 'cream', 'ink', 'beige', 'blue'] as const

/**
 * @summary Stamps side by side, or one large and two small in a pile.
 */
export class StampRow extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layoutBox = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="stamp-row"]'))
	static properties = { stamps: { type: Array }, layout: {} }
	/** Three to five stamps: [{ title, text, art, tone, lean }]. Tones and leans are picked by place when left out. */
	stamps: StampRowItem[] = []
	/** row (side by side, a scroller on small screens) or pile (one large, two small). */
	layout: 'row' | 'pile' = 'row'

	private stamp(s: StampRowItem, tone: StampTone, lean: number) {
		return html`<init-stamp heading=${s.title} .text=${s.text} art=${s.art ?? 'lock'} tone=${s.tone ?? tone} lean=${s.lean ?? lean} ?still=${s.still}></init-stamp>`
	}

	render() {
		const stamps = this.stamps ?? []
		if (this.layout === 'pile') {
			const [a, b, c] = stamps
			return html`<div data-ds="stamp-row" class="relative aspect-[9/8] w-full max-w-150">
				${b ? html`<div class="absolute top-0 right-[2%] w-[36%]">${this.stamp(b, 'cream', 3)}</div>` : nothing}
				${a ? html`<div class="absolute top-[2%] left-0 w-[62%]">${this.stamp(a, 'blue', -2)}</div>` : nothing}
				${c ? html`<div class="absolute right-0 bottom-0 w-[43%]">${this.stamp(c, 'ink', 2)}</div>` : nothing}
			</div>`
		}
		return html`<ul data-ds="stamp-row" role="list" class="fade-x flex w-full gap-3 overflow-x-auto px-4 pt-6 pb-8 lg:gap-0 lg:overflow-visible lg:px-0" style="scrollbar-width: none">
			${stamps.map((s, i) => html`<li class="relative w-64 shrink-0 md:w-78 lg:-mr-4 lg:w-auto lg:min-w-0 lg:flex-1 lg:last:mr-0">${this.stamp(s, TONES[i % 5]!, LEANS[i % 5]!)}</li>`)}
		</ul>`
	}
}

define('stamp-row', StampRow)
